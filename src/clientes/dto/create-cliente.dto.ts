import { IsString, IsNotEmpty } from 'class-validator';

export class CreateClienteDto{
    @IsString()
    @IsNotEmpty({ message: 'Nome é obrigatório'})
    nome?: string;
}
