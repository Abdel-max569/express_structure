import { Router } from 'express';
import bookController from '../controllers/book_controller.js';
const bookRouter = Router();
bookRouter.get("/", bookController.all.bind(bookController));
export default bookRouter;
