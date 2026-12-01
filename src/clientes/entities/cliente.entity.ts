import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('clientes')
export class Clientes {
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    nome:string
}
