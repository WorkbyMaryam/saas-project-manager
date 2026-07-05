import { Module } from '@nestjs/common';
import { OrganizationsController } from './organizations.controller';
import { OrganizationsService } from './organizations.service';
import { OrganizationMembershipGuard } from './guards/organization-membership.guard';
import { RolesGuard } from './guards/roles.guard';

@Module({
  controllers: [OrganizationsController],
  providers: [OrganizationsService, OrganizationMembershipGuard, RolesGuard],
  exports: [OrganizationsService, OrganizationMembershipGuard, RolesGuard],
})
export class OrganizationsModule {}
