import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  ManyToMany,
  JoinColumn,
  JoinTable,
} from 'typeorm';
import { Clientes } from '../../clientes/entities/cliente.entity';
import { Produtos } from '../../produtos/entities/produto.entity';

@Entity('pedidos')
export class Pedidos {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'cliente_id' })
  clienteId: number;

  @ManyToOne(() => Clientes, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'cliente_id' })
  clientes: Clientes;

  @ManyToMany(() => Produtos)
  @JoinTable()
  produtos: Produtos[];

  @CreateDateColumn()
  createdAt: Date;
}