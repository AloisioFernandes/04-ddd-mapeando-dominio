import { Entity } from "../../core/entities/entity.js";
import type { UniqueEntityID } from "../../core/entities/unique-entity-id.js";

interface ProductProps {
  name: string;
  price: number;
  size: number;
  color: string;
  minimumStock: number;
  currentStock: number;
}

export class Product extends Entity<ProductProps> {
  static create(props: ProductProps, id?: UniqueEntityID) {
    const product = new Product(props, id);

    return product;
  }
}
