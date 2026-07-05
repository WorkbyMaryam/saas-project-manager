import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityLogService } from '../activity/activity-log.service';
import { NotificationsService } from '../notifications/notifications.service';
import { ProjectsService } from '../projects/projects.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { ActivityEntityType, NotificationType } from '../../generated/prisma/enums';

const TASK_INCLUDE = {
  assignee: { select: { id: true, email: true, firstName: true, lastName: true } },
  reporter: { select: { id: true, email: true, firstName: true, lastName: true } },
} as const;

@Injectable()
export class TasksService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly activityLogService: ActivityLogService,
    private readonly notificationsService: NotificationsService,
    private readonly projectsService: ProjectsService,
  ) {}

  async create(
    organizationId: string,
    projectId: string,
    reporterId: string,
    dto: CreateTaskDto,
  ) {
    await this.projectsService.findOne(organizationId, projectId);

    const project = await this.prisma.project.update({
      where: { id: projectId },
      data: { taskCounter: { increment: 1 } },
    });

    const task = await this.prisma.task.create({
      data: {
        number: project.taskCounter,
        title: dto.title,
        description: dto.description,
        priority: dto.priority,
        type: dto.type,
        dueDate: dto.dueDate,
        assigneeId: dto.assigneeId,
        organizationId,
        projectId,
        reporterId,
      },
      include: TASK_INCLUDE,
    });

    await this.activityLogService.log({
      organizationId,
      actorId: reporterId,
      action: 'task.created',
      entityType: ActivityEntityType.TASK,
      entityId: task.id,
      metadata: { title: task.title, projectId },
    });

    if (dto.assigneeId && dto.assigneeId !== reporterId) {
      await this.notificationsService.create({
        userId: dto.assigneeId,
        type: NotificationType.TASK_ASSIGNED,
        title: 'New task assigned',
        message: `You were assigned to "${task.title}"`,
        metadata: { taskId: task.id, projectId },
      });
    }

    return task;
  }

  async findAllForProject(organizationId: string, projectId: string) {
    await this.projectsService.findOne(organizationId, projectId);

    return this.prisma.task.findMany({
      where: { organizationId, projectId },
      include: TASK_INCLUDE,
      orderBy: [{ position: 'asc' }, { createdAt: 'asc' }],
    });
  }

  private async findTaskOrThrow(organizationId: string, projectId: string, taskId: string) {
    const task = await this.prisma.task.findFirst({
      where: { id: taskId, projectId, organizationId },
    });
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return task;
  }

  async update(
    organizationId: string,
    projectId: string,
    taskId: string,
    actorId: string,
    dto: UpdateTaskDto,
  ) {
    const existing = await this.findTaskOrThrow(organizationId, projectId, taskId);

    if (dto.status && dto.status !== existing.status) {
      await this.activityLogService.log({
        organizationId,
        actorId,
        action: 'task.status_changed',
        entityType: ActivityEntityType.TASK,
        entityId: taskId,
        metadata: { from: existing.status, to: dto.status },
      });
    }

    if (dto.assigneeId && dto.assigneeId !== existing.assigneeId && dto.assigneeId !== actorId) {
      await this.notificationsService.create({
        userId: dto.assigneeId,
        type: NotificationType.TASK_ASSIGNED,
        title: 'New task assigned',
        message: `You were assigned to "${existing.title}"`,
        metadata: { taskId, projectId },
      });
    }

    return this.prisma.task.update({
      where: { id: taskId },
      data: {
        title: dto.title,
        description: dto.description,
        status: dto.status,
        priority: dto.priority,
        type: dto.type,
        position: dto.position,
        dueDate: dto.dueDate,
        assigneeId: dto.assigneeId,
      },
      include: TASK_INCLUDE,
    });
  }
}
