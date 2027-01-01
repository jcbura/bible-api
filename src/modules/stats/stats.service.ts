import {
  bookLiteProjection,
  books,
  chapterLiteProjection,
  chapters,
  verses,
  type Testament,
  type Translation,
} from '@/common/drizzle';
import { DrizzleService } from '@/modules/drizzle/drizzle.service';
import {
  BookStatsResponseDto,
  ChapterStatsResponseDto,
  StatsResponseDto,
  TestamentStatsResponseDto,
} from '@/modules/stats/dtos';
import { Injectable, NotFoundException } from '@nestjs/common';
import { and, asc, count, countDistinct, eq, sql, type SQL } from 'drizzle-orm';
import type { PgSelect } from 'drizzle-orm/pg-core';

const verseCounts = {
  verseCount: count(),
  wordCount: sql`sum(regexp_count(${verses.text}, '[^[:space:]]+'))`.mapWith(
    Number,
  ),
};

const bookCounts = {
  chapterCount: countDistinct(chapters.id),
  ...verseCounts,
};

const totalCounts = { bookCount: countDistinct(books.id), ...bookCounts };

const chapterStatsProjection = {
  book: bookLiteProjection,
  chapter: chapterLiteProjection,
  ...verseCounts,
};

const bookStatsProjection = { book: bookLiteProjection, ...bookCounts };

@Injectable()
export class StatsService {
  constructor(private readonly drizzleService: DrizzleService) {}

  async find(
    translation: Translation,
    testament?: Testament,
  ): Promise<StatsResponseDto> {
    const [stats] = await this.selectStats(
      this.drizzleService.db.select(totalCounts).from(verses).$dynamic(),
      translation,
      testament ? eq(books.testament, testament) : undefined,
    ).groupBy(verses.translationId);

    if (!stats) {
      throw new NotFoundException(
        `stats not found for translation ${translation.name}`,
      );
    }

    return { translation, ...stats };
  }

  async findTestaments(
    translation: Translation,
  ): Promise<TestamentStatsResponseDto[]> {
    return this.selectStats(
      this.drizzleService.db
        .select({ testament: books.testament, ...totalCounts })
        .from(verses)
        .$dynamic(),
      translation,
    )
      .groupBy(books.testament)
      .orderBy(asc(books.testament));
  }

  async findBooks(
    translation: Translation,
    testament?: Testament,
  ): Promise<BookStatsResponseDto[]> {
    return this.selectBookStats(
      translation,
      testament ? eq(books.testament, testament) : undefined,
    ).orderBy(asc(books.bookOrder));
  }

  async findChapters(
    translation: Translation,
    testament?: Testament,
  ): Promise<ChapterStatsResponseDto[]> {
    return this.selectChapterStats(
      translation,
      testament ? eq(books.testament, testament) : undefined,
    ).orderBy(asc(books.bookOrder), asc(chapters.chapterNumber));
  }

  async findBook(
    bookId: number,
    translation: Translation,
  ): Promise<BookStatsResponseDto> {
    const [stats] = await this.selectBookStats(
      translation,
      eq(books.id, bookId),
    );

    if (!stats) {
      throw new NotFoundException(
        `stats not found for book ${bookId} in ${translation.name}`,
      );
    }

    return stats;
  }

  async findBookChapters(
    bookId: number,
    translation: Translation,
  ): Promise<ChapterStatsResponseDto[]> {
    return this.selectChapterStats(translation, eq(books.id, bookId)).orderBy(
      asc(chapters.chapterNumber),
    );
  }

  async findChapter(
    bookId: number,
    chapterNumber: number,
    translation: Translation,
  ): Promise<ChapterStatsResponseDto> {
    const [stats] = await this.selectChapterStats(
      translation,
      eq(books.id, bookId),
      eq(chapters.chapterNumber, chapterNumber),
    );

    if (!stats) {
      throw new NotFoundException(
        `stats not found for chapter ${chapterNumber} of book ${bookId} in ${translation.name}`,
      );
    }

    return stats;
  }

  private selectBookStats(
    translation: Translation,
    ...conditions: (SQL | undefined)[]
  ) {
    return this.selectStats(
      this.drizzleService.db
        .select(bookStatsProjection)
        .from(verses)
        .$dynamic(),
      translation,
      ...conditions,
    ).groupBy(books.id);
  }

  private selectChapterStats(
    translation: Translation,
    ...conditions: (SQL | undefined)[]
  ) {
    return this.selectStats(
      this.drizzleService.db
        .select(chapterStatsProjection)
        .from(verses)
        .$dynamic(),
      translation,
      ...conditions,
    ).groupBy(books.id, chapters.id);
  }

  private selectStats<T extends PgSelect>(
    query: T,
    translation: Translation,
    ...conditions: (SQL | undefined)[]
  ) {
    return query
      .innerJoin(chapters, eq(chapters.id, verses.chapterId))
      .innerJoin(books, eq(books.id, chapters.bookId))
      .where(and(eq(verses.translationId, translation.id), ...conditions));
  }
}
