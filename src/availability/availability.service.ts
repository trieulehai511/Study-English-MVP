import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Availability } from './entities/availability.entity';
import { Repository } from 'typeorm';
import { CreateAvailabilityDto } from './dto/create-availability.dto';
import { User, UserRole } from '../user/entities/user.entity';

@Injectable()
export class AvailabilityService {
    constructor(
        @InjectRepository(Availability)
        private readonly availabilityRepository: Repository<Availability>,
    ) { }

    async create(teacher: User, createAvailabilityDto: CreateAvailabilityDto) {
        if (teacher.role !== UserRole.TEACHER) {
            throw new ForbiddenException('Chỉ giáo viên mới có thể thêm lịch làm việc.');
        }

        const newAvailability = this.availabilityRepository.create({
            teacher,
            startTime: new Date(createAvailabilityDto.startTime),
            endTime: new Date(createAvailabilityDto.endTime),
        });

        return this.availabilityRepository.save(newAvailability);
    }

    async findMyAvailabilities(teacher: User) {
        if (teacher.role !== UserRole.TEACHER) {
            throw new ForbiddenException('Chỉ giáo viên mới có thể xem lịch làm việc.');
        }

        return this.availabilityRepository.find({
            where: { teacher: { id: teacher.id } },
            order: { startTime: 'ASC' },
        });
    }

    async remove(teacher: User, id: number) {
        if (teacher.role !== UserRole.TEACHER) {
            throw new ForbiddenException('Chỉ giáo viên mới có thể xóa lịch làm việc.');
        }

        const result = await this.availabilityRepository.delete({ id, teacher: { id: teacher.id } });

        if (result.affected === 0) {
            throw new ForbiddenException('Không tìm thấy lịch làm việc hoặc bạn không có quyền xóa.');
        }

        return { message: 'Lịch làm việc đã được xóa thành công.' };
    }
}