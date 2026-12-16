import { NotFoundException, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';

export class PrismaErrorHandler {
  static handlePrismaError(id: number | undefined, error: any): never {
    // Проверяем, является ли ошибка ошибкой Prisma Client
    if (error && typeof error === 'object' && error.code) {
      switch (error.code) {
        case 'P2025':
          if (id !== undefined) {
            throw new NotFoundException(`Task with id ${id} not found`);
          } else {
            throw new NotFoundException(`Record not found`);
          }
        case 'P2002':
          // Unique constraint violation
          throw new BadRequestException(`Task with provided data already exists`);
        case 'P2003':
          // Foreign key constraint violation
          throw new BadRequestException(`Cannot delete task because it is referenced by another entity`);
        case 'P2009':
          // Value too long for column
          throw new BadRequestException(`Data provided exceeds maximum length allowed`);
        case 'P2023':
          // Inconsistent column data type
          throw new BadRequestException(`Data type mismatch detected`);
        default:
          throw new InternalServerErrorException(`Database error: ${error.message || error}`);
      }
    } else if (error instanceof Prisma.PrismaClientValidationError) {
      throw new BadRequestException(`Validation error: ${error.message}`);
    } else if (error instanceof Prisma.PrismaClientInitializationError) {
      throw new InternalServerErrorException(`Database connection error: ${error.message}`);
    }
    throw error;
  }
}