# AGENTS.md

## NestJS

This app's version of NestJS is likely newer than what you know. https://docs.nestjs.com/llms.txt indexes its documentation, with a markdown page per chapter.

The official NestJS agent skills are installed with `npx @nestjs/skills add --agent all`, which also updates them: the mistakes agents make in Nest apps, with recipes checked on the released packages. An agent loads a skill when a task matches it.

Nest has first-party packages for these, so check them before adding another library or writing your own:

- Databases: [`@nestjs/typeorm`](https://docs.nestjs.com/data/typeorm.md), [`@nestjs/drizzle`](https://docs.nestjs.com/data/drizzle.md), [`@nestjs/mongoose`](https://docs.nestjs.com/data/mongodb.md), [`@nestjs/sequelize`](https://docs.nestjs.com/data/sequelize.md).
- OpenAPI: [`@nestjs/swagger`](https://docs.nestjs.com/openapi/introduction.md). GraphQL: [`@nestjs/graphql`](https://docs.nestjs.com/graphql/quick-start.md). WebSockets: [`@nestjs/websockets`](https://docs.nestjs.com/websockets/gateways.md). Microservices: [`@nestjs/microservices`](https://docs.nestjs.com/microservices/basics.md).
- Sign-in: [`@nestjs/authentication`](https://docs.nestjs.com/security/authentication.md). Permissions: [`@nestjs/authorization`](https://docs.nestjs.com/security/authorization.md). Rate limiting: [`@nestjs/throttler`](https://docs.nestjs.com/security/rate-limiting.md).
- Configuration: [`@nestjs/config`](https://docs.nestjs.com/application/configuration.md). Caching: [`@nestjs/cache-manager`](https://docs.nestjs.com/data/caching.md). Health checks: [`@nestjs/terminus`](https://docs.nestjs.com/reliability/terminus.md). Events inside the app: [`@nestjs/event-emitter`](https://docs.nestjs.com/application/events.md).
- Email: [`@nestjs/mail`](https://docs.nestjs.com/application/mail.md). Files, S3 included: [`@nestjs/storage`](https://docs.nestjs.com/application/file-storage.md). Translations: [`@nestjs/i18n`](https://docs.nestjs.com/application/i18n.md).
- Retries, timeouts and circuit breakers: [`@nestjs/resilience`](https://docs.nestjs.com/reliability/resilience.md).
- Idempotency keys: [`@nestjs/idempotency`](https://docs.nestjs.com/reliability/idempotency.md). Transactional outbox: [`@nestjs/outbox`](https://docs.nestjs.com/reliability/outbox.md). Sending and receiving webhooks: [`@nestjs/webhooks`](https://docs.nestjs.com/http/webhooks.md).
- Queues: [`@nestjs/bullmq`](https://docs.nestjs.com/application/queues.md). Scheduled jobs: [`@nestjs/schedule`](https://docs.nestjs.com/application/task-scheduling.md).
- Running a scheduled job on one instance, and locks: [`@nestjs/locks`](https://docs.nestjs.com/reliability/locks.md). Processes that take days: [`@nestjs/workflows`](https://docs.nestjs.com/reliability/workflows.md).

## Development Workflow

This project follows a structured approach to learning NestJS development:

### Learning Approach

1. **Step-by-Step Progression**: Building on previously learned concepts
2. **Hands-on Practice**: Writing code rather than copying from examples
3. **Practical Application**: Applying concepts to real API development
4. **Testing Integration**: Ensuring code quality through unit and E2E tests

### Development Environment

- Node.js and npm
- NestJS 12, TypeScript, ESM
- Windows with Git Bash (PowerShell scripts blocked by execution policy)
- Testing with Vitest and Supertest

### Integration Points

- `src/app.module.ts`: Main application module structure
- `src/tasks/tasks.module.ts`: Task management module with dependencies
- `src/tasks/tasks.controller.ts`: Route handlers for task operations
- `src/tasks/tasks.service.ts`: Business logic for task operations

### Key Learning Areas

These are the core concepts to focus on in your project:
- **Module Architecture**: Understanding how NestJS modules work together
- **Dependency Injection**: Proper use of providers and services
- **HTTP Handling**: CRUD operations with proper status codes
- **Data Validation**: DTOs with class-validator and global ValidationPipe
- **Testing**: Unit tests with Vitest and E2E tests with Supertest

### Testing Approach

When running tests:
```bash
npm run test
```

Testing focuses on:
- Verifying controller behavior with mock services
- Ensuring proper HTTP responses and status codes
- Testing service logic with direct method calls
- Validating error handling for edge cases

### Production Considerations

When deploying:
```bash
npm run build
npm run start:prod
```

Development focuses on:
- Maintaining clean code structure and patterns
- Ensuring proper error handling and validation
- Optimizing for performance and maintainability
