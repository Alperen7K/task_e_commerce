import { Injectable, OnApplicationBootstrap, Logger } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { CategoriesService } from '../categories/categories.service';
import { ProductsService } from '../products/products.service';
import { UserRole } from '../users/schemas/user.schema';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    private readonly usersService: UsersService,
    private readonly categoriesService: CategoriesService,
    private readonly productsService: ProductsService,
  ) {}

  async onApplicationBootstrap() {
    this.logger.log('Seeding işlemi başlatılıyor...');
    await this.seedUsers();
    await this.seedCategoriesAndProducts();
    this.logger.log('Seeding işlemi tamamlandı.');
  }

  private async seedUsers() {
    const adminEmail = 'admin@admin.com';
    const admin = await this.usersService.findByEmail(adminEmail);
    if (!admin) {
      this.logger.log('Admin kullanıcısı oluşturuluyor...');
      await this.usersService.create({
        email: adminEmail,
        password: '123456',
        role: UserRole.ADMIN,
      });
    }

    const customerEmail = 'customer@test.com';
    const customer = await this.usersService.findByEmail(customerEmail);
    if (!customer) {
      this.logger.log('Test müşterisi oluşturuluyor...');
      await this.usersService.create({
        email: customerEmail,
        password: '123456',
        role: UserRole.CUSTOMER,
      });
    }
  }

  private async seedCategoriesAndProducts() {
    const categoryCount = (await this.categoriesService.findAll()).length;
    if (categoryCount > 0) {
      this.logger.log('Kategoriler zaten mevcut, atlanıyor.');
      return;
    }

    this.logger.log('Kategoriler ve Ürünler oluşturuluyor...');

    const electronics = await this.categoriesService.create({
      name: 'Elektronik',
      slug: 'elektronik',
      image: 'electronics.jpg',
    });

    const clothing = await this.categoriesService.create({
      name: 'Giyim',
      slug: 'giyim',
      image: 'clothing.jpg',
    });
    
    const books = await this.categoriesService.create({
        name: 'Kitap',
        slug: 'kitap',
        image: 'books.jpg',
    });

    // Elektronik Ürünleri
    await this.productsService.create({
      name: 'iPhone 13',
      slug: 'iphone-13',
      description: 'Harika bir telefon',
      price: 20000,
      stock: 50,
      category: electronics['_id'].toString(),
      images: ['iphone13.jpg'],
      isRecommended: true,
    });

    await this.productsService.create({
      name: 'MacBook Pro',
      slug: 'macbook-pro',
      description: 'M1 Çipli Laptop',
      price: 40000,
      stock: 20,
      category: electronics['_id'].toString(),
      images: ['macbook.jpg'],
      isRecommended: true,
    });

    // Giyim Ürünleri
    await this.productsService.create({
      name: 'Kot Pantolon',
      slug: 'kot-pantolon',
      description: 'Mavi Kot',
      price: 500,
      stock: 100,
      category: clothing['_id'].toString(),
      images: ['jeans.jpg'],
    });
    
    await this.productsService.create({
        name: 'T-Shirt',
        slug: 't-shirt',
        description: 'Beyaz T-Shirt',
        price: 200,
        stock: 200,
        category: clothing['_id'].toString(),
        images: ['tshirt.jpg'],
    });

    // Kitap Ürünleri (Daha fazla ürün ekleyerek 10'a tamamlayalım)
     const bookTitles = ['1984', 'Sapiens', 'Dune', 'Nutuk', 'Simyacı', 'Kürk Mantolu Madonna'];
     for (const title of bookTitles) {
         await this.productsService.create({
             name: title,
             slug: title.toLowerCase().replace(/ /g, '-'),
             description: `${title} kitabı`,
             price: 100,
             stock: 50,
             category: books['_id'].toString(),
             images: ['book.jpg']
         });
     }
  }
}
