## JWT Authentication Implementation Plan

This plan outlines the steps needed to implement complete JWT authentication for the NestJS application, addressing all missing components from the LEARNING_PROGRESS.md requirements.

### Current Status
The auth module currently has registration/login functionality with JWT and bcrypt, but lacks:
- JwtStrategy implementation
- JwtAuthGuard for route protection  
- RolesGuard for authorization
- Custom @CurrentUser decorator
- Task route protection

### Implementation Steps

1. **Create JwtStrategy for token validation**
   - Implement strategy that extracts JWT from Authorization header
   - Validate token signature and expiration
   - Extract user info from token payload

2. **Implement JwtAuthGuard for route protection**
   - Create guard that uses JwtStrategy for authentication
   - Add role-based authorization checks
   - Handle unauthorized access gracefully

3. **Create RolesGuard for authorization**
   - Implement role-based access control
   - Add @Roles() decorator for route protection
   - Define allowed roles per route

4. **Create @CurrentUser decorator**
   - Implement custom decorator to get user info from request
   - Add user data to request context

5. **Protect existing task routes**
   - Add JwtAuthGuard to task controller methods
   - Implement role-based access for tasks (owner/admin only)
   - Handle authentication/authorization errors properly

### Key Components to Add

- `src/auth/strategies/jwt.strategy.ts`
- `src/auth/guards/jwt-auth.guard.ts` 
- `src/auth/guards/roles.guard.ts`
- `src/auth/decorators/current-user.decorator.ts`
- Update `src/tasks/tasks.controller.ts` to use guards

### Validation Approach
- Test authentication flow with valid/invalid tokens
- Verify role-based access control
- Ensure proper error responses for unauthorized requests
- Test all task routes with authentication

### Risks & Dependencies
- Requires proper JWT configuration in environment variables
- Need to ensure existing auth module remains functional
- Task routes must be updated to work with new guards