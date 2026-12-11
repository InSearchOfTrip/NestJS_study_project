import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';

@Injectable()
export class TasksService {

    private tasks = [{ id: 1, title: 'Task 1', description: 'Description for Task 1' },
    { id: 2, title: 'Task 2', description: 'Description for Task 2' },
    { id: 3, title: 'Task 3', description: 'Description for Task 3' },];


    getTasksFromService() {
        return this.tasks;
    }
    getTaskByIdFromService(id: number) {
        const task = this.tasks.find((task) => task.id === id);

        if (!task) throw new NotFoundException(`Task with id ${id} not found`);

        return task;
    }
    createTaskFromService(dto: CreateTaskDto) {
        const task = {
            id: Math.max(...this.tasks.map((task) => task.id), 0) + 1,
            ...dto,
        };

        this.tasks.push(task);
        return task;
    }

    updateTaskFromService(id: number, dto: CreateTaskDto) {
        const task = this.getTaskByIdFromService(id);

        task.title = dto.title;
        task.description = dto.description;

        return task;
    }

    patchTaskFromService(id: number, dto: UpdateTaskDto) {
        const task = this.getTaskByIdFromService(id);
        const updates = Object.fromEntries(
            Object.entries(dto).filter(([, value]) => value !== undefined),
        );

        if (Object.keys(updates).length === 0) {
            throw new BadRequestException('Provide at least one field to update');
        }
        
        Object.assign(task, updates);
        return task;
    }

    deleteTaskFromService(id: number) {
        const task = this.getTaskByIdFromService(id);
        this.tasks.splice(this.tasks.indexOf(task), 1)
    }
}
