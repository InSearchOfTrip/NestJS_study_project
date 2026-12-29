import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly jwtService: JwtService,
    ) { }

    async register(dto: RegisterDto) {
        const existingUser = await this.prisma.user.findUnique({
            where: {
                email: dto.email
            }
        })

        if (existingUser) {
            throw new ConflictException('User with this email already exists');
        }

        const hashedPassword = await bcrypt.hash(dto.password, 10);

        const user = await this.prisma.user.create({
            data: {
                email: dto.email,
                passwordHash: hashedPassword
            },
            select: {
                id: true,
                email: true
            }
        });

        const payload = { sub: user.id, email: user.email };
        const token = this.jwtService.sign(payload);

        return {
            user,
            token
        };
    }

    async validateUser(email: string, password: string): Promise<any> {
        const user = await this.prisma.user.findUnique({
            where: { email }
        });

        if (user && await bcrypt.compare(password, user.passwordHash)) {
            return { id: user.id, email: user.email, role: user.role };
        }

        return null;
    }

    async login(dto: LoginDto) {
        const user = await this.validateUser(dto.email, dto.password);

        if (!user) {
            throw new UnauthorizedException("Invalid email or password");
        }

        const payload = { sub: user.id, email: user.email };
        const token = this.jwtService.sign(payload);

        return {
            user: {
                id: user.id,
                email: user.email,
                role: user.role
            },
            token
        };
    }
}