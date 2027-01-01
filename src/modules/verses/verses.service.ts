import {
  books,
  chapters,
  translations,
  verseProjection,
  verses,
  type Translation,
} from '@/common/drizzle';
import { DrizzleService } from '@/modules/drizzle/drizzle.service';
import { VersesResponseDto } from '@/modules/verses/dtos';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { and, asc, eq, gte, lte, SQL } from 'drizzle-orm';

@Injectable()
export class VersesService {
  constructor(private readonly drizzleService: DrizzleService) {}

  async findMany(
    bookId: number,
    chapterNumber: number,
    translation: Translation,
    start?: number,
    end?: number,
  ): Promise<VersesResponseDto[]> {
    if (start !== undefined && end !== undefined && start > end) {
      throw new BadRequestException('start must be less than or equal to end');
    }

    const conditions: SQL[] = [];
    if (start !== undefined) conditions.push(gte(verses.verseNumber, start));
    if (end !== undefined) conditions.push(lte(verses.verseNumber, end));

    return this.selectVerses()
      .where(
        and(
          eq(chapters.chapterNumber, chapterNumber),
          eq(books.id, bookId),
          eq(verses.translationId, translation.id),
          ...conditions,
        ),
      )
      .orderBy(asc(verses.verseNumber));
  }

  async find(
    bookId: number,
    chapterNumber: number,
    verseNumber: number,
    translation: Translation,
  ): Promise<VersesResponseDto> {
    const [verse] = await this.selectVerses().where(
      and(
        eq(chapters.chapterNumber, chapterNumber),
        eq(books.id, bookId),
        eq(verses.translationId, translation.id),
        eq(verses.verseNumber, verseNumber),
      ),
    );

    if (!verse) {
      throw new NotFoundException(
        `verse ${verseNumber} in chapter ${chapterNumber} not found for book ${bookId}`,
      );
    }

    return verse;
  }

  private selectVerses() {
    return this.drizzleService.db
      .select(verseProjection)
      .from(verses)
      .innerJoin(chapters, eq(chapters.id, verses.chapterId))
      .innerJoin(books, eq(books.id, chapters.bookId))
      .innerJoin(translations, eq(translations.id, verses.translationId));
  }
}
