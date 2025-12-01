import { IsMongoId, IsNotEmpty, IsNumber, Min } from 'class-validator';

export class CreateCartDto {
  @IsNotEmpty()
  @IsMongoId()
  productId: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  quantity: number;
}
