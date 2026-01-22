import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Laptop Dell XPS 15' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ example: 'Laptop de alto rendimiento con pantalla 4K', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'DELL-XPS-15-001', required: false })
  @IsOptional()
  @IsString()
  sku?: string;

  @ApiProperty({ example: 'Electrónica', required: false })
  @IsOptional()
  @IsString()
  category?: string;
}
