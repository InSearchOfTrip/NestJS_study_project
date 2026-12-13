import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { TasksService } from './tasks.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { vi } from 'vitest';

const tasksFromDb = [
  { id: 1, title: 'Task from database', description: 'Test description' },
];

const prismaMock = {
  task: {
    findMany: vi.fn().mockResolvedValue(tasksFromDb),
    findUnique: vi.fn().mockResolvedValue(tasksFromDb[0]),
    create: vi.fn()
  },
};

describe('TasksService', () => {
  let service: TasksService;

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
  });

  it('returns tasks from Prisma', async () => {
    await expect(service.getTasksFromService()).resolves.toEqual(tasksFromDb);
  });


  it('should return a task by id', async () => {
    await expect(service.getTaskByIdFromService(1)).resolves.toMatchObject({ id: 1, title: 'Task from database', description: 'Test description' });
  });

  it('should throw NotFoundException for unknown id', async () => {
    prismaMock.task.findUnique.mockResolvedValueOnce(null);

    await expect(service.getTaskByIdFromService(999)).rejects.toThrow(NotFoundException);
  });

  it('should create a task', async () => {

    vi.spyOn(prismaMock.task, 'create')
      .mockResolvedValueOnce({
        id: 4,
        title: 'Test task',
        description: 'Test description',
      });

    await expect(service.createTaskFromService({
      title: 'Test task',
      description: 'Test description',
    })).resolves.toMatchObject({
      id: 4,
      title: 'Test task',
      description: 'Test description',
    });
  });
});