import { IsNotEmpty, IsNumber, IsPositive, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateStoreProductDto {
  @ApiProperty({ example: 1, description: 'ID del producto global' })
  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  productId: number;

  @ApiProperty({ example: 999.99, description: 'Precio del producto en esta tienda' })
  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  price: number;

  @ApiProperty({ example: 50, description: 'Stock disponible' })
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  stock: number;
}
