import { Controller, Get, HttpStatus, Param, Post, Query } from '@nestjs/common';
import { SeriesService } from './series.service';
import { ApiBody, ApiHeader, ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { title } from 'process';
import { SeriesResponse } from './dto/series.dto';

@ApiTags("Series")
@Controller('series')
export class SeriesController {
  constructor(private readonly seriesService: SeriesService) { }

  @ApiOperation({
    summary: "Get all tv-series",
    description: "Getting whole list tv-series"
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "TV-series are found",
    type: [SeriesResponse]
  })
  @Get()
  findAll() {
    return [
      {
        id: 1,
        title: "The Disaster Artist"
      },
      {
        id: 2,
        title: "Superbad"
      },
    ]
  }

  @ApiOperation({
    summary: "Get one tv-series",
    description: "Getting an information about one tv-series"
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "TV-series are found",
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "TV-series are not found",
  })
  // @ApiParam({ name: 'id', type: 'string', description: "ID" })
  @ApiHeader({ name: "X-Auth-Token", description: "Token for an authorization" })
  // @ApiQuery({ name: "year", type: "number", description: "Filter " })
  @Get(':id')
  findById(@Param("id") id: string, @Query("year") year: number) {
    return {
      id: 1,
      title: "The Disaster Artist"
    }
  }

  @ApiOperation({ summary: 'Create TV-series' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string', example: "11.22.63" }
      }
    }
  })
  @Post()
  create() {

  }
}
