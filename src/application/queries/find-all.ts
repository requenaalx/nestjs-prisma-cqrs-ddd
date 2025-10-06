import { Inject, Injectable } from "@nestjs/common";
import { User } from "../domain/user";
import { UserProvider, UserProviderToken } from "../ports/outbound/user-provider";

@Injectable()
export class FindAll {
    constructor(@Inject(UserProviderToken) public readonly userProvider: UserProvider) { }

    async execute(): Promise<User[]> {
        return await this.userProvider.getAll();
    }
}
