export interface ProductAttributes {
  id: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
  imageUrl: string;
  createdAt: Date;
  updatedAt: Date;
}

export class Product implements ProductAttributes {
  constructor(
    public id: number,
    public name: string,
    public description: string,
    public price: number,
    public quantity: number,
    public imageUrl: string,
    public createdAt: Date,
    public updatedAt: Date,
  ) {}

  static fromPersistence(product: ProductAttributes): Product {
    return new Product(
      product.id,
      product.name,
      product.description,
      product.price,
      product.quantity,
      product.imageUrl,
      product.createdAt,
      product.updatedAt,
    );
  }

  get subtotal(): number {
    return Number((this.price * this.quantity).toFixed(2));
  }
}
