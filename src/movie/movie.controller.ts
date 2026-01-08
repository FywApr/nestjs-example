import { Body, Controller, Delete, Get, Headers, Param, Post, Put, Query } from '@nestjs/common';
import { MovieService } from './movie.service';
import { MovieDto } from './dto/movie.dto';

@Controller({
  path: 'movie',
  host: ['localhost', 'google.com']
})
export class MovieController {
  constructor(private readonly movieService: MovieService) { }

  @Get()
  findAll() {
    return this.movieService.findAll();
  }

  @Get(":id")
  findById(@Param('id') id: string) {
    return this.movieService.findById(id);
  }

  @Post()
  create(@Body() dto: MovieDto) {
    return this.movieService.create(dto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: MovieDto) {
    return this.movieService.update(id, dto);
  }

  @Delete(":id")  
  delete(@Param("id") id: string) {
    return this.movieService.delete(id);
  }

  // findAll(@Query('genre') genre: string) {
  // findAll(@Query() query: any) {
  //   return query;
  //   return genre ? `Фильмы легенды ${genre}` : [
  //     {
  //       title: "Goodfellas"
  //     },
  //     {
  //       title: "Casino"
  //     },
  //   ]
  // }
  // }
  // @Post()
  // create(@Body() body: { title: string, genre: string }) {
  //   return `Фильм "${body.title}" был добавлен`
  // }
  // @Get('headers')
  // getHeaders(@Headers() headers: any) {
  //   return headers;
  // }
}
