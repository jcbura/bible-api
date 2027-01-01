import { translationProjection, translations } from '@/common/drizzle';
import { DrizzleService } from '@/modules/drizzle/drizzle.service';
import { TranslationsResponseDto } from '@/modules/translations/dtos';
import { Injectable } from '@nestjs/common';
import { asc } from 'drizzle-orm';

@Injectable()
export class TranslationsService {
  constructor(private readonly drizzleService: DrizzleService) {}

  async findMany(): Promise<TranslationsResponseDto[]> {
    return this.drizzleService.db
      .select(translationProjection)
      .from(translations)
      .orderBy(asc(translations.name));
  }
}
