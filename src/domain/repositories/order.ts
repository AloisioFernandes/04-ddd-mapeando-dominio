import type { Order } from "../entities/order.js";

export interface CreateOrderParams {
  productId: string;
  quantity: number;
}

export interface OrderRepository {
  createOrder(params: CreateOrderParams): Promise<Order>;
}
