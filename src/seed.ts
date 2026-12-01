import { NestFactory } from "@nestjs/core";
import { DataSource } from 'typeorm';
import { AppModule } from './app.module';
import { Clientes } from "./clientes/entities/cliente.entity";
import { Produtos } from "./produtos/entities/produto.entity";
import { Pedidos } from "./pedidos/entities/pedido.entity";

async function bootstrap(){
    const app = await NestFactory.createApplicationContext(AppModule);
    const dataSource = app.get(DataSource);

    const clienteRepo = dataSource.getRepository(Clientes);
    const produtoRepo = dataSource.getRepository(Produtos);
    const pedidoRepo = dataSource.getRepository(Pedidos);

    const totalClientes = await clienteRepo.count();
    if(totalClientes > 0){
        console.log('O banco ja possui dados.');
        await app.close();
        return;
    }
    const clientes = await clienteRepo.save([
        { nome:  'Ronald Mc Donalds'},
        { nome:  'Rei do Burgão'}
    ]);

    const produtos = await produtoRepo.save([
        {nome: 'Whopper e batatas', preco: 36.50},
        {nome: 'Mac lanche feliz', preco: 58.50},
        {nome: 'X-Tudo', preco: 26.00},
    ])

    await pedidoRepo.save({
        clienteId: clientes[0].id,
        produtos: [produtos[0], produtos[1]],
    })
    console.log('Seed executado.');
    await app.close();
}
bootstrap();
