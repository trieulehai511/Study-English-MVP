import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from "typeorm";
import { User } from './user.entity';

@Entity()
export class TeacherProfile {
    @PrimaryGeneratedColumn()
    id: number;

    @Column('text', { nullable: true })
    bio: string; 

    @Column('simple-array', { nullable: true })
    specialties: string[]; 

    @Column({ nullable: true })
    videoIntroUrl: string; 

    @OneToOne(() => User, user => user.teacherProfile, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'userId' }) 
    user: User;
}