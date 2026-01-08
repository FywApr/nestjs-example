import { Module } from '@nestjs/common';
import { ActorService } from './actor.service';
import { ActorController } from './actor.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
// import { ActorEntity } from './entities1/actor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([])],
  controllers: [ActorController],
  providers: [ActorService],
})
export class ActorModule { }
