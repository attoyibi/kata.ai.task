import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Injectable()
export class UserService {
    constructor(private prisma: PrismaService) { }

    async createUser(username: string) {
        return this.prisma.user.create({
            data: { username },
        });
    }

    async getAllUsers() {
        return this.prisma.user.findMany();
    }
}