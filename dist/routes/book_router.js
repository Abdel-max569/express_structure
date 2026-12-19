import { Router } from 'express';
import { bookController } from '../controllers/index.js';
const myMiddleware = (req, res, next) => {
    console.log("Local Middleware");
    next();
};
const bookRouter = Router();
bookRouter.get("/", myMiddleware, myMiddleware, bookController.all.bind(bookController));
export default bookRouter;
