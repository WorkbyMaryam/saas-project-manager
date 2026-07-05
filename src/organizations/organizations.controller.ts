import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator';
import { OrganizationsService } from './organizations.service';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { OrganizationMembershipGuard } from './guards/organization-membership.guard';

@UseGuards(JwtAuthGuard)
@Controller('organizations')
export class OrganizationsController {
  constructor(private readonly organizationsService: OrganizationsService) {}

  @Post()
  create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateOrganizationDto) {
    return this.organizationsService.create(user.id, dto);
  }

  @Get()
  findAll(@CurrentUser() user: AuthenticatedUser) {
    return this.organizationsService.findAllForUser(user.id);
  }

  @UseGuards(OrganizationMembershipGuard)
  @Get(':organizationId')
  findOne(@Param('organizationId') organizationId: string) {
    return this.organizationsService.findById(organizationId);
  }

  @UseGuards(OrganizationMembershipGuard)
  @Get(':organizationId/stats')
  getStats(@Param('organizationId') organizationId: string) {
    return this.organizationsService.getTaskStats(organizationId);
  }
}
