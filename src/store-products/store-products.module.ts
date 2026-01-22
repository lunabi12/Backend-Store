import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StoreProductsService } from './store-products.service';
import { StoreProductsController } from './store-products.controller';
import { StoreProduct } from '../entities/store-product.entity';
import { Product } from '../entities/product.entity';
import { Store } from '../entities/store.entity';

@Module({
  imports: [TypeOrmModule.forFeature([StoreProduct, Product, Store])],
  controllers: [StoreProductsController],
  providers: [StoreProductsService],
})
export class StoreProductsModule {}
