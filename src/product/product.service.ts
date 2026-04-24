import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
  private products = [
    { id: 1, name: 'mobile', price: 2000 },
    { id: 2, name: 'laptop', price: 4000 },
    { id: 3, name: 'tablet', price: 7000 },
  ];
  getAllProducts() {
    return this.products;
  }
  getProdcutById(id: number) {
    return this.products.find((product) => product.id == id);
  }
}
