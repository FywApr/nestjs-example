import { IsArray, IsEnum, IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, IsUrl, IsUUID, Length, Matches, MinLength } from "class-validator";
import { StartsWith } from "../decorators/starts-with.decorator";

export enum TaskTag {
    WORK = 'work',
    STUDY = 'study',
    HOME = 'home',
}

export class CreateTaskDTO {
    @IsString()
    @IsNotEmpty()
    @Length(2, 100)
    @StartsWith('Task:')
    title: string;
    
    @IsString()
    @IsOptional()
    description: string;

    // @IsNumber({}, {message: "Приоритет должен быть числом"})
    @IsInt({ message: "Приоритет должен быть целым числом" })
    @IsPositive({ message: "Приоритет должен быть больше нуля" })
    @IsOptional()
    priority: number;

    @IsOptional()
    @IsArray({ message: "Теги должны быть массивом" })
    @IsEnum(TaskTag, { each: true, message: "Недопустимый тег" })
    tags: string[];

    // @IsString()
    // @IsOptional()
    // @MinLength(6)
    // @Matches(/^(?=.*[A-Z]).+$/)
    // password: string;

    // @IsUrl()
    // @IsOptional()
    // url: string;

    // @IsUUID()
    // @IsOptional()
    // userId: string;
}