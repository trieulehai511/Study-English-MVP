import { IsNumberString, IsOptional, IsString } from "class-validator";

export class QueryTeacherDto{
    @IsOptional()
    @IsString()
    specialty? : string;
    
    @IsOptional()
    @IsNumberString()
    page?: string = '1';

    @IsOptional()
    @IsNumberString()
    limit?: string = '10';
}