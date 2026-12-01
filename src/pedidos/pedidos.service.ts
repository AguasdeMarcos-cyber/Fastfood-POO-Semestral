import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePedidoDto } from './dto/create-pedido.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Pedidos } from './entities/pedido.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PedidosService {
  constructor(
    @InjectRepository(Pedidos)
    private readonly pedidoRepository: Repository<Pedidos>,
  ){}

  create(createPedidoDto: CreatePedidoDto) {
    const pedido = this.pedidoRepository.create({
      clienteId: createPedidoDto.clienteId,
      produtos: createPedidoDto.produtosIds.map((id) => ({ id })),
    });
    return this.pedidoRepository.save(pedido);
  }

  async findAll() {
    return this.pedidoRepository.find({
      relations: {
      clientes: true,
      produtos: true,
    },
  });
  }

  async findOne(id: number) {
    return this.pedidoRepository.findOne({
      where: { id },
      relations: {
        clientes: true,
        produtos: true,
      },
    });
  }


  async remove(id: number){
    const pedido = await this.pedidoRepository.findOneBy({id});

    if (!pedido){
      throw new NotFoundException(`Pedido #${id} não encontrado.`)
    }

    await this.pedidoRepository.remove(pedido);
    
    return `Pedido #${id} removido com sucesso!`;
  }
}