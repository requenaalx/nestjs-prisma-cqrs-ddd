import { Inject, Injectable } from "@nestjs/common";
import { Repository, RepositoryToken } from "../ports/outbound/repository";
import { User } from "../domain/user";

@Injectable()
export class FindByName {
    constructor(@Inject(RepositoryToken) public readonly userDao: Repository) { }

    async execute(name: string): Promise<User[]> {
        return await this.userDao.filter(name);
    }
}
