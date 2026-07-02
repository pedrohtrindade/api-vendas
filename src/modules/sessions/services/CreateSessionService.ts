import User from "@modules/users/typeorm/entities/User";
import { UserRepository } from "@modules/users/typeorm/repositories/UserRepository";
import AppError from "@shared/errors/AppError";
import { sign } from "jsonwebtoken";
import { compare } from "node_modules/bcryptjs/umd/types";

interface IRequest{
    email: string;
    password: string;
}

interface IResponse{
    user: User;
    token: string;  
}

export default class CreateSessionService{
    public async execute({ email, password }: IRequest): Promise<IResponse>{
        const userRepository = new UserRepository();

        const user = await userRepository.findByEmail(email);

        if(!user){
            throw new AppError('Email ou senha incorretos', 401);
        }

        const passwordConfirmed = await compare(password, user.password);

        if(!passwordConfirmed){
            throw new AppError('Email ou senha incorretos', 401);
        }

        const token = sign({}, "MEU_TOKEN", {
            subject: user.id,
            expiresIn: '1d'
        });
        return {user, token};
    }
}