import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument, OrderStatus } from './schemas/order.schema';
import { CreateOrderDto } from './dto/create-order.dto';
import { CartsService } from '../carts/carts.service';
import { ProductsService } from '../products/products.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    private cartsService: CartsService,
    private productsService: ProductsService,
  ) {}

  async create(userId: string, createOrderDto: CreateOrderDto): Promise<Order> {
    const cart = await this.cartsService.getCart(userId);

    if (!cart.items || cart.items.length === 0) {
      throw new BadRequestException('Sepetiniz boş');
    }

    const orderItems: any[] = []; // Tip belirtildi

    for (const item of cart.items) {
      const product = await this.productsService.findOne(item.product['_id'].toString());
      
      if (!product) {
         throw new BadRequestException(`Ürün bulunamadı: ${item.product}`);
      }

      if (product.stock < item.quantity) {
        throw new BadRequestException(`Yetersiz stok: ${product.name}`);
      }

      await this.productsService.update(product['_id'].toString(), { 
        stock: product.stock - item.quantity 
      } as any);

      orderItems.push({
        product: product['_id'],
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        image: product.images ? product.images[0] : ''
      });
    }

    const order = new this.orderModel({
      user: userId,
      items: orderItems,
      totalAmount: cart.totalPrice,
      shippingAddress: createOrderDto.shippingAddress,
      status: OrderStatus.PENDING,
    });

    await order.save();
    await this.cartsService.clearCart(userId);

    return order;
  }

  async findAll(userId: string): Promise<Order[]> {
    return this.orderModel.find({ user: userId }).sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<Order | null> {
    return this.orderModel.findById(id).exec();
  }
}
