import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsArray, IsInt, IsNotEmpty, IsString, IsUUID, Max, Min } from "class-validator";

export class MovieDto {
    @ApiProperty({
        description: "Movie's title",
        example: "The Disaster Artist",
        type: String
    })
    @IsNotEmpty()
    @IsString()
    title: string;

    @ApiProperty({
        description: "Release year",
        example: 2017,
        type: Number
    })
    @IsNotEmpty()
    @IsInt()
    @Min(1888)
    @Max(new Date().getFullYear())
    releaseYear: number;

    @ApiPropertyOptional({
        description: "Image URL",
        example: "https://google.com/image/12345.jpg",
        type: String
    })
    @IsString()
    imageUrl: string;

    @ApiPropertyOptional({
        description: "Actors ID",
        example: ["1", "2", "3"],
        type: Array
    })
    @IsArray()
    @IsUUID('4', { each: true })
    actorIds: string[];
}