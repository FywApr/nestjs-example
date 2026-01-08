import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
// import { ActorEntity } from './entities1/actor.entity';
import { Repository } from 'typeorm';
import { CreateActorDto } from './dto/create-actor.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Actor } from '@prisma/client';

@Injectable()
export class ActorService {
    // TYPEORM
    // constructor(@InjectRepository(ActorEntity) private readonly actorRepository: Repository<ActorEntity>) { }

    // async create(dto: CreateActorDto): Promise<ActorEntity> {
    //     const { name } = dto;

    //     const actor = this.actorRepository.create({
    //         name
    //     });
    //     return this.actorRepository.save(actor);
    // }

    // PRISMA
    constructor(private readonly prismaService: PrismaService) { }

    async create(dto: CreateActorDto): Promise<Actor> {
        const { name } = dto;

        const actor = await this.prismaService.actor.create({
            data:
            {
                name, 
            }
        })
        return actor;
    }
}
