import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class RoleGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const role = request.headers['x-user-role'];
    const roleValue = Array.isArray(role) ? role[0] : role;

    if (roleValue !== 'admin') {
      throw new UnauthorizedException('Admin role required');
    }

    return true;
  }
}
