import { books } from '@/common/drizzle/schema';

export const bookLiteProjection = {
  id: books.id,
  name: books.name,
  testament: books.testament,
};

export const bookProjection = {
  ...bookLiteProjection,
  bookOrder: books.bookOrder,
};
