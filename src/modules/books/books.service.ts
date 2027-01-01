import { bookProjection, books, type Testament } from '@/common/drizzle';
import { BooksResponseDto } from '@/modules/books/dtos';
import { DrizzleService } from '@/modules/drizzle/drizzle.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import { asc, eq } from 'drizzle-orm';

@Injectable()
export class BooksService {
  constructor(private readonly drizzleService: DrizzleService) {}

  async findMany(testament?: Testament): Promise<BooksResponseDto[]> {
    return this.selectBooks()
      .where(testament ? eq(books.testament, testament) : undefined)
      .orderBy(asc(books.bookOrder));
  }

  async find(bookId: number): Promise<BooksResponseDto> {
    const [book] = await this.selectBooks().where(eq(books.id, bookId));

    if (!book) {
      throw new NotFoundException(`book with id ${bookId} not found`);
    }

    return book;
  }

  private selectBooks() {
    return this.drizzleService.db.select(bookProjection).from(books);
  }
}
