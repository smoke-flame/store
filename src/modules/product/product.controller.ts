import { Body, Controller, Get, Post } from '@nestjs/common';
import { ProductService } from './product.service';
import { ZodValidationPipe } from '@common/pipes/zod-validation.pipe';
import { CheckoutSchema, CheckoutDto } from './product.schema';

@Controller('api/products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  getProducts() {
    return this.productService.getProducts();
  }

  @Post('buy')
  buy(@Body(new ZodValidationPipe(CheckoutSchema)) checkout: CheckoutDto) {
    return this.productService.buyProducts(checkout);
  }
}
