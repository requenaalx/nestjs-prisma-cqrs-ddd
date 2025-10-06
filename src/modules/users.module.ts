import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import * as https from 'https';
import { UsersController } from '../driver/users.controller';
import { SqliteRepository } from '../driven/sqlite.repository';
import { RepositoryToken } from '../application/ports/outbound/repository';
import { Queries } from '../application/queries';
import { UserProviderToken } from '../application/ports/outbound/user-provider';
import { HttpUserProvider } from '../driven/http.user-provider';
import { FindAll } from '../application/queries/find-all';
import { FindById } from '../application/queries/find-by-id';
import { FindByName } from '../application/queries/find-by-name';
import { CommandHandlers } from '../application/handlers';
import { DeactivateUserHandler } from '../application/handlers/deactivate-user.handler';
import { RegisterUserHandler } from '../application/handlers/register-user.handler';

@Module({
    imports: [
        HttpModule.register({
            httpsAgent: new https.Agent({ rejectUnauthorized: false }),
        }),
    ],
    controllers: [UsersController],
    providers: [
        CommandHandlers,
        RegisterUserHandler,
        DeactivateUserHandler,
        FindById,
        FindByName,
        FindAll,
        Queries,
        {
            provide: RepositoryToken,
            useClass: SqliteRepository
        },
        {
            provide: UserProviderToken,
            useClass: HttpUserProvider
        }
    ]
})

export class UsersModule { }
