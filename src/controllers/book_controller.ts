import { type Request, type Response } from 'express';


class BookController {

    // all -> recupere la liste des livres
    all(req: Request, res: Response) {
        res.end("Hello from Controller");
    }
    // get -> recupere un livre 
    // create -> creer un nouveau livre 
    // update -> mettre a jour un livre 
    // delete -> supprime un livre
}


const bookController = new BookController()
export default bookController;