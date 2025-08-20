import { Module } from '@nestjs/common';
import { TeacherService } from './teacher.service';
import { TeacherController } from './teacher.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/user/entities/user.entity';
import { TeacherProfile } from 'src/user/entities/teacher-profile.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, TeacherProfile])],
  providers: [TeacherService],
  controllers: [TeacherController]
})
export class TeacherModule {}
