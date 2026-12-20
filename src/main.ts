import express from 'express';
import { bookRouter } from './routes/index.js';
import errorMiddleware from './middlewares/erreur_middleware.js';


const app = express();

const PORT = 3000;


app.use('/books', bookRouter);
app.use(errorMiddleware);


app.listen(PORT, () => {
    console.log(`Server start on this adrress http://127.0.0.1:${PORT}`);
})


///Rapeller a mr de nous documenter le projet 


