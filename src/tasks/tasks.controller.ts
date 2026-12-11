import { Controller, Get, Post, Put, Delete, HttpCode, HttpStatus, Body, Param, ParseIntPipe, Patch } from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';

@Controller('tasks')
export class TasksController {
    constructor(private readonly tasksService: TasksService) { }

    @Get()
    getTasksFromController() {
        return this.tasksService.getTasksFromService();
    }
    @Get(':id')
    getTaskByIdFromController(@Param('id', ParseIntPipe) id: number) {
        return this.tasksService.getTaskByIdFromService(id);
    }
    @Put(':id')
    updateTaskFromController(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: CreateTaskDto
    ) {
        return this.tasksService.updateTaskFromService(id, dto);
    }

    @Post()
    createTaskFromController(@Body() dto: CreateTaskDto) {
        return this.tasksService.createTaskFromService(dto);
    }

    @Patch(':id')
    patchTaskFromController(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateTaskDto
    ) {
        return this.tasksService.patchTaskFromService(id, dto)
    }



    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    deleteTaskFromController(@Param('id', ParseIntPipe) id: number) {
        this.tasksService.deleteTaskFromService(id);
    }
}
