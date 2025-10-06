import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { ApiService } from './api.service';
import { SqliteRepository } from '../src/driven/sqlite.repository';
import { UserDto } from '../src/driver/dto/user.dto';

@Injectable()
export class UsersService {
    private readonly logger = new Logger(UsersService.name);

    constructor(
        private readonly apiService: ApiService,
        private readonly prisma: SqliteRepository,
    ) { }

    async registerUser(user: UserDto): Promise<any> {
        await this.prisma.user.create({
            data: {
                apiId: user.id,
                name: user.name,
                username: user.username,
                email: user.email,
                phone: user.phone,
                website: user.website,
                company: user.company?.name,
                address: user.address ?
                    `${user.address.street}, ${user.address.city}` : null,
            }
        });

    }

    async getAllUsers(): Promise<any[]> {
        try {
            // Fetch from API
            const apiUsers = await firstValueFrom(
                this.apiService.get<UserDto[]>('/users')
            );

            // Save to database
            for (const user of apiUsers) {
                await this.prisma.user.upsert({
                    where: { apiId: user.id },
                    update: {
                        name: user.name,
                        username: user.username,
                        email: user.email,
                        phone: user.phone || null,
                        website: user.website || null,
                        company: user.company?.name || null,
                        address: user.address ?
                            `${user.address.street}, ${user.address.city}` : null,
                    },
                    create: {
                        apiId: user.id,
                        name: user.name,
                        username: user.username,
                        email: user.email,
                        phone: user.phone || null,
                        website: user.website || null,
                        company: user.company?.name || null,
                        address: user.address ?
                            `${user.address.street}, ${user.address.city}` : null,
                    },
                });
            }

            return this.prisma.user.findMany({
                include: {
                    _count: {
                        select: { posts: true },
                    },
                },
                orderBy: {
                    apiId: 'asc',
                },
            });
        } catch (error) {
            // this.logger.error('Failed to fetch users', error.stack);
            throw error;
        }
    }

    async getUserById(id: number): Promise<any> {
        try {
            // Try to get from database first
            let user = await this.prisma.user.findFirst({
                where: { apiId: id },
                include: {
                    posts: {
                        select: {
                            apiId: true,
                            title: true,
                            body: true,
                        },
                    },
                    _count: {
                        select: { posts: true },
                    },
                },
            });

            // If not found in database, fetch from API
            if (!user) {
                const apiUser = await firstValueFrom(
                    this.apiService.get<UserDto>(`/users/${id}`)
                );

                user = await this.prisma.user.create({
                    data: {
                        apiId: apiUser.id,
                        name: apiUser.name,
                        username: apiUser.username,
                        email: apiUser.email,
                        phone: apiUser.phone || null,
                        website: apiUser.website || null,
                        company: apiUser.company?.name || null,
                        address: apiUser.address ?
                            `${apiUser.address.street}, ${apiUser.address.city}` : null,
                    },
                    include: {
                        posts: {
                            select: {
                                apiId: true,
                                title: true,
                                body: true,
                            },
                        },
                        _count: {
                            select: { posts: true },
                        },
                    },
                });
            }

            return user;
        } catch (error) {
            // this.logger.error(`Failed to fetch user with id ${id}`, error.stack);
            throw new NotFoundException(`User with id ${id} not found`);
        }
    }
}
