import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PedidosModule } from './pedidos/pedidos.module';
import { ProdutosModule } from './produtos/produtos.module';
import { ClientesModule } from './clientes/clientes.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Produtos } from './produtos/entities/produto.entity';
import { Clientes } from './clientes/entities/cliente.entity';
import { Pedidos } from './pedidos/entities/pedido.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Produtos, Clientes , Pedidos]),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'abc',
      database: 'Fastfood',
      autoLoadEntities: true,
      synchronize: true,
    }),
    PedidosModule,
    ProdutosModule,
    ClientesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
