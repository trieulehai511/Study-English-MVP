import {
    Controller,
    Post,
    Body,
    UseGuards,
    Req,
    Get,
    Delete,
    Param,
    ParseIntPipe,
} from '@nestjs/common';
import { AvailabilityService } from './availability.service';
import { CreateAvailabilityDto } from './dto/create-availability.dto';

@Controller('availability')
export class AvailabilityController {
    constructor(private readonly availabilityService: AvailabilityService) { }

    @Post()
    create(@Req() req, @Body() createAvailabilityDto: CreateAvailabilityDto) {
        return this.availabilityService.create(req.user, createAvailabilityDto);
    }

    @Get('/my-schedule')
    findMyAvailabilities(@Req() req) {
        return this.availabilityService.findMyAvailabilities(req.user);
    }

    @Delete(':id')
    remove(@Req() req, @Param('id', ParseIntPipe) id: number) {
        return this.availabilityService.remove(req.user, id);
    }
}