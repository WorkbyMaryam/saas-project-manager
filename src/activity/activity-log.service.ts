import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityEntityType } from '../../generated/prisma/enums';
import type { Prisma } from '../../generated/prisma/client';

interface LogActivityParams {
  organizationId: string;
  actorId: string;
  action: string;
  entityType: ActivityEntityType;
  entityId: string;
  metadata?: Prisma.InputJsonValue;
}

@Injectable()
export class ActivityLogService {
  constructor(private readonly prisma: PrismaService) {}

  log(params: LogActivityParams) {
    return this.prisma.activityLog.create({ data: params });
  }

  findRecentForOrg(organizationId: string, limit = 20) {
    return this.prisma.activityLog.findMany({
      where: { organizationId },
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: {
        actor: { select: { id: true, email: true, firstName: true, lastName: true } },
      },
    });
  }
}
