import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDTO } from './dto/createUser.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
    constructor(@InjectRepository(User) private userRepo: Repository<User>) { }

    create(requestBody: CreateUserDTO) {
        const user = this.userRepo.create(requestBody);
        return this.userRepo.save(user);
    }

    findAll() {
        return this.userRepo.find();
    }

    findById(id: number) {
        return this.userRepo.findOneBy({ id });
    }

    findByEmail(email: string) {
        return this.userRepo.findOneBy({ email });
    }

    async update(id: number, updateUserDto: UpdateUserDto) {
        const user = await this.findById(id);

        if (!user) {
            throw new NotFoundException("Nguoi dung khong ton tai");
        }
        Object.assign(user, updateUserDto);

        return this.userRepo.save(user);
    }

    async delete(id: number) {
        let user = await this.findById(id);

        if (!user) {
            throw new NotFoundException("Nguoi dung khong ton tai");

        }
        return this.userRepo.remove(user);
    }
}
