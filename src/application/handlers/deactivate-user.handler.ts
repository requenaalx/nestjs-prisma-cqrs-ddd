import { Inject, Injectable } from "@nestjs/common";
import { Repository, RepositoryToken } from "../ports/outbound/repository";
import { Handler } from "./handler";
import { DeactivateUser } from "../commands/deactivate-user";

@Injectable()
export class DeactivateUserHandler implements Handler<DeactivateUser> {
    constructor(@Inject(RepositoryToken) private readonly repository: Repository) { }

    async handle(command: DeactivateUser): Promise<void> {
        const user = await this.repository.pull(command.userId);

        if (!user) {
            throw new Error(`User with id ${command.userId} not found`);
        }

        user.deactivate();

        await this.repository.push(user);        
    }
}
