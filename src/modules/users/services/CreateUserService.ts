import User from "@modules/users/typeorm/entities/User";
import { UserRepository } from "@modules/users/typeorm/repositories/UserRepository";
import AppError from "@shared/errors/AppError";
import { hash } from "bcryptjs";

interface IRequest{
    name: string;
    email: string;
    password: string;
}

export default class CreateUserService {
    public async execute({ name, email, password }: IRequest):Promise<User>{
        const userRepository = new UserRepository();

        const emailexists = await userRepository.findByEmail(email);

        if(emailexists){
            throw new AppError('Email já cadastrado');
        }

        const hashedPassword = await hash(password, 8);

        const user = await userRepository.createdUser({
            name,
            email,
            password: hashedPassword
        });

        return user;
}}