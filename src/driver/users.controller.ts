import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { RegisterUser } from '../application/commands/register-user';
import { DeactivateUser } from '../application/commands/deactivate-user';
import { CommandHandlers } from '../application/handlers';
import { Queries } from '../application/queries';

@Controller('users')
export class UsersController {
    constructor(
        private readonly commandHandlers: CommandHandlers,
        private readonly queries: Queries,
    ) { }

    @Post()
    @HttpCode(204)
    async register(@Body() command: RegisterUser) {
        await this.commandHandlers.registerHandler.handle(command)
    }

    @Delete(':id')
    @HttpCode(204)
    async deactivate(@Param('id', ParseIntPipe) id: number) {
        await this.commandHandlers.deactivateHandler
            .handle(new DeactivateUser(id))
    }

    @Get(':id')
    async findById(@Param('id', ParseIntPipe) id: number) {
        return await this.queries.findById.execute(id);
    }

    @Get(':name')
    async filter(@Query('name') name: string) {
        return await this.queries.findByName.execute(name);
    }

    @Get()
    async getAll() {
        return await this.queries.findAll.execute();
    }
}
