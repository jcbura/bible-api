import { books, chapterProjection, chapters } from '@/common/drizzle';
import { ChaptersResponseDto } from '@/modules/chapters/dtos';
import { DrizzleService } from '@/modules/drizzle/drizzle.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import { and, asc, eq } from 'drizzle-orm';

@Injectable()
export class ChaptersService {
  constructor(private readonly drizzleService: DrizzleService) {}

  async findMany(bookId: number): Promise<ChaptersResponseDto[]> {
    return this.selectChapters()
      .where(eq(chapters.bookId, bookId))
      .orderBy(asc(chapters.chapterNumber));
  }

  async find(
    bookId: number,
    chapterNumber: number,
  ): Promise<ChaptersResponseDto> {
    const [chapter] = await this.selectChapters().where(
      and(
        eq(chapters.bookId, bookId),
        eq(chapters.chapterNumber, chapterNumber),
      ),
    );

    if (!chapter) {
      throw new NotFoundException(
        `chapter ${chapterNumber} not found for book ${bookId}`,
      );
    }

    return chapter;
  }

  private selectChapters() {
    return this.drizzleService.db
      .select(chapterProjection)
      .from(chapters)
      .innerJoin(books, eq(books.id, chapters.bookId));
  }
}
