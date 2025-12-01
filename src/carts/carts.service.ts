import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Cart, CartDocument } from './schemas/cart.schema';
import { CreateCartDto } from './dto/create-cart.dto';
import { ProductsService } from '../products/products.service';

@Injectable()
export class CartsService {
  constructor(
    @InjectModel(Cart.name) private cartModel: Model<CartDocument>,
    private productsService: ProductsService,
  ) {}

  async getCart(userId: string): Promise<CartDocument> {
    let cart = await this.cartModel.findOne({ user: userId }).populate('items.product');
    if (!cart) {
      cart = new this.cartModel({ user: userId, items: [], totalPrice: 0 });
      await cart.save();
    }
    return cart;
  }

  async addToCart(userId: string, createCartDto: CreateCartDto): Promise<Cart> {
    const { productId, quantity } = createCartDto;
    const product = await this.productsService.findOne(productId);

    if (!product) {
      throw new NotFoundException('Ürün bulunamadı');
    }

    if (product.stock < quantity) {
      throw new BadRequestException(`Yetersiz stok. Mevcut stok: ${product.stock}`);
    }

    const cart = await this.getCart(userId);
    const itemIndex = cart.items.findIndex((item) => item.product['_id'].toString() === productId);

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ product: product as any, quantity });
    }

    await this.calculateTotalPrice(cart);
    return cart.save();
  }

  async removeFromCart(userId: string, productId: string): Promise<Cart> {
    const cart = await this.getCart(userId);
    cart.items = cart.items.filter((item) => item.product['_id'].toString() !== productId);
    await this.calculateTotalPrice(cart);
    return cart.save();
  }

  async clearCart(userId: string): Promise<void> {
    await this.cartModel.findOneAndUpdate({ user: userId }, { items: [], totalPrice: 0 });
  }

  private async calculateTotalPrice(cart: CartDocument) {
    let total = 0;
    for (const item of cart.items) {
      const product = item.product as any; 
      
      if (product.price) {
        total += product.price * item.quantity;
      } else {
          const p = await this.productsService.findOne(product.toString());
          if (p) total += p.price * item.quantity;
      }
    }
    cart.totalPrice = total;
  }
}
