import { IsOptional, IsNumber, IsPositive, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateStoreProductDto {
  @ApiProperty({ example: 899.99, description: 'Nuevo precio', required: false })
  @IsOptional()
  @IsNumber()
  @IsPositive()
  price?: number;

  @ApiProperty({ example: 25, description: 'Nuevo stock', required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  stock?: number;
}
