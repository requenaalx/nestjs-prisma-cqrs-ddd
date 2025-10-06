import { Command } from "./command";

export class DeactivateUser implements Command {
    constructor(public readonly userId: number) { }
}
