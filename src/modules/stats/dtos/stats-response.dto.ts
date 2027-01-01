import { TestamentEnum, type Testament } from '@/common/drizzle';
import { withBaseArrayResponse, withBaseResponse } from '@/common/utils';
import { BooksLiteResponseDto } from '@/modules/books/dtos/books-response.dto';
import { ChaptersLiteResponseDto } from '@/modules/chapters/dtos/chapters-response.dto';
import { TranslationsResponseDto } from '@/modules/translations/dtos/translations-response.dto';
import { ApiProperty, OmitType } from '@nestjs/swagger';

class StatsCountsDto {
  @ApiProperty({ type: Number, example: 66 })
  bookCount: number;

  @ApiProperty({ type: Number })
  chapterCount: number;

  @ApiProperty({ type: Number })
  verseCount: number;

  @ApiProperty({ type: Number })
  wordCount: number;
}

export class StatsResponseDto extends StatsCountsDto {
  @ApiProperty({ type: () => TranslationsResponseDto })
  translation: TranslationsResponseDto;
}

export class TestamentStatsResponseDto extends StatsCountsDto {
  @ApiProperty({ enum: TestamentEnum, example: TestamentEnum.OLD })
  testament: Testament;
}

export class BookStatsResponseDto extends OmitType(StatsCountsDto, [
  'bookCount',
] as const) {
  @ApiProperty({ type: () => BooksLiteResponseDto })
  book: BooksLiteResponseDto;
}

export class ChapterStatsResponseDto extends OmitType(BookStatsResponseDto, [
  'chapterCount',
] as const) {
  @ApiProperty({ type: () => ChaptersLiteResponseDto })
  chapter: ChaptersLiteResponseDto;
}

export class BaseStatsResponseDto extends withBaseResponse(StatsResponseDto) {}

export class BaseArrayTestamentStatsResponseDto extends withBaseArrayResponse(
  TestamentStatsResponseDto,
) {}

export class BaseBookStatsResponseDto extends withBaseResponse(
  BookStatsResponseDto,
) {}
export class BaseArrayBookStatsResponseDto extends withBaseArrayResponse(
  BookStatsResponseDto,
) {}

export class BaseChapterStatsResponseDto extends withBaseResponse(
  ChapterStatsResponseDto,
) {}
export class BaseArrayChapterStatsResponseDto extends withBaseArrayResponse(
  ChapterStatsResponseDto,
) {}
