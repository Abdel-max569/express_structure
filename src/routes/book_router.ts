import { Router, type Request, type Response } from 'express';
import { bookController } from '../controllers/index.js';

const bookRouter: Router = Router();

bookRouter.get("/", bookController.all.bind(bookController))


export default bookRouter;
