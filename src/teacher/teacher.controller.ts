import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { TeacherService } from './teacher.service';

@Controller('teacher')
export class TeacherController {
    constructor(private teacherService: TeacherService){}

    @Get()
    findAll(){
        return this.teacherService.findAll();
    }

    @Get('/:id')
    findOneBy(@Param('id', ParseIntPipe) id: number){
        return this.teacherService.findOne(id);
    }
}
