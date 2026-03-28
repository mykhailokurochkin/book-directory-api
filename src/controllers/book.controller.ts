import { Request, Response } from 'express';
import { db } from '../utils/db.server.js';
import { mapBookToResponse, mapBooksToResponse } from '../utils/mapper.js';

export const getAllBooks = async (req: Request, res: Response) => {
  const books = await db.book.findMany({
    orderBy: { createdAt: 'desc' },
  });
  res.json(mapBooksToResponse(books));
};

export const getBookById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const book = await db.book.findUnique({
    where: { id: Number(id) },
  });

  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }

  res.json(mapBookToResponse(book));
};

export const createBook = async (req: Request, res: Response) => {
  const {
    title,
    pageCount,
    publishedDate,
    thumbnailUrl,
    shortDescription,
    longDescription,
    status,
    authors,
  } = req.body;

  const newBook = await db.book.create({
    data: {
      title,
      pageCount,
      publishedDate,
      thumbnailUrl,
      shortDescription,
      longDescription,
      status,
      authors,
    },
  });

  res.status(201).json(mapBookToResponse(newBook));
};

export const updateBook = async (req: Request, res: Response) => {
  const { id } = req.params;
  const {
    title,
    pageCount,
    publishedDate,
    thumbnailUrl,
    shortDescription,
    longDescription,
    status,
    authors,
  } = req.body;

  const updatedBook = await db.book.update({
    where: { id: Number(id) },
    data: {
      title,
      pageCount,
      publishedDate,
      thumbnailUrl,
      shortDescription,
      longDescription,
      status,
      authors,
    },
  });

  res.json(mapBookToResponse(updatedBook));
};

export const deleteBook = async (req: Request, res: Response) => {
  const { id } = req.params;

  await db.book.delete({
    where: { id: Number(id) },
  });

  res.status(204).send();
};
