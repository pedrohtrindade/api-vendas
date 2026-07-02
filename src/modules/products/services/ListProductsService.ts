import { AppDataSource } from "@shared/typeorm/data-source";
import Product from "../typeorm/entities/Product";

export default class ListProductsService{
    public async execute(): Promise<Product[]>{
        const ProductRepository = AppDataSource.getRepository(Product);
        return await ProductRepository.find();
    }
}