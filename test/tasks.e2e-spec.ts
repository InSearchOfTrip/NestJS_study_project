import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

describe('Task API (e2e)', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;

  const initialTasks = [
    { id: 1, title: 'Task 1', description: 'Description for Task 1' },
    { id: 2, title: 'Task 2', description: 'Description for Task 2' },
    { id: 3, title: 'Task 3', description: 'Description for Task 3' }
  ];

  async function setupDatabase() {
    try {
      await prisma.task.deleteMany({});
      await prisma.task.createMany({
        data: initialTasks,
      });
    } catch (error) {
      console.error('Error setting up database:', error);
      throw error;
    }
  }

  async function cleanupDatabase() {
    try {
      await prisma.task.deleteMany({});
    } catch (error) {
      console.error('Error cleaning up database:', error);
      throw error;
    }
  }

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    
    // Получаем экземпляр PrismaService
    prisma = moduleFixture.get<PrismaService>(PrismaService);

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    await app.init();
    await setupDatabase();
  });

  afterEach(async () => {
    await cleanupDatabase();
    await app.close();
  });

  it('/tasks (GET)', () => {
    return request(app.getHttpServer())
      .get('/tasks')
      .expect(200)
      .expect([{ id: 1, title: 'Task 1', description: 'Description for Task 1' },
      { id: 2, title: 'Task 2', description: 'Description for Task 2' },
      { id: 3, title: 'Task 3', description: 'Description for Task 3' }])
  });

  it('/tasks/1 (GET)', () => {
    return request(app.getHttpServer())
      .get('/tasks/1')
      .expect(200)
      .expect({ id: 1, title: 'Task 1', description: 'Description for Task 1' })

  });
  it('/tasks/999 (GET)', () => {
    return request(app.getHttpServer())
      .get('/tasks/999')
      .expect(404)
      .expect({
        message: 'Task with id 999 not found',
        error: 'Not Found',
        statusCode: 404,
      })
  });

  it('/tasks/text (GET)', () => {
    return request(app.getHttpServer())
      .get('/tasks/abc')
      .expect(400)
      .expect({
        message: 'Validation failed (numeric string is expected)',
        error: 'Bad Request',
        statusCode: 400,
      })
  });

  it('/tasks (POST)', () => {
    return request(app.getHttpServer())
      .post('/tasks')
      .send({
        title: 'Test task',
        description: 'Test description'
      })
      .expect(201)
      .expect((res) => {
        // Instead of expecting specific ID, just verify the structure
        expect(res.body).toHaveProperty('id');
        expect(res.body.title).toBe('Test task');
        expect(res.body.description).toBe('Test description');
      })
  });


  it('/tasks (POST) rejects invalid data', () => {
    return request(app.getHttpServer())
      .post('/tasks')
      .send({
        title: 111,
        description: false
      })
      .expect(400)
      .expect({
        "message": [
          "title must be shorter than or equal to 100 characters",
          "title must be a string",
          "description must be shorter than or equal to 500 characters",
          "description must be a string"
        ],
        "error": "Bad Request",
        "statusCode": 400
      })
  });

  it('/tasks/3 (PUT)', () => {
    return request(app.getHttpServer())
      .put('/tasks/3')
      .send({
        title: 'Test task changed',
        description: 'Test description changed'
      })
      .expect(200)
      .expect({
        id: 3,
        title: 'Test task changed',
        description: 'Test description changed'
      })
  });

  it('/tasks/3 without data (PATCH)', () => {
    return request(app.getHttpServer())
      .patch('/tasks/3')
      .send({})
      .expect(400)
      .expect({
        "error": "Bad Request",
        "message": "Provide at least one field to update",
        "statusCode": 400,
      })
  });

  it('/tasks/3 with one field (PATCH)', () => {
    return request(app.getHttpServer())
      .patch('/tasks/3')
      .send({
        title: 'Test task changed',
      })
      .expect(200)
      .expect({
        id: 3,
        title: 'Test task changed',
        description: 'Description for Task 3'
      })
  });

  it('/tasks/999 wrong id (PATCH)', () => {
    return request(app.getHttpServer())
      .patch('/tasks/999')
      .send({
         title: 'Test task changed',
      })
      .expect(404)
      .expect({
        error: 'Not Found',
        message: 'Task with id 999 not found',
        statusCode: 404,
      })
  });

  it('/tasks/2 with description only (PATCH)', () => {
    return request(app.getHttpServer())
      .patch('/tasks/2')
      .send({ description: 'Updated description' })
      .expect(200)
      .expect({
        id: 2,
        title: 'Task 2',
        description: 'Updated description',
      });
  });

  it('/tasks/2 with invalid title type (PATCH)', () => {
    return request(app.getHttpServer())
      .patch('/tasks/2')
      .send({ title: 123 })
      .expect(400);
  });


  it('/tasks/999 (PUT)', () => {
    return request(app.getHttpServer())
      .put('/tasks/999')
      .send({
        title: 'Test task changed',
        description: 'Test description changed'
      })
      .expect(404)
      .expect({
        message: 'Task with id 999 not found',
        error: 'Not Found',
        statusCode: 404,
      })
  });

  it('/tasks/3 (DELETE)', async () => {
    await request(app.getHttpServer())
      .delete('/tasks/3')
      .expect(204);

    return request(app.getHttpServer())
      .get('/tasks/3')
      .expect(404)
      .expect({
        message: 'Task with id 3 not found',
        error: 'Not Found',
        statusCode: 404,
      });
  });

  it('/tasks/999 (DELETE)', () => {
    return request(app.getHttpServer())
      .delete('/tasks/999')
      .expect(404)
      .expect({
        message: 'Task with id 999 not found',
        error: 'Not Found',
        statusCode: 404,
      });
  });

  afterEach(async () => {
    await app.close();
  });
});
