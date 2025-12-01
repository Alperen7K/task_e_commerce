import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { UsersModule } from '../users/users.module';
import { CategoriesModule } from '../categories/categories.module';
import { ProductsModule } from '../products/products.module';

@Module({
  imports: [UsersModule, CategoriesModule, ProductsModule],
  providers: [SeedService],
})
export class SeedModule {}
