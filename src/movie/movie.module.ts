import { Global, Module } from '@nestjs/common';
import { MovieService } from './movie.service';
import { MovieController } from './movie.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
// import { ActorEntity } from 'src/actor/entities1/actor.entity';
// import { MovieEntity } from './entities/movie.entity';
// import { MoviePosterEntity } from './entities/poster.entity';

@Global()
@Module({
  // imports: [TypeOrmModule.forFeature([ ActorEntity])],
  controllers: [MovieController],
  providers: [MovieService],
})
export class MovieModule { }
