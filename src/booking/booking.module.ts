import { Module } from '@nestjs/common';
import { BookingService } from './booking.service';
import { BookingController } from './booking.controller';
import { UserModule } from 'src/user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity';
import { Availability } from 'src/availability/entities/availability.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Booking,Availability]),
    UserModule,
  ],
  providers: [BookingService],
  controllers: [BookingController]
})
export class BookingModule { }
