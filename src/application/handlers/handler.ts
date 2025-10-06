export interface Handler<Command> {
    handle(command: Command): Promise<void>;
}
