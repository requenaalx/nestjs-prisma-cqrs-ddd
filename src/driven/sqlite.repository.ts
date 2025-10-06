import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { Repository } from '../application/ports/outbound/repository';
import { User } from '../application/domain/user';

@Injectable()
export class SqliteRepository extends PrismaClient implements OnModuleInit, Repository {
    async onModuleInit() {
        await this.$connect();
    }

    push(user: User): Promise<void> {
        return new Promise(async (resolve, reject) => {
            await this.user.upsert({
                where: { apiId: user.id },
                update: {
                    name: user.name,
                    username: user.username,
                    email: user.email,
                    isActive: user.isActive,
                    phone: user.phone,
                    website: user.website,
                    company: user.company?.name,
                    address: user.address?.street,
                },
                create: {
                    apiId: user.id,
                    name: user.name,
                    username: user.username,
                    email: user.email,
                    phone: user.phone,
                    website: user.website,
                    company: user.company?.name,
                    address: user.address?.street,
                }
            }).then(() => resolve()).catch(err => reject(err));
        })
    }

    pull(id: number): Promise<User | null> {
        return new Promise(async (resolve, reject) => {
            await this.user.findUnique({
                where: { apiId: id }
            }).then((user) => {
                return user ? resolve(new User(
                    user.apiId,
                    user.name,
                    user.username,
                    user.email,
                    user.isActive,
                    user.phone,
                    user.website,
                    user.address ? {
                        street: user.address,
                        suite: '',
                        city: '',
                        zipcode: ''
                    } : null,
                    user.company ? {
                        name: user.company,
                        catchPhrase: '',
                        bs: ''
                    } : null
                )) : resolve(null);
            }).catch(err => reject(err));
        })
    }

    filter(name: string): Promise<User[]> {
        return new Promise(async (resolve, reject) => {
            await this.user.findMany({
                where: {
                    name: {
                        contains: name
                    }
                }
            }).then((users) => {
                if (!users) return resolve([]);

                return resolve(users.map(user => new User(
                    user.apiId,
                    user.name,
                    user.username,
                    user.email,
                    user.isActive,
                    user.phone,
                    user.website,
                    user.address ? {
                        street: user.address,
                        suite: '',
                        city: '',
                        zipcode: ''
                    } : null,
                    user.company ? {
                        name: user.company,
                        catchPhrase: '',
                        bs: ''
                    } : null
                )));
            }).catch(err => reject(err));
        })
    }
}
