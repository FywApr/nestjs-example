import { ApiProperty } from "@nestjs/swagger";

export class SeriesResponse {
    @ApiProperty({
        description: "Series ID",
        example: "1asd",
        type: String
    })
    id: string;

    @ApiProperty({
        description: "Title",
        example: "11.22.63",
        type: String
    })
    title: string;
}