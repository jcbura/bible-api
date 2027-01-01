import { bookLiteProjection } from '@/common/drizzle/projections/book.projection';
import { chapterLiteProjection } from '@/common/drizzle/projections/chapter.projection';
import { translationProjection } from '@/common/drizzle/projections/translation.projection';
import { verses } from '@/common/drizzle/schema';

export const verseProjection = {
  id: verses.id,
  verseNumber: verses.verseNumber,
  text: verses.text,
  translation: translationProjection,
  chapter: chapterLiteProjection,
  book: bookLiteProjection,
};
