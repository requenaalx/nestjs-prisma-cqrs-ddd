import { Inject, Injectable } from "@nestjs/common";
import { Repository, RepositoryToken } from "../ports/outbound/repository";
import { User } from "../domain/user";

@Injectable()
export class FindById {
    constructor(@Inject(RepositoryToken) public readonly userDao: Repository) { }

    async execute(id: number): Promise<User | null> {
        return await this.userDao.pull(id);
    }
}
