import {
  BaseArrayTranslationsResponseDto,
  TranslationsResponseDto,
} from '@/modules/translations/dtos';
import { TranslationsService } from '@/modules/translations/translations.service';
import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('translations')
@Controller('translations')
export class TranslationsController {
  constructor(private readonly translationsService: TranslationsService) {}

  @ApiOperation({ summary: 'Get translations' })
  @ApiOkResponse({ type: BaseArrayTranslationsResponseDto })
  @Get()
  async findMany(): Promise<TranslationsResponseDto[]> {
    return this.translationsService.findMany();
  }
}
