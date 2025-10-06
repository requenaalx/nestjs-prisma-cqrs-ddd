import { Inject, Injectable } from "@nestjs/common";
import { RegisterUser } from "../commands/register-user";
import { Repository, RepositoryToken } from "../ports/outbound/repository";
import { Handler } from "./handler";
import { UserProvider, UserProviderToken } from "../ports/outbound/user-provider";

@Injectable()
export class RegisterUserHandler implements Handler<RegisterUser> {
    constructor(
        @Inject(RepositoryToken) private readonly repository: Repository,
        @Inject(UserProviderToken) private readonly userProvider: UserProvider,
    ) { }

    async handle(command: RegisterUser): Promise<void> {
        await this.userProvider.register(command.user);
        await this.repository.push(command.user);
    }
}
