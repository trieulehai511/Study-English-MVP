import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking, BookingStatus } from './entities/booking.entity';
import { LessThanOrEqual, MoreThanOrEqual, Repository } from 'typeorm';
import { UserService } from 'src/user/user.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { User, UserRole } from 'src/user/entities/user.entity';
import { Availability } from 'src/availability/entities/availability.entity';

@Injectable()
export class BookingService {
    constructor(
        @InjectRepository(Booking)
        private bookingRepository: Repository<Booking>,
        @InjectRepository(Availability) 
        private readonly availabilityRepository: Repository<Availability>,
        private userService: UserService
    ) { }

    async createTrialBooking(student: User, createBookingDto: CreateBookingDto) {
        if (student.role !== UserRole.STUDENT) {
            throw new ForbiddenException('Chỉ có học viên mới đặt lịch')
        }

        const teacher = await this.userService.findById(createBookingDto.teacherId)
        if (!teacher || teacher.role !== UserRole.TEACHER) {
            throw new NotFoundException('Không tìm thấy giáo viên.');

        }
        const startTime = new Date(createBookingDto.startTime);
        const endTime = new Date(startTime.getTime() + 30 * 60000);

        const availableSlot = await this.availabilityRepository.findOne({
            where: {
                teacher: { id: teacher.id },
                startTime: LessThanOrEqual(startTime), 
                endTime: MoreThanOrEqual(endTime),     
            },
        });

        if (!availableSlot) {
            throw new BadRequestException('Giáo viên không rảnh vào thời gian này.');
        }
        const existingBooking = await this.bookingRepository.findOne({
            where: {
                teacher: { id: teacher.id },
                startTime: LessThanOrEqual(endTime),
                endTime: MoreThanOrEqual(startTime),
            }
        });
        if (existingBooking) {
            throw new ConflictException('Giáo viên đã có lịch vào thời gian này.');
        }

        const newBooking = this.bookingRepository.create({
            student,
            teacher,
            startTime,
            endTime,
            isTrial: true,
        });

        return this.bookingRepository.save(newBooking);
    }
    async getMyBookings(user: User) {
        const whereCondition =
            user.role === UserRole.STUDENT
                ? { student: { id: user.id } }
                : { teacher: { id: user.id } };

        return this.bookingRepository.find({
            where: whereCondition,
            order: { startTime: 'ASC' },
        });
    }

    async updateBookingStatus(
        teacher: User,
        bookingId: number,
        status: BookingStatus,
    ) {
        if (teacher.role !== UserRole.TEACHER) {
            throw new ForbiddenException('Chỉ giáo viên mới có thể cập nhật trạng thái.');
        }

        const booking = await this.bookingRepository.findOne({
            where: { id: bookingId, teacher: { id: teacher.id } },
        });

        if (!booking) {
            throw new NotFoundException(`Không tìm thấy lịch hẹn hoặc bạn không có quyền.`);
        }

        booking.status = status;
        return this.bookingRepository.save(booking);
    }

}
