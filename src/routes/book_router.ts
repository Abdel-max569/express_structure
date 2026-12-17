import {Router ,type Request,type Response} from 'express';

const bookRouter:Router = Router();

bookRouter.get("/",(req:Request,res:Response)=>{
    res.send("Home");
})


export default bookRouter ;