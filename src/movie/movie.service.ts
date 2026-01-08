import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
// import { MovieEntity } from './entities/movie.entity';
import { In, Not, Repository } from 'typeorm';
import { MovieDto } from './dto/movie.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Movie, MoviePoster } from '@prisma/client';
// import { ActorEntity } from 'src/actor/entities1/actor.entity';
// import { MoviePosterEntity } from './entities/poster.entity';

@Injectable()
export class MovieService {
    // constructor(
    //     @InjectRepository(MovieEntity) private readonly movieRepository: Repository<MovieEntity>,
    //     @InjectRepository(MoviePosterEntity) private readonly posterRepository: Repository<MoviePosterEntity>,
    //     @InjectRepository(ActorEntity) private readonly actorRepository: Repository<ActorEntity>
    // ) { }

    // async findAll(): Promise<MovieEntity[]> {
    //     return await this.movieRepository.find({
    //         where: {
    //             isAvailable: true
    //         },
    //         order: {
    //             createdAt: 'desc'
    //         },
    //         // Выводить кол-во записей
    //         // take: 1

    //         // Выбор определенных полей
    //         // select: {
    //         //     id: true,
    //         //     title: true
    //         // }
    //     })
    // }

    // async create(dto: MovieDto): Promise<MovieEntity> {
    //     const { title, releaseYear, actorIds, imageUrl } = dto;

    //     const actors = await this.actorRepository.find({
    //         where: {
    //             id: In(actorIds)
    //         }
    //     })

    //     if (!actors || !actors.length) throw new NotFoundException('Актеры не найдены')

    //     let poster: MoviePosterEntity | null = null;

    //     if (imageUrl) {
    //         poster = this.posterRepository.create({
    //             url: imageUrl
    //         });
    //         await this.posterRepository.save(poster);
    //     }

    //     const movie = await this.movieRepository.create({
    //         title,
    //         releaseYear,
    //         poster,
    //         actors
    //     });

    //     return await this.movieRepository.save(movie);
    // }

    // async findById(id: string): Promise<MovieEntity> {
    //     const movie = await this.movieRepository.findOne({
    //         where: {
    //             id
    //         },
    //         relations: ['actors']
    //     });

    //     if (!movie) throw new NotFoundException('Фильм не найден');

    //     return movie;
    // }

    // async update(id: string, dto: MovieDto): Promise<boolean> {
    //     const movie = await this.findById(id);

    //     Object.assign(movie, dto);

    //     await this.movieRepository.save(movie);
    //     return true;
    // }

    // async delete(id: string): Promise<string> {
    //     const movie = await this.findById(id);

    //     await this.movieRepository.remove(movie);
    //     return `Фильм ${id} удален`
    // }


    // Prisma
    constructor(private readonly prismaService: PrismaService) { }

    async findAll() {
        return await this.prismaService.movie.findMany({
            where: {
                isAvailable: true
            },
            orderBy: { createdAt: 'desc' },
            select: {
                id: true,
                title: true,
                actors: {
                    select: {
                        id: true,
                        name: true
                    }
                }
            }
            // include: {
            //     actors: {
            //         select: {
            //             id: true,
            //             name: true
            //         }
            //     }
            // }
        })
    }

    async findById(id: string): Promise<Movie> {
        const movie = await this.prismaService.movie.findUnique({
            where: {
                id
            },
            include: {
                actors: true,
                poster: true,
                reviews: true
            }
        });

        if (!movie || !movie.isAvailable) throw new NotFoundException("Фильм не найден");
        return movie;
    }

    async create(dto: MovieDto): Promise<Movie> {
        const { title, releaseYear, imageUrl, actorIds } = dto;
        const actors = await this.prismaService.actor.findMany({
            where: {
                id: {
                    in: actorIds
                }
            }
        })

        if (!actors || !actors.length) throw new NotFoundException("Один или несколько актеров не найдены");

        const movie = await this.prismaService.movie.create({
            data: {
                title,
                releaseYear,
                poster: imageUrl ? {
                    create: { url: imageUrl }
                } : undefined,
                actors: {
                    connect: actors.map(actor => ({
                        id: actor.id
                    }))
                }
            },
            // select: {
            //     actors: {
            //         select: {
            //             id: true,
            //             name: true
            //         }
            //     }
            // }
        })

        return movie;
    }

    async update(id: string, dto: MovieDto): Promise<boolean> {
        const movie = await this.findById(id);
        const actors = await this.prismaService.actor.findMany({
            where: {
                id: {
                    in: dto.actorIds
                }
            }
        })

        if (!actors || !actors.length) throw new NotFoundException("Один или несколько актеров не найдены");

        await this.prismaService.movie.update({
            where: {
                id: movie.id
            },
            data: {
                title: dto.title,
                releaseYear: dto.releaseYear,
                poster: dto.imageUrl ? {
                    create: { url: dto.imageUrl }
                } : undefined,
                actors: {
                    connect: actors.map(actor => ({
                        id: actor.id
                    }))
                }
            }
        });

        return true;
    }

    async delete(id: string): Promise<boolean> {
        const movie = await this.findById(id);

        await this.prismaService.movie.delete({
            where: {
                id
            }
        })

        return true;
    }
}
