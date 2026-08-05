import { User } from "@modules/user/user";
import { Product } from "@modules/products/product";

export class Order {
  items: Product[];
  customer: User;

  constructor(items: Product[], customer: User) {
    this.items = items;
    this.customer = customer;
  }

  get total(): number {
    return Number(
      this.items.reduce((total, item) => total + item.subtotal, 0).toFixed(2),
    );
  }
}
