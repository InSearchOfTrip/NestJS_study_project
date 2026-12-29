import { Controller, Get, Post, Put, Delete, HttpCode, HttpStatus, Body, Param, ParseIntPipe, Patch } from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';

interface User {
  id: number;
  email: string;
  role: string;
}

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tasks')
export class TasksController {
    constructor(private readonly tasksService: TasksService) { }

    @Get()
    async getTasksFromController(@CurrentUser() user: User) {
        return await this.tasksService.getTasksFromService(user.id);
    }
    @Get(':id')
    async getTaskByIdFromController(@Param('id', ParseIntPipe) id: number) {
        return await this.tasksService.getTaskByIdFromService(id);
    }
    @Put(':id')
    async updateTaskFromController(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: CreateTaskDto
    ) {
        return await this.tasksService.updateTaskFromService(id, dto);
    }

    @Post()
    async createTaskFromController(@Body() dto: CreateTaskDto) {
        return await this.tasksService.createTaskFromService(dto);
    }

    @Patch(':id')
    async patchTaskFromController(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateTaskDto
    ) {
        // This will be handled by the service method which has proper error handling
        return await this.tasksService.patchTaskFromService(id, dto)
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async deleteTaskFromController(@Param('id', ParseIntPipe) id: number) {
       return await this.tasksService.deleteTaskFromService(id);
    }
}
