import { Entity } from "../../core/entities/entity.js";
import type { UniqueEntityID } from "../../core/entities/unique-entity-id.js";

interface OrderProps {
  productId: string;
  quantity: number;
}

export class Order extends Entity<OrderProps> {
  static create(props: OrderProps, id?: UniqueEntityID) {
    const order = new Order(props, id);

    return order;
  }
}
