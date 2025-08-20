import { Exclude } from "class-transformer";
import { Column, Entity, PrimaryGeneratedColumn, OneToOne  } from "typeorm";
import { TeacherProfile } from "./teacher-profile.entity";

export enum UserRole {
    STUDENT = 'student',
    TEACHER = 'teacher',
}

@Entity()
export class User{
    @PrimaryGeneratedColumn()
    id: number;

    @Column({unique:true})
    email: string;

    @Column()
    @Exclude()
    password: string;

    @Column()
    name: string;

    @Column({
        type: 'enum',
        enum: UserRole,
        default: UserRole.STUDENT
    })
    role: UserRole;

    @Column({ default: true })
    isActive: boolean;

    @OneToOne(() => TeacherProfile, profile => profile.user)
    teacherProfile: TeacherProfile;

}