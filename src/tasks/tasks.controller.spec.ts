import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('TasksController', () => {
  let tasksController: TasksController;
  let tasksService: TasksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [TasksService, {
        provide: PrismaService,
        useValue: { task: { findMany: async () => [] } },
      },],
    }).compile();

    tasksService = module.get(TasksService);
    tasksController = module.get(TasksController);
  });

  it('should call getTasks', async () => {
    const tasks = [
      { id: 1, title: 'Task 1', description: 'Description for Task 1' },
    ];

    vi.spyOn(tasksService, 'getTasksFromService').mockResolvedValue(tasks);

    await expect(tasksController.getTasksFromController()).resolves.toBe(tasks);
    expect(tasksService.getTasksFromService).toHaveBeenCalledTimes(1);
  });

  it('should pass id to getTaskById', async () => {
    const task = {
      id: 1,
      title: 'Task 1',
      description: 'Description for Task 1',
    };

    vi.spyOn(tasksService, 'getTaskByIdFromService').mockResolvedValue(task);

    await expect(tasksController.getTaskByIdFromController(1)).resolves.toBe(task);
    expect(tasksService.getTaskByIdFromService).toHaveBeenCalledWith(1);
  });

  it('should pass dto to createTask', async () => {
    const dto = {
      title: 'Test task',
      description: 'Test description',
    };
    const createdTask = { id: 4, ...dto };

    vi.spyOn(tasksService, 'createTaskFromService').mockResolvedValue(createdTask);

    await expect(tasksController.createTaskFromController(dto)).resolves.toBe(createdTask);
    expect(tasksService.createTaskFromService).toHaveBeenCalledWith(dto);
  });
});