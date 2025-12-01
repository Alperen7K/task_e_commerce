import { Controller, Get, Post, Body, Delete, Param, UseGuards, Request } from '@nestjs/common';
import { CartsService } from './carts.service';
import { CreateCartDto } from './dto/create-cart.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('cart')
@UseGuards(JwtAuthGuard)
export class CartsController {
  constructor(private readonly cartsService: CartsService) {}

  @Get()
  getCart(@Request() req) {
    return this.cartsService.getCart(req.user.userId);
  }

  @Post()
  addToCart(@Request() req, @Body() createCartDto: CreateCartDto) {
    return this.cartsService.addToCart(req.user.userId, createCartDto);
  }

  @Delete(':productId')
  removeFromCart(@Request() req, @Param('productId') productId: string) {
    return this.cartsService.removeFromCart(req.user.userId, productId);
  }
}
