import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { AxiosResponse } from 'axios';
import { catchError, firstValueFrom, map, throwError } from 'rxjs';
import { UserProvider } from '@/application/ports/outbound/user-provider';
import { User } from '@/application/domain/user';

@Injectable()
export class HttpUserProvider implements UserProvider {
    private readonly logger = new Logger(HttpUserProvider.name);
    private readonly baseUrl: string;

    constructor(
        private readonly httpService: HttpService,
        private readonly configService: ConfigService,
    ) {
        this.baseUrl = this.configService.get<string>('API_BASE_URL')
            ?? 'https://jsonplaceholder.typicode.com';
    }

    getAll(): Promise<User[]> {
        return new Promise((resolve) => {
            const result = this.httpService.get<User[]>(`${this.baseUrl}/users`).pipe(
                map((response: AxiosResponse<User[]>) => response.data),
                catchError((error) => {
                    this.logger.error(`Failed to fetch users: ${error.message}`, error.stack);
                    return throwError(() => new Error('Failed to fetch users'));
                })
            )

            resolve(firstValueFrom(result));
        })
    }

    register(user: User): Promise<void> {
        return new Promise((resolve) => {
            this.httpService.post(`${this.baseUrl}/users`, user).pipe(
                map((response: AxiosResponse) => response.data),
                catchError((error) => {
                    this.logger.error(`Failed to register user: ${error.message}`, error.stack);
                    return throwError(() => new Error('Failed to register user'));
                })
            )

            return resolve()
        })
    }
}
