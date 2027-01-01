import {
  translationProjection,
  translations,
  type Translation,
} from '@/common/drizzle';
import { DrizzleService } from '@/modules/drizzle/drizzle.service';
import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { eq } from 'drizzle-orm';

@Injectable()
export class ParseTranslationPipe implements PipeTransform<
  unknown,
  Promise<Translation>
> {
  constructor(private readonly drizzleService: DrizzleService) {}

  async transform(value: unknown): Promise<Translation> {
    if (typeof value !== 'string' || !value.trim()) {
      throw new BadRequestException(
        'translation is required and must be a single string',
      );
    }

    const name = value.trim().toUpperCase();
    const [translation] = await this.drizzleService.db
      .select(translationProjection)
      .from(translations)
      .where(eq(translations.name, name));

    if (!translation) {
      throw new BadRequestException('unsupported translation');
    }

    return translation;
  }
}
