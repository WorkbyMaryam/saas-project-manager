import { Controller, Get, Param, ParseIntPipe, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { OrganizationMembershipGuard } from '../organizations/guards/organization-membership.guard';
import { ActivityLogService } from './activity-log.service';

@UseGuards(JwtAuthGuard, OrganizationMembershipGuard)
@Controller('organizations/:organizationId/activity-logs')
export class ActivityController {
  constructor(private readonly activityLogService: ActivityLogService) {}

  @Get()
  findRecent(
    @Param('organizationId') organizationId: string,
    @Query('limit', new ParseIntPipe({ optional: true })) limit?: number,
  ) {
    return this.activityLogService.findRecentForOrg(organizationId, limit);
  }
}
