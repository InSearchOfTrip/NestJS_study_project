# Genearal rulles
Context Management Rules

Never read the entire project recursively.

Never read all source files unless explicitly requested.

Start by inspecting the project structure.

Read only files directly related to the current task.

For large files, use targeted sections instead of reading everything.

Avoid repeatedly reading files already analyzed in the current session.

Summarize important findings instead of retaining large raw outputs.

Keep responses concise and avoid unnecessary explanations.

Before reaching the context limit, summarize the current progress, decisions, and remaining tasks.

Never sacrifice task correctness just to reduce context usage.

# NestJS pet project — прогресс к уровню Middle

## Цель

Быстро изучить Backend на NestJS и дойти до уровня Middle-разработчика (устройство на работу). Создавать production-ready API трекера задач, покрывать тестами, документировать, деплоить.

## Контекст ученика и формат обучения

- Ученик — frontend-разработчик, знаком с TypeScript; backend и NestJS изучает с нуля.
- Общаться на русском, объяснять практическими шагами, разбирать как работает код.
- Ученик пишет код сам (режим Ask): предлагать следующий шаг, подсказки, разбор его варианта; не править файлы без просьбы.
- Сначала читать актуальные файлы самостоятельно, не просить пользователя копировать содержимое.

## Среда

- Windows, Git Bash
- Node.js и npm
- NestJS 12, TypeScript, ESM
- npm (в PowerShell скрипты `npm.ps1` блокированы — использовать Git Bash)

## Что изучено (база NestJS)

- Структура приложения: `main.ts`, модули, контроллеры, сервисы, DI.
- HTTP CRUD: `GET`, `POST`, `PUT`, `PATCH`, `DELETE` с правильными статусами.
- `ParseIntPipe`, Query params, Route params.
- DTO + `class-validator` / `class-transformer`.
- Глобальный `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`, `transform`).
- `NotFoundException`, `BadRequestException`, `@HttpCode`.
- `@nestjs/config` для переменных окружения.
- Unit-тесты (Vitest): `describe`, `beforeEach`, `it`, `expect`, mock (`useValue`), `vi.fn()`, `vi.spyOn()`.
- E2E-тесты (Supertest): тестовое Nest-приложение, закрытие в `afterEach`.
- `ValidationPipe` 적용 и в `main.ts`, и в E2E-тестах.

## Текущее приложение

- `GET /` — приветствие.
- `GET /tasks` — список задач (с пагинацией/фильтрацией при необходимости).
- `GET /tasks/:id` — задача по ID (`404` на несуществующий, `400` на нечисловой).
- `POST /tasks` — создание через `CreateTaskDto` → `201`.
- `PUT /tasks/:id` — полное обновление → `200`.
- `PATCH /tasks/:id` — частичное обновление через `UpdateTaskDto` → `200` / `400` на пустое тело.
- `DELETE /tasks/:id` — удаление → `204 No Content`, `404` на несуществующий.
- `src/tasks/TasksModule`, `TasksController`, `TasksService`; `AppModule` импортирует `TasksModule`.
- Хранилище: **PostgreSQL через Prisma ORM** (`PrismaService`).
- Имена методов: `...FromController` → `...FromService` (учебное соглашение, пока оставить).

## Тесты

- `src/tasks/tasks.service.spec.ts` — unit-тесты сервиса (4 теста).
- `src/tasks/tasks.controller.spec.ts` — unit-тесты контроллера (3 теста).
- `test/tasks.e2e-spec.ts` — E2E-тесты (15 тестов): все маршруты, валидация, 404/400/201/204.
- `npm test`: 2 файла, 7 тестов ✅
- `npm run test:e2e`: 1 файл, 15 тестов ✅

## Дорожная карта к Middle (следующие шаги)

### 1. Аутентификация и авторизация (JWT)
- Регистрация/вход, хеширование паролей (`bcrypt`).
- `JwtStrategy`, `JwtAuthGuard`, `RolesGuard`, кастомный декоратор пользователя.
- Защита маршрутов задач (только владелец / админ).
- Refresh-токены, блокировка токена (optional).
- (уже реализовано: auth модуль с регистрацией/входом и JWT)

### 2. Документация API (Swagger / OpenAPI) ВРЕМЕННО ПРОПУСТИМ!!!
- `@nestjs/swagger`: декораторы `@ApiTags`, `@ApiOperation`, `@ApiResponse`, `@ApiBody`, `@ApiParam`.
- `ApiProperty` в DTO.
- Swagger UI по `/api`.

### 3. Production-ready практики
- Глобальный `ExceptionFilter` для единого формата ошибок.
- Логирование (`@nestjs/pino` или `winston`).
- Интерцепторы (transform response, logging, timeout).
- Middleware (request ID, CORS).
- Класс-based валидация с кастомными декораторами.

### 4. База данных и оптимизация
- Prisma: транзакции, relation load, пагинация, сортировка.
- Индексы, мягкое удаление (`softDelete`).
- Миграции Prisma.

### 5. Файлы и загрузка
- `@nestjs/platform-express`, Multer, загрузка вложений к задачам.
- Static serving / S3 (опционально).

### 6. Деплой и инфраструктура
- `Dockerfile`, `docker-compose.yml` (app + postgres).
- Переменные окружения (`.env.example`).
- `npm run build` → `npm run start:prod`.
- Health check endpoint.

### 7. Дополнительно (Middle+)
- Кэширование (`@nestjs/cache-manager`).
- Очереди (`@nestjs/bullmq`).
- События (`@nestjs/event-emitter`).
- WebSockets (опционально).
- API versioning, глобальный префикс.

## Как продолжить

В новом чате прочитать этот файл, проверить актуальные исходники (`src/`, `test/`), начать с пункта **1 (JWT-аутентификация)**. Давать ученику небольшие задания, чтобы он писал код сам. Не переформатировать весь проект без необходимости.
