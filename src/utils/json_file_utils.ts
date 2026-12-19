import fs from 'node:fs/promises'
import type {Book} from '../models/index.js';


export async function writeJsonInto(jsonFilePath: string, data: JSON): Promise<void> {

    await fs.writeFile(jsonFilePath, JSON.stringify(data), { flag: "w" })

}




export async function readJsonFrom(jsonFilePath: string): Promise<Book[] | void> {
    try {
        const data = await fs.readFile(jsonFilePath, 'utf-8');
        const dataToJson = JSON.parse(data);
        return dataToJson as Book[];
    } catch (error) {
        console.log(error);

    }
}