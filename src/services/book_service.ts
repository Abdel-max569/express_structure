import type {Book} from "../models/index.js";
import {BookRepository } from "../repositories/index.js";

export class BookService {
    private book_repository: BookRepository;

    constructor() {
        this.book_repository = new BookRepository();
    }

    getAll():Promise<Book[] | void> {
        return this.book_repository.findAll();
    }
}








