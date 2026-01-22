import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  Query,
  UseGuards,
  ParseIntPipe,
  ParseBoolPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { StoreProductsService } from './store-products.service';
import { CreateStoreProductDto } from './dto/create-store-product.dto';
import { UpdateStoreProductDto } from './dto/update-store-product.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Store Products')
@Controller('stores/:storeId/products')
export class StoreProductsController {
  constructor(private readonly storeProductsService: StoreProductsService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener productos de una tienda con paginación y filtros' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiQuery({ name: 'q', required: false, description: 'Buscar por nombre de producto' })
  @ApiQuery({ name: 'inStock', required: false, description: 'Filtrar por stock disponible' })
  @ApiResponse({ status: 200, description: 'Lista de productos de la tienda' })
  findAll(
    @Param('storeId', ParseIntPipe) storeId: number,
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10',
    @Query('q') search?: string,
    @Query('inStock') inStock?: string,
  ) {
    const inStockBool = inStock === 'true' ? true : inStock === 'false' ? false : undefined;
    return this.storeProductsService.findAll(+page, +limit, storeId, search, inStockBool);
  }

  @Get(':storeProductId')
  @ApiOperation({ summary: 'Obtener un producto específico de una tienda' })
  @ApiResponse({ status: 200, description: 'Producto de tienda encontrado' })
  @ApiResponse({ status: 404, description: 'Producto no encontrado' })
  findOne(
    @Param('storeId', ParseIntPipe) storeId: number,
    @Param('storeProductId', ParseIntPipe) storeProductId: number,
  ) {
    return this.storeProductsService.findOne(storeId, storeProductId);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Asociar un producto a una tienda (Requiere autenticación)' })
  @ApiResponse({ status: 201, description: 'Producto asociado exitosamente' })
  @ApiResponse({ status: 400, description: 'Producto ya asociado a esta tienda' })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  create(
    @Param('storeId', ParseIntPipe) storeId: number,
    @Body() createStoreProductDto: CreateStoreProductDto,
  ) {
    return this.storeProductsService.create(storeId, createStoreProductDto);
  }

  @Put(':storeProductId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar precio y stock de un producto en una tienda (Requiere autenticación)' })
  @ApiResponse({ status: 200, description: 'Producto actualizado' })
  @ApiResponse({ status: 404, description: 'Producto no encontrado' })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  update(
    @Param('storeId', ParseIntPipe) storeId: number,
    @Param('storeProductId', ParseIntPipe) storeProductId: number,
    @Body() updateStoreProductDto: UpdateStoreProductDto,
  ) {
    return this.storeProductsService.update(storeId, storeProductId, updateStoreProductDto);
  }

  @Delete(':storeProductId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar la asociación de un producto en una tienda (Requiere autenticación)' })
  @ApiResponse({ status: 200, description: 'Producto eliminado de la tienda' })
  @ApiResponse({ status: 404, description: 'Producto no encontrado' })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  remove(
    @Param('storeId', ParseIntPipe) storeId: number,
    @Param('storeProductId', ParseIntPipe) storeProductId: number,
  ) {
    return this.storeProductsService.remove(storeId, storeProductId);
  }
}
