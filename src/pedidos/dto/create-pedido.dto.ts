import { ArrayNotEmpty, IsArray, IsInt } from 'class-validator';

export class CreatePedidoDto {
  @IsInt()
  clienteId: number;

  @IsArray()
  @ArrayNotEmpty()
  @IsInt({ each: true })
  produtosIds: number[];
}