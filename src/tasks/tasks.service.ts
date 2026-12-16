import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';

@Injectable()
export class TasksService {

    constructor(private readonly prisma: PrismaService) { }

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
                (error.code === 'P2025' || error.message.includes('not found'))
            ) {
                throw new NotFoundException(`Task with id ${id} not found`);
            }

            throw error;
        }
    }

    async patchTaskFromService(id: number, dto: UpdateTaskDto) {
        // First check if task exists - this will throw NotFoundException if not found (404)
        // const existingTask = await this.getTaskByIdFromService(id);

        // Check if DTO is empty
        const updates = Object.fromEntries(
            Object.entries(dto).filter(([, value]) => value !== undefined),
        );

        if (Object.keys(updates).length === 0) {
            throw new BadRequestException('Provide at least one field to update');
        }

        try {
            return await this.prisma.task.update({
                where: { id },
                data: updates,
            });
        } catch (error) {

            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025'
            ) {
                throw new NotFoundException(`Task with id ${id} not found`);
            }

            throw new NotFoundException(`Task with id ${id} not found`);
        }
    }

    async deleteTaskFromService(id: number) {
        try {
            await this.prisma.task.delete({
                where: { id },
            });
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                (error.code === 'P2025' || error.message.includes('not found'))
            ) {
                throw new NotFoundException(`Task with id ${id} not found`);
            }

            throw error;
        }
    }
}
