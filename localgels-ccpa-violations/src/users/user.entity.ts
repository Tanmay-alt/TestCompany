import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    email: string;

    @Column()
    passwordPlaintext: string;

    @Column({ nullable: true })
    name: string;

    @Column({ default: false })
    isVerified: boolean;

    @Column({ default: false })
    isInactive: boolean;

    @Column({ nullable: true })
    age: number;

    @Column({ default: false })
    optedOut: boolean;

    @Column({ nullable: true })
    preciseGeolocation: string;

    @CreateDateColumn()
    createdAt: Date;
}
