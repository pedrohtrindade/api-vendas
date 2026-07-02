import { AppDataSource } from "@shared/typeorm/data-source";
import Product from "../typeorm/entities/Product";
import AppError from "@shared/errors/AppError";

interface IRequest{
    name:string;
    price:number;
    quantity: number;
}

export default class CreateProductService{
    public async execute({name, price, quantity}: IRequest):Promise<Product>{
        const ProductRepository = AppDataSource.getRepository(Product);

        const productExists = await ProductRepository.findOne({
            where : {name}
        });
        if(productExists){
            throw new AppError("There is already one product with this name");
        }

        const product = ProductRepository.create({name, price, quantity});
        await ProductRepository.save(product);
        return product;
        
    }
}