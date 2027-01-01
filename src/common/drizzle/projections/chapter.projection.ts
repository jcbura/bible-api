import { bookLiteProjection } from '@/common/drizzle/projections/book.projection';
import { chapters } from '@/common/drizzle/schema';

export const chapterLiteProjection = {
  id: chapters.id,
  chapterNumber: chapters.chapterNumber,
};

export const chapterProjection = {
  ...chapterLiteProjection,
  book: bookLiteProjection,
};
