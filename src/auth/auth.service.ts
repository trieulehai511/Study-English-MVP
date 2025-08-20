import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';
import * as bcrypt from 'bcrypt';
import { CreateUserDTO } from 'src/user/dto/createUser.dto';
import { LoginDto } from './dto/login.dto';
@Injectable()
export class AuthService {
    constructor(
        private userService: UserService,
        private jwtService: JwtService
    ) { }

    async register(createUserDto: CreateUserDTO) {
        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
        const userToCreate = {
            ...createUserDto,
            password: hashedPassword,
        };

        return this.userService.create(userToCreate);
    }
    async login(loginDto: LoginDto) {
        const user = await this.userService.findByEmail(loginDto.email);

        if (!user) {
            throw new UnauthorizedException('Email hoặc mật khẩu không đúng');
        }
        const isPasswordMatching = await bcrypt.compare(loginDto.password, user.password);

        if (!isPasswordMatching) {
            throw new UnauthorizedException('Email hoặc mật khẩu không đúng');
        }

        const payload = { sub: user.id, email: user.email, role: user.role };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }

}
