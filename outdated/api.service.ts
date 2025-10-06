import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { AxiosResponse } from 'axios';
import { Observable, catchError, map, throwError } from 'rxjs';

@Injectable()
export class ApiService {
    private readonly logger = new Logger(ApiService.name);
    private readonly baseUrl: string;

    constructor(
        private readonly httpService: HttpService,
        private readonly configService: ConfigService,
    ) {
        this.baseUrl = this.configService.get<string>('API_BASE_URL') ?? 'https://jsonplaceholder.typicode.com';
    }

    get<T>(endpoint: string): Observable<T> {
        const url = `${this.baseUrl}${endpoint}`;
        this.logger.log(`Making GET request to: ${url}`);

        return this.httpService.get<T>(url).pipe(
            map((response: AxiosResponse<T>) => response.data),
            catchError((error) => {
                this.logger.error(`API request failed: ${error.message}`, error.stack);
                return throwError(() => new Error(`Failed to fetch data from ${endpoint}`));
            }),
        );
    }
}
