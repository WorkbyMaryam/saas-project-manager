import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityLogService } from '../activity/activity-log.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { ActivityEntityType } from '../../generated/prisma/enums';

@Injectable()
export class ProjectsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly activityLogService: ActivityLogService,
  ) {}

  async create(organizationId: string, actorId: string, dto: CreateProjectDto) {
    const existing = await this.prisma.project.findUnique({
      where: { organizationId_key: { organizationId, key: dto.key } },
    });
    if (existing) {
      throw new ConflictException(`A project with key "${dto.key}" already exists`);
    }

    const project = await this.prisma.project.create({
      data: {
        organizationId,
        key: dto.key,
        name: dto.name,
        description: dto.description,
        type: dto.type,
      },
    });

    await this.activityLogService.log({
      organizationId,
      actorId,
      action: 'project.created',
      entityType: ActivityEntityType.PROJECT,
      entityId: project.id,
    });

    return project;
  }

  findAllForOrg(organizationId: string) {
    return this.prisma.project.findMany({
      where: { organizationId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(organizationId: string, projectId: string) {
    const project = await this.prisma.project.findFirst({
      where: { id: projectId, organizationId },
    });
    if (!project) {
      throw new NotFoundException('Project not found');
    }
    return project;
  }
}
