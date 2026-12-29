import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { PrismaErrorHandler } from '../prisma/prisma-error.handler.js';
// import { Prisma } from '../generated/prisma/client.js';

@Injectable()
export class TasksService {

    constructor(private readonly prisma: PrismaService) { }

    async getTasksFromService(userId: number) {
        try {
            return await this.prisma.task.findMany({
                where: {
                    userId: userId
                }
            });
        } catch (error) {
            PrismaErrorHandler.handlePrismaError(undefined, error);
        }
    }
    async getTaskByIdFromService(id: number) {
        try {
            const task = await this.prisma.task.findUnique({ where: { id } });

            if (!task) throw new NotFoundException(`Task with id ${id} not found`);

            return task;
        } catch (error) {
            PrismaErrorHandler.handlePrismaError(id, error);
        }
    }
    async createTaskFromService(dto: CreateTaskDto) {
        try {
            return await this.prisma.task.create({ data: dto });
        } catch (error) {
            PrismaErrorHandler.handlePrismaError(undefined, error);
        }
    }

    async updateTaskFromService(id: number, dto: CreateTaskDto) {
        try {
            return await this.prisma.task.update({
                where: { id },
                data: dto,
            });
        } catch (error) {
            PrismaErrorHandler.handlePrismaError(id, error);
        }
    }

    async patchTaskFromService(id: number, dto: UpdateTaskDto) {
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
            PrismaErrorHandler.handlePrismaError(id, error);
        }
    }

    async deleteTaskFromService(id: number) {
        try {
            await this.prisma.task.delete({
                where: { id },
            });
        } catch (error) {
            PrismaErrorHandler.handlePrismaError(id, error);
        }
    }
}
