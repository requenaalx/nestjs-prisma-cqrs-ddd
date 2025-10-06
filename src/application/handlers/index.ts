import { Injectable } from "@nestjs/common";
import { DeactivateUserHandler } from "./deactivate-user.handler";
import { RegisterUserHandler } from "./register-user.handler";

@Injectable()
export class CommandHandlers {
    constructor(
        public readonly registerHandler: RegisterUserHandler,
        public readonly deactivateHandler: DeactivateUserHandler
    ) { }
}
