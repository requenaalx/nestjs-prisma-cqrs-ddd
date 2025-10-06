import { User } from "../../domain/user";

export interface Repository {
    push(user: User): Promise<void>;
    pull(id: number): Promise<User | null>;
    filter(name: string): Promise<User[]>;
}

export const RepositoryToken = 'Repository';
