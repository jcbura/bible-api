import {
  TestamentEnum,
  type Testament,
  type Translation,
} from '@/common/drizzle';
import { ParseTranslationPipe } from '@/common/pipes';
import {
  BaseArrayBookStatsResponseDto,
  BaseArrayChapterStatsResponseDto,
  BaseArrayTestamentStatsResponseDto,
  BaseBookStatsResponseDto,
  BaseChapterStatsResponseDto,
  BaseStatsResponseDto,
  BookStatsResponseDto,
  ChapterStatsResponseDto,
  StatsResponseDto,
  TestamentStatsResponseDto,
} from '@/modules/stats/dtos';
import { StatsService } from '@/modules/stats/stats.service';
import {
  Controller,
  Get,
  Param,
  ParseEnumPipe,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('stats')
@Controller('stats')
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @ApiOperation({ summary: 'Get stats' })
  @ApiOkResponse({ type: BaseStatsResponseDto })
  @ApiQuery({ name: 'translation', type: String, required: true })
  @ApiQuery({ name: 'testament', enum: TestamentEnum, required: false })
  @Get()
  async find(
    @Query('translation', ParseTranslationPipe) translation: Translation,
    @Query('testament', new ParseEnumPipe(TestamentEnum, { optional: true }))
    testament?: Testament,
  ): Promise<StatsResponseDto> {
    return this.statsService.find(translation, testament);
  }

  @ApiOperation({ summary: 'Get testament stats' })
  @ApiOkResponse({ type: BaseArrayTestamentStatsResponseDto })
  @ApiQuery({ name: 'translation', type: String, required: true })
  @Get('testaments')
  async findTestaments(
    @Query('translation', ParseTranslationPipe) translation: Translation,
  ): Promise<TestamentStatsResponseDto[]> {
    return this.statsService.findTestaments(translation);
  }

  @ApiOperation({ summary: 'Get stats for books' })
  @ApiOkResponse({ type: BaseArrayBookStatsResponseDto })
  @ApiQuery({ name: 'translation', type: String, required: true })
  @ApiQuery({ name: 'testament', enum: TestamentEnum, required: false })
  @Get('books')
  async findBooks(
    @Query('translation', ParseTranslationPipe) translation: Translation,
    @Query('testament', new ParseEnumPipe(TestamentEnum, { optional: true }))
    testament?: Testament,
  ): Promise<BookStatsResponseDto[]> {
    return this.statsService.findBooks(translation, testament);
  }

  @ApiOperation({ summary: 'Get stats for chapters' })
  @ApiOkResponse({ type: BaseArrayChapterStatsResponseDto })
  @ApiQuery({ name: 'translation', type: String, required: true })
  @ApiQuery({ name: 'testament', enum: TestamentEnum, required: false })
  @Get('chapters')
  async findChapters(
    @Query('translation', ParseTranslationPipe) translation: Translation,
    @Query('testament', new ParseEnumPipe(TestamentEnum, { optional: true }))
    testament?: Testament,
  ): Promise<ChapterStatsResponseDto[]> {
    return this.statsService.findChapters(translation, testament);
  }

  @ApiOperation({ summary: 'Get book stats' })
  @ApiOkResponse({ type: BaseBookStatsResponseDto })
  @ApiQuery({ name: 'translation', type: String, required: true })
  @Get('books/:bookId')
  async findBook(
    @Param('bookId', ParseIntPipe) bookId: number,
    @Query('translation', ParseTranslationPipe) translation: Translation,
  ): Promise<BookStatsResponseDto> {
    return this.statsService.findBook(bookId, translation);
  }

  @ApiOperation({ summary: 'Get chapter stats for a book' })
  @ApiOkResponse({ type: BaseArrayChapterStatsResponseDto })
  @ApiQuery({ name: 'translation', type: String, required: true })
  @Get('books/:bookId/chapters')
  async findBookChapters(
    @Param('bookId', ParseIntPipe) bookId: number,
    @Query('translation', ParseTranslationPipe) translation: Translation,
  ): Promise<ChapterStatsResponseDto[]> {
    return this.statsService.findBookChapters(bookId, translation);
  }

  @ApiOperation({ summary: 'Get chapter stats' })
  @ApiOkResponse({ type: BaseChapterStatsResponseDto })
  @ApiQuery({ name: 'translation', type: String, required: true })
  @Get('books/:bookId/chapters/:chapterNumber')
  async findChapter(
    @Param('bookId', ParseIntPipe) bookId: number,
    @Param('chapterNumber', ParseIntPipe) chapterNumber: number,
    @Query('translation', ParseTranslationPipe) translation: Translation,
  ): Promise<ChapterStatsResponseDto> {
    return this.statsService.findChapter(bookId, chapterNumber, translation);
  }
}
