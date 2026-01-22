import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { Store } from './entities/store.entity';
import { Product } from './entities/product.entity';
import { StoreProduct } from './entities/store-product.entity';

@Injectable()
export class DatabaseSeeder implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Store)
    private storeRepository: Repository<Store>,
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    @InjectRepository(StoreProduct)
    private storeProductRepository: Repository<StoreProduct>,
  ) {}

  async onModuleInit() {
    await this.seedDatabase();
  }

  async seedDatabase() {
    // Verificar si ya existen datos
    const userCount = await this.userRepository.count();
    if (userCount > 0) {
      console.log('✅ La base de datos ya tiene datos, omitiendo seed...');
      return;
    }

    console.log('🌱 Iniciando seed de la base de datos...');

    // Crear usuarios
    const hashedPassword = await bcrypt.hash('password123', 10);
    const users = await this.userRepository.save([
      {
        email: 'admin@example.com',
        password: hashedPassword,
        isActive: true,
      },
      {
        email: 'user@example.com',
        password: hashedPassword,
        isActive: true,
      },
    ]);
    console.log('✅ Usuarios creados');

    // Crear tiendas
    const stores = await this.storeRepository.save([
      {
        name: 'Tienda Central',
        description: 'Tienda principal en el centro de la ciudad',
        address: 'Av. Principal 123, Centro',
        phone: '+1234567890',
        isActive: true,
      },
      {
        name: 'Tienda Norte',
        description: 'Sucursal en la zona norte',
        address: 'Calle Norte 456, Zona Norte',
        phone: '+1234567891',
        isActive: true,
      },
      {
        name: 'Tienda Sur',
        description: 'Sucursal en la zona sur',
        address: 'Av. Sur 789, Zona Sur',
        phone: '+1234567892',
        isActive: true,
      },
    ]);
    console.log('✅ Tiendas creadas');

    // Crear productos globales
    const products = await this.productRepository.save([
      {
        name: 'Laptop Dell XPS 15',
        description: 'Laptop de alto rendimiento con procesador Intel i7',
        sku: 'DELL-XPS-15-001',
        category: 'Electrónica',
      },
      {
        name: 'iPhone 15 Pro',
        description: 'Smartphone de última generación',
        sku: 'APPLE-IP15-PRO',
        category: 'Electrónica',
      },
      {
        name: 'Samsung Galaxy S24',
        description: 'Smartphone Android premium',
        sku: 'SAMSUNG-S24-001',
        category: 'Electrónica',
      },
      {
        name: 'MacBook Pro M3',
        description: 'Laptop profesional con chip M3',
        sku: 'APPLE-MBP-M3',
        category: 'Electrónica',
      },
      {
        name: 'Sony WH-1000XM5',
        description: 'Audífonos con cancelación de ruido',
        sku: 'SONY-WH1000XM5',
        category: 'Audio',
      },
      {
        name: 'iPad Air',
        description: 'Tablet ligera y potente',
        sku: 'APPLE-IPAD-AIR',
        category: 'Electrónica',
      },
      {
        name: 'Samsung Galaxy Tab S9',
        description: 'Tablet Android de alto rendimiento',
        sku: 'SAMSUNG-TAB-S9',
        category: 'Electrónica',
      },
      {
        name: 'AirPods Pro',
        description: 'Auriculares inalámbricos con cancelación de ruido',
        sku: 'APPLE-AIRPODS-PRO',
        category: 'Audio',
      },
      {
        name: 'PlayStation 5',
        description: 'Consola de videojuegos de última generación',
        sku: 'SONY-PS5-001',
        category: 'Gaming',
      },
      {
        name: 'Xbox Series X',
        description: 'Consola de videojuegos Microsoft',
        sku: 'MS-XBOX-SX',
        category: 'Gaming',
      },
      {
        name: 'Nintendo Switch OLED',
        description: 'Consola híbrida con pantalla OLED',
        sku: 'NINTENDO-SW-OLED',
        category: 'Gaming',
      },
      {
        name: 'Apple Watch Series 9',
        description: 'Smartwatch con monitoreo de salud',
        sku: 'APPLE-WATCH-S9',
        category: 'Wearables',
      },
      {
        name: 'Samsung Galaxy Watch 6',
        description: 'Smartwatch Android Wear',
        sku: 'SAMSUNG-WATCH-6',
        category: 'Wearables',
      },
      {
        name: 'Canon EOS R6',
        description: 'Cámara profesional sin espejo',
        sku: 'CANON-EOSR6',
        category: 'Fotografía',
      },
      {
        name: 'DJI Mini 3 Pro',
        description: 'Drone compacto con cámara 4K',
        sku: 'DJI-MINI3-PRO',
        category: 'Fotografía',
      },
      {
        name: 'LG OLED C3 55"',
        description: 'Smart TV OLED 4K',
        sku: 'LG-OLED-C3-55',
        category: 'TV',
      },
      {
        name: 'Samsung QLED Q80C',
        description: 'Smart TV QLED 4K 65 pulgadas',
        sku: 'SAMSUNG-Q80C-65',
        category: 'TV',
      },
      {
        name: 'Bose SoundLink Revolve+',
        description: 'Altavoz Bluetooth portátil',
        sku: 'BOSE-REVOLVE-PLUS',
        category: 'Audio',
      },
      {
        name: 'Logitech MX Master 3S',
        description: 'Mouse inalámbrico ergonómico',
        sku: 'LOGITECH-MX-M3S',
        category: 'Accesorios',
      },
      {
        name: 'Mechanical Keyboard RGB',
        description: 'Teclado mecánico con iluminación RGB',
        sku: 'GENERIC-KB-RGB',
        category: 'Accesorios',
      },
    ]);
    console.log('✅ Productos creados');

    // Asociar productos a tiendas con precios y stock
    const storeProductsData: Array<{
      storeId: number;
      productId: number;
      price: number;
      stock: number;
    }> = [];

    // Tienda Central - variedad de productos
    storeProductsData.push(
      { storeId: stores[0].id, productId: products[0].id, price: 1299.99, stock: 15 },
      { storeId: stores[0].id, productId: products[1].id, price: 999.99, stock: 25 },
      { storeId: stores[0].id, productId: products[2].id, price: 899.99, stock: 30 },
      { storeId: stores[0].id, productId: products[4].id, price: 349.99, stock: 50 },
      { storeId: stores[0].id, productId: products[5].id, price: 599.99, stock: 20 },
      { storeId: stores[0].id, productId: products[7].id, price: 249.99, stock: 40 },
      { storeId: stores[0].id, productId: products[8].id, price: 499.99, stock: 10 },
      { storeId: stores[0].id, productId: products[15].id, price: 1499.99, stock: 8 },
    );

    // Tienda Norte - enfoque en gaming y electrónica
    storeProductsData.push(
      { storeId: stores[1].id, productId: products[0].id, price: 1349.99, stock: 10 },
      { storeId: stores[1].id, productId: products[3].id, price: 1999.99, stock: 5 },
      { storeId: stores[1].id, productId: products[8].id, price: 499.99, stock: 15 },
      { storeId: stores[1].id, productId: products[9].id, price: 499.99, stock: 12 },
      { storeId: stores[1].id, productId: products[10].id, price: 349.99, stock: 20 },
      { storeId: stores[1].id, productId: products[18].id, price: 79.99, stock: 50 },
      { storeId: stores[1].id, productId: products[19].id, price: 129.99, stock: 35 },
    );

    // Tienda Sur - productos variados
    storeProductsData.push(
      { storeId: stores[2].id, productId: products[1].id, price: 1049.99, stock: 18 },
      { storeId: stores[2].id, productId: products[2].id, price: 849.99, stock: 22 },
      { storeId: stores[2].id, productId: products[4].id, price: 329.99, stock: 45 },
      { storeId: stores[2].id, productId: products[6].id, price: 479.99, stock: 15 },
      { storeId: stores[2].id, productId: products[11].id, price: 399.99, stock: 25 },
      { storeId: stores[2].id, productId: products[12].id, price: 299.99, stock: 30 },
      { storeId: stores[2].id, productId: products[16].id, price: 1799.99, stock: 6 },
      { storeId: stores[2].id, productId: products[17].id, price: 199.99, stock: 40 },
    );

    await this.storeProductRepository.save(storeProductsData);
    console.log('✅ Productos asociados a tiendas');

    console.log('🎉 Seed completado exitosamente!');
    console.log('📧 Usuario de prueba: admin@example.com / password123');
    console.log('📧 Usuario de prueba: user@example.com / password123');
  }
}
