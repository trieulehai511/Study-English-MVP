import {
    Controller,
    Post,
    Body,
    Req,
    Get,
    Patch,
    Param,
    ParseIntPipe,
    UseGuards,
} from '@nestjs/common';
import { BookingService } from './booking.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { BookingStatus } from './entities/booking.entity';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';

@Controller('bookings')
@UseGuards(JwtAuthGuard)
export class BookingController {
    constructor(private readonly bookingService: BookingService) { }

    @Post('/trial')
    createTrialBooking(@Req() req, @Body() createBookingDto: CreateBookingDto) {
        return this.bookingService.createTrialBooking(req.user, createBookingDto);
    }

    @Get('/my-schedule')
    getMyBookings(@Req() req) {
        return this.bookingService.getMyBookings(req.user);
    }

    @Patch(':id/confirm')
    confirmBooking(@Req() req, @Param('id', ParseIntPipe) id: number) {
        return this.bookingService.updateBookingStatus(
            req.user,
            id,
            BookingStatus.CONFIRMED,
        );
    }
}