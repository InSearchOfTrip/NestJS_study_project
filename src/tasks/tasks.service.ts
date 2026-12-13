import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';

@Injectable()
export class TasksService {

    constructor(private readonly prisma: PrismaService) { }

    private tasks = [{ id: 1, title: 'Task 1', description: 'Description for Task 1' },
    { id: 2, title: 'Task 2', description: 'Description for Task 2' },
    { id: 3, title: 'Task 3', description: 'Description for Task 3' },];


    async getTasksFromService() {
        return await this.prisma.task.findMany();
    }
    async getTaskByIdFromService(id: number) {
        const task = await this.prisma.task.findUnique({ where: { id } });

        if (!task) throw new NotFoundException(`Task with id ${id} not found`);

        return task;
    }
    async createTaskFromService(dto: CreateTaskDto) {
        return await this.prisma.task.create({ data: dto });
    }

    async updateTaskFromService(id: number, dto: CreateTaskDto) {
        try {
            return await this.prisma.task.update({
                where: { id },
                data: dto,
            });
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025'
            ) {
                throw new NotFoundException(`Task with id ${id} not found`);
            }

            throw error;
        }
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

    async deleteTaskFromService(id: number) {
        const task = await this.getTaskByIdFromService(id);
        this.tasks.splice(this.tasks.indexOf(task), 1)
    }
}
