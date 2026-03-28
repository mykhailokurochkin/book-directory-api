import { Book } from '@prisma/client';

export interface BookResponse {
  _id: number;
  title: string;
  pageCount: number | null;
  publishedDate: {
    date: string;
  } | null;
  thumbnailUrl: string | null;
  shortDescription: string | null;
  longDescription: string | null;
  status: string;
  authors: string[];
  createdAt: Date;
  updatedAt: Date;
}

export const mapBookToResponse = (book: Book): BookResponse => {
  return {
    _id: book.id,
    title: book.title,
    pageCount: book.pageCount,
    publishedDate: book.publishedDate
      ? { date: book.publishedDate.toISOString() }
      : null,
    thumbnailUrl: book.thumbnailUrl,
    shortDescription: book.shortDescription,
    longDescription: book.longDescription,
    status: book.status,
    authors: book.authors,
    createdAt: book.createdAt,
    updatedAt: book.updatedAt,
  };
};

export const mapBooksToResponse = (books: Book[]): BookResponse[] => {
  return books.map(mapBookToResponse);
};
