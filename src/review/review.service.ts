import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
// import { ReviewEntity } from './entities1/review.entity';
import { Repository } from 'typeorm';
import { CreateReviewDto } from './dto/create-review.dto';
import { MovieService } from 'src/movie/movie.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { Review } from '@prisma/client';

@Injectable()
export class ReviewService {
    // constructor(
    //     @InjectRepository(ReviewEntity)
    //     private readonly reviewRepository: Repository<ReviewEntity>,
    //     private readonly movieService: MovieService
    // ) { }

    // async create(dto: CreateReviewDto): Promise<CreateReviewDto> {
    //     const movie = await this.movieService.findById(dto.movieId);
    //     const review = this.reviewRepository.create(dto);
    //     return await this.reviewRepository.save(review);
    // }

    // Prisma
    constructor(private readonly prismaService: PrismaService, private readonly movieService: MovieService) { }

    async create(dto: CreateReviewDto): Promise<Review> {
        const movie = await this.movieService.findById(dto.movieId);

        const review = await this.prismaService.review.create({
            data: {
                text: dto.text,
                rating: dto.rating,
                movie: {
                    connect: {
                        id: dto.movieId
                    }
                }
            }
        });
        return review;
    }
}
