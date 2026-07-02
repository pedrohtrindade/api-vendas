import { Router } from "express";
import UsersController from "../controllers/UsersController";
import { celebrate, Joi,  Segments } from "celebrate";


const usersRouter = Router();
const controller = new UsersController();

usersRouter.get('/', async (req, res, next) => {
    await controller.index(req, res, next);
});

usersRouter.post('/', celebrate({
    [Segments.BODY]:{
        name: Joi.string().required(),
        email: Joi.string().email().required(),
        password: Joi.string().required()
    }
})
, async (req, res, next) => {
    try{
        await controller.create(req, res, next);
    }catch(err){
        next(err);
    }       
});

export default usersRouter;

