import { Router, type NextFunction, type Request, type Response } from 'express';
import { bookController } from '../controllers/index.js';


const myMiddleware = (req:Request , res: Response , next:NextFunction)=>{
    console.log("Local Middleware");
    next()
    
}


const bookRouter: Router = Router();

bookRouter.get("/", myMiddleware,bookController.all.bind(bookController))


export default bookRouter;

