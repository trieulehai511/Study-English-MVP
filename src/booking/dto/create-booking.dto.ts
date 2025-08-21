import { IsDateString, IsNotEmpty, IsNumber } from "class-validator";

export class CreateBookingDto{
    @IsNumber()
    @IsNotEmpty()
    teacherId: number;

    @IsDateString()
    @IsNotEmpty()
    startTime: string;
}