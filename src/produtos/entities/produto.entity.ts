import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('produtos')
export class Produtos {
    @PrimaryGeneratedColumn()
    id:number

    @Column()
    nome:string;

    @Column({ type: 'decimal' , precision: 4, scale: 2})
    preco: number;
}
