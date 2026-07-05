import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { OrgRole, TaskStatus } from '../../generated/prisma/enums';

@Injectable()
export class OrganizationsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateOrganizationDto) {
    const slug = await this.resolveUniqueSlug(dto.slug ?? dto.name);

    return this.prisma.$transaction(async (tx) => {
      const organization = await tx.organization.create({
        data: { name: dto.name, slug },
      });
      await tx.membership.create({
        data: { userId, organizationId: organization.id, role: OrgRole.OWNER },
      });
      return organization;
    });
  }

  async findAllForUser(userId: string) {
    const memberships = await this.prisma.membership.findMany({
      where: { userId },
      include: { organization: true },
    });
    return memberships.map((membership) => ({
      ...membership.organization,
      role: membership.role,
    }));
  }

  async findById(organizationId: string) {
    const organization = await this.prisma.organization.findUnique({
      where: { id: organizationId },
    });
    if (!organization) {
      throw new NotFoundException('Organization not found');
    }
    return organization;
  }

  async getTaskStats(organizationId: string) {
    const grouped = await this.prisma.task.groupBy({
      by: ['status'],
      where: { organizationId },
      _count: true,
    });

    const byStatus = Object.fromEntries(Object.values(TaskStatus).map((status) => [status, 0])) as Record<
      TaskStatus,
      number
    >;
    let total = 0;
    for (const group of grouped) {
      byStatus[group.status] = group._count;
      total += group._count;
    }

    return { total, byStatus };
  }

  private slugify(value: string): string {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  private async resolveUniqueSlug(source: string): Promise<string> {
    const base = this.slugify(source) || 'org';
    let candidate = base;
    let suffix = 1;
    while (await this.prisma.organization.findUnique({ where: { slug: candidate } })) {
      suffix += 1;
      candidate = `${base}-${suffix}`;
    }
    return candidate;
  }
}
