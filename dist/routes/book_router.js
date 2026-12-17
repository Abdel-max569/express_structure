import { Router } from 'express';
const bookRouter = Router();
bookRouter.get("/", (req, res) => {
    res.send("Home");
});
export default bookRouter;
