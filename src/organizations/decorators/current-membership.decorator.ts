import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { MembershipModel } from '../../../generated/prisma/models';

export const CurrentMembership = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): MembershipModel => {
    const request = ctx.switchToHttp().getRequest();
    return request.membership;
  },
);
