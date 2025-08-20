import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user/entities/user.entity';
import { TeacherModule } from './teacher/teacher.module';
import { AuthModule } from './auth/auth.module';
import { TeacherProfile } from './user/entities/teacher-profile.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'study_mvp_db',
      entities: [User,TeacherProfile],
      synchronize: true,
    }),
    UserModule,
    TeacherModule,
    AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
