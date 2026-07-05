import { SetMetadata } from '@nestjs/common';
import { OrgRole } from '../../../generated/prisma/enums';

export const ROLES_KEY = 'orgRoles';
export const Roles = (...roles: OrgRole[]) => SetMetadata(ROLES_KEY, roles);
