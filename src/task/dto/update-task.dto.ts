import { IsBoolean, IsNotEmpty, IsOptional, IsString, Length } from "class-validator";

export class UpdateTaskDTO {
    @IsString({ message: 'Название задачи должно быть строкой' })
    @IsNotEmpty({ message: 'Название задачи не должно быть пустым' })
    @Length(2, 100, { message: 'Название задачи должно быть от 2 до 100 символов' })
    title: string;
    @IsBoolean({ message: "Статус должен быть булевым выражением" })
    isCompleted: boolean;
}