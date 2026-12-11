import { IsNotEmpty, IsString, MaxLength, ValidateIf } from 'class-validator';

export class UpdateTaskDto {
    @ValidateIf((_object, value) => value !== undefined)
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    title?: string;

    @ValidateIf((_object, value) => value !== undefined)
    @IsString()
    @IsNotEmpty()
    @MaxLength(500)
    description?: string;

}