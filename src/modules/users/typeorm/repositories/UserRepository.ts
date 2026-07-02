import { Repository } from "typeorm";
import User from "../entities/User";
import { AppDataSource } from "@shared/typeorm/data-source";

export class UserRepository {
    private ormRepository: Repository<User>;

    constructor() {
        this.ormRepository = AppDataSource.getRepository(User);
    }

    public async findAll(): Promise<User[]> {
        return this.ormRepository.find();
    }

    public async findByName(name: string): Promise<User | null> {
        return this.ormRepository.findOneBy({ name });
    }

    public async findByEmail(email: string): Promise<User | null> {
        return this.ormRepository.findOneBy({ email });
    }

    public async findById(id: string): Promise<User | null> {
        return this.ormRepository.findOneBy({ id });
    }

    public async createdUser(userData: Partial<User>): Promise<User> {
        const user = this.ormRepository.create(userData);
        await this.ormRepository.save(user);
        return user;
    }
}