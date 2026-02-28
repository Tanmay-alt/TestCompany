import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class DeIdentifiedData {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    originalId: string;

    @Column()
    purchaseHistory: string;
}
