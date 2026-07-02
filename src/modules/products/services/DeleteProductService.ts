import { AppDataSource } from "@shared/typeorm/data-source";
import Product from "../typeorm/entities/Product";
import AppError from "@shared/errors/AppError";

interface IRequest{
    id:string;
}

export default class DeletePrductService{
    public async execute({id}: IRequest): Promise<void>{
        const ProductRepository = AppDataSource.getRepository(Product);

        const product = await ProductRepository.findOneBy({id});
        if(!product){
            throw new AppError("Product not found.");
        }

        await ProductRepository.remove(product);
    }
}