import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../../user/entities/user.entity';

@Entity({ name: 'availabilities' })
export class Availability {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User)
    teacher: User;

    @Column()
    startTime: Date;

    @Column()
    endTime: Date;
}