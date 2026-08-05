import { Controller, Get } from "@nestjs/common";
import { ProductsService } from "./products.service";
import { ProductsResponseSchema } from "./product.schema";
import { ZodResponse } from "@shared/http/zod-response.decorator";

@Controller("api/products")
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ZodResponse(ProductsResponseSchema)
  async findAll() {
    return this.productsService.findAll();
  }
}
