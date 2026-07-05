import { Module } from '@nestjs/common';
import { OrganizationsModule } from '../organizations/organizations.module';
import { ActivityController } from './activity.controller';
import { ActivityLogService } from './activity-log.service';

@Module({
  imports: [OrganizationsModule],
  controllers: [ActivityController],
  providers: [ActivityLogService],
  exports: [ActivityLogService],
})
export class ActivityModule {}
