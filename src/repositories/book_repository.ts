import type { Book } from '../models/index.js';
import { readJsonFrom } from '../utils/json_file_utils.js';

export class BookRepository {
    async findAll(): Promise<Book[] | void> {

        return await readJsonFrom("/home/abdel/semestre5/NODEjs/backend/db.json");
    }

    findById() { }

    create() { }

    update() { }

    delete() { }
}

