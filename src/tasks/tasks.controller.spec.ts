import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';

describe('TasksController', () => {
  let tasksController: TasksController;
  let tasksService: TasksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [TasksService],
    }).compile();

    tasksService = module.get(TasksService);
    tasksController = module.get(TasksController);
  });

  it('should call getTasks', () => {
    const tasks = [
      { id: 1, title: 'Task 1', description: 'Description for Task 1' },
    ];

    vi.spyOn(tasksService, 'getTasksFromService').mockImplementation(() => tasks);

    expect(tasksController.getTasksFromController()).toBe(tasks);
    expect(tasksService.getTasksFromService).toHaveBeenCalledTimes(1);
  });

  it('should pass id to getTaskById', () => {
    const task = {
      id: 1,
      title: 'Task 1',
      description: 'Description for Task 1',
    };

    vi.spyOn(tasksService, 'getTaskByIdFromService').mockImplementation(() => task);

    expect(tasksController.getTaskByIdFromController(1)).toBe(task);
    expect(tasksService.getTaskByIdFromService).toHaveBeenCalledWith(1);
  });

  it('should pass dto to createTask', () => {
    const dto = {
      title: 'Test task',
      description: 'Test description',
    };
    const createdTask = { id: 4, ...dto };

    vi.spyOn(tasksService, 'createTaskFromService').mockImplementation(() => createdTask);

    expect(tasksController.createTaskFromController(dto)).toBe(createdTask);
    expect(tasksService.createTaskFromService).toHaveBeenCalledWith(dto);
  });
});