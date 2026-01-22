import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { StoreProduct } from '../entities/store-product.entity';
import { Product } from '../entities/product.entity';
import { Store } from '../entities/store.entity';
import { CreateStoreProductDto } from './dto/create-store-product.dto';
import { UpdateStoreProductDto } from './dto/update-store-product.dto';

@Injectable()
export class StoreProductsService {
  constructor(
    @InjectRepository(StoreProduct)
    private storeProductRepository: Repository<StoreProduct>,
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    @InjectRepository(Store)
    private storeRepository: Repository<Store>,
  ) {}

  async create(storeId: number, createStoreProductDto: CreateStoreProductDto): Promise<StoreProduct> {
    // Verificar que la tienda existe
    const store = await this.storeRepository.findOne({ where: { id: storeId } });
    if (!store) {
      throw new NotFoundException(`Tienda con ID ${storeId} no encontrada`);
    }

    // Verificar que el producto existe
    const product = await this.productRepository.findOne({
      where: { id: createStoreProductDto.productId },
    });
    if (!product) {
      throw new NotFoundException(`Producto con ID ${createStoreProductDto.productId} no encontrado`);
    }

    // Verificar si ya existe esta relación
    const existing = await this.storeProductRepository.findOne({
      where: { storeId, productId: createStoreProductDto.productId },
    });
    if (existing) {
      throw new BadRequestException('Este producto ya está asociado a esta tienda');
    }

    const storeProduct = this.storeProductRepository.create({
      storeId,
      ...createStoreProductDto,
    });

    return await this.storeProductRepository.save(storeProduct);
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
    storeId: number,
    search?: string,
    inStock?: boolean,
  ) {
    // Verificar que la tienda existe
    const store = await this.storeRepository.findOne({ where: { id: storeId } });
    if (!store) {
      throw new NotFoundException(`Tienda con ID ${storeId} no encontrada`);
    }

    const skip = (page - 1) * limit;
    
    const queryBuilder = this.storeProductRepository
      .createQueryBuilder('sp')
      .leftJoinAndSelect('sp.product', 'product')
      .where('sp.storeId = :storeId', { storeId });

    if (search) {
      queryBuilder.andWhere('product.name LIKE :search', { search: `%${search}%` });
    }

    if (inStock !== undefined) {
      if (inStock) {
        queryBuilder.andWhere('sp.stock > 0');
      } else {
        queryBuilder.andWhere('sp.stock = 0');
      }
    }

    const [storeProducts, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('sp.createdAt', 'DESC')
      .getManyAndCount();

    return {
      data: storeProducts,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(storeId: number, storeProductId: number): Promise<StoreProduct> {
    const storeProduct = await this.storeProductRepository.findOne({
      where: { id: storeProductId, storeId },
      relations: ['product'],
    });

    if (!storeProduct) {
      throw new NotFoundException(`Producto de tienda con ID ${storeProductId} no encontrado`);
    }

    return storeProduct;
  }

  async update(
    storeId: number,
    storeProductId: number,
    updateStoreProductDto: UpdateStoreProductDto,
  ): Promise<StoreProduct> {
    const storeProduct = await this.findOne(storeId, storeProductId);
    Object.assign(storeProduct, updateStoreProductDto);
    return await this.storeProductRepository.save(storeProduct);
  }

  async remove(storeId: number, storeProductId: number): Promise<void> {
    const storeProduct = await this.findOne(storeId, storeProductId);
    await this.storeProductRepository.remove(storeProduct);
  }
}
