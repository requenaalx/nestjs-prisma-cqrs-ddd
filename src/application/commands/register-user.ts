import { User } from "../domain/user";
import { Command } from "./command";

export class RegisterUser implements Command {
    constructor(public readonly user: User) { }
}
