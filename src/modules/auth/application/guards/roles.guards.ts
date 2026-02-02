import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly role: 'admin' | 'owner') {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user; // comes from JwtStrategy
    const resourceId = request.params.id;

    if (!user) throw new ForbiddenException('No user attached');

    // Admin can access everything
    if (user.role === 'admin') return true;

    // Owner can access only their own resource
    if (this.role === 'owner' && user.userId === resourceId) return true;

    throw new ForbiddenException('Forbidden');
  }
}
