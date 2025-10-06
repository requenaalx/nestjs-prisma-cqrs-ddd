import { User } from "../../domain/user";

export interface UserProvider {
    getAll(): Promise<User[]>;
    register(user: User): Promise<void>;
}

export const UserProviderToken = 'UserProvider';
