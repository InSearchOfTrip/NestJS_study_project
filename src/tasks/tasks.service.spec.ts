import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { TasksService } from './tasks.service.js';

describe('TasksService', () => {
  let service: TasksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TasksService],
    }).compile();

    service = module.get(TasksService);
  });

  it('should return all tasks', () => {
    expect(service.getTasksFromService()).toHaveLength(3);
  });

  it('should return a task by id', () => {
    expect(service.getTaskByIdFromService(1)).toMatchObject({
      id: 1,
      title: 'Task 1',
    });
  });

  it('should throw NotFoundException for unknown id', () => {
    expect(() => service.getTaskByIdFromService(999)).toThrow(NotFoundException);
  });

  it('should create a task', () => {
    expect(service.createTaskFromService({
      title: 'Test task',
      description: 'Test description',
    })).toMatchObject({
      id: 4,
      title: 'Test task',
      description: 'Test description',
    });
  });
});