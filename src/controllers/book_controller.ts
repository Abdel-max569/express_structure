import { type Request, type Response } from 'express';
import { BookService } from '../services/index.js';
class BookController {

    private book_service: BookService;

    constructor() {
        this.book_service = new BookService();
    }
    // all -> recupere la liste des livres
    all(req: Request, res: Response) {
        throw new Error('BROKEN');
        
        this.book_service.getAll()
            .then((books) => {
                res.send(books);
            })
            .catch(() => {
                res.send({ message: "Erreur" });
            });
    }
    
    // get -> recupere un livre 
    // create -> creer un nouveau livre 
    // update -> mettre a jour un livre 
    // delete -> supprime un livre
}


const bookController = new BookController()
export default bookController;

