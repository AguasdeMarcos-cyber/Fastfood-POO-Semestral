import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProdutoDto } from './dto/create-produto.dto';
import { UpdateProdutoDto } from './dto/update-produto.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Produtos } from './entities/produto.entity';

@Injectable()
export class ProdutosService {
  constructor(
    @InjectRepository(Produtos)
    private readonly produtoRepository: Repository<Produtos>,
  ){}

  create(createProdutoDto: CreateProdutoDto) {
    const produtos = this.produtoRepository.create(createProdutoDto)
    return this.produtoRepository.save(produtos);
  }

  findAll() {
    return this.produtoRepository.find();
  }

  async findOne(id: number) {
    const produtos = await this.produtoRepository.findOneBy({ id });
    if (!produtos){
      throw new NotFoundException(`Produto #${id} não encontrado.`)
    }
    return produtos;
  }

  async update(id: number,updateProdutoDto: UpdateProdutoDto) {
    const produtos = await this.produtoRepository.preload({
      id,
      ...
      updateProdutoDto,
    });
    if(!produtos){
      throw new NotFoundException(`Produto #${id} não encontrado.`)
    }
    return this.produtoRepository.save(produtos) ;
  }

  async remove(id: number) {
    const produtos = await this.findOne(id);

    if (!produtos){
      throw new NotFoundException(`Produto #${id} não encontrado.`)
    }

    await this.produtoRepository.remove(produtos);
    return `Produto #${id} removido com sucesso!`;
  }
}
