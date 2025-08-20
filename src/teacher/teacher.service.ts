import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User, UserRole } from 'src/user/entities/user.entity';
import { Repository } from 'typeorm';
import { QueryTeacherDto } from './dto/query-teacher.dto';

@Injectable()
export class TeacherService {
    constructor(
        @InjectRepository(User) private userRepositoty: Repository<User>,
    ) { }

    async findAll() {
        return this.userRepositoty.find({
            where: {
                role: UserRole.TEACHER,
            },
            relations: ['teacherProfile'],
        });

    }
    async findOne(id: number) {
        const teacher = await this.userRepositoty.findOne({
            where: {
                id: id,
                role: UserRole.TEACHER,
            },
            relations: ['teacherProfile'],
        });

        if (!teacher) {
            throw new NotFoundException(`Không tìm thấy giáo viên với ID ${id}`);
        }

        return teacher;
    }
}
