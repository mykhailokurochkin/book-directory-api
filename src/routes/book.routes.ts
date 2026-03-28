import { Router } from 'express';
import * as BookController from '../controllers/book.controller.js';
import { validate } from '../middlewares/validate.request.js';
import { bookSchema } from '../schemas/book.schema.js';

const router = Router();

router.get('/', BookController.getAllBooks);
router.get('/:id', BookController.getBookById);
router.post('/', validate(bookSchema), BookController.createBook);
router.put('/:id', validate(bookSchema), BookController.updateBook);
router.delete('/:id', BookController.deleteBook);

export default router;
