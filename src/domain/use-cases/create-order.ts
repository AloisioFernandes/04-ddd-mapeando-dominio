import type { OrderRepository } from "../repositories/order.js";

interface CreateOrderUseCaseRequest {
  ordersToCreate: {
    productId: string;
    quantity: number;
  }[];
}

export class CreateOrderUseCase {
  constructor(private orderRepository: OrderRepository) {}

  async execute({ ordersToCreate }: CreateOrderUseCaseRequest): Promise<void> {
    for (const order of ordersToCreate) {
      await this.orderRepository.createOrder({
        productId: order.productId,
        quantity: order.quantity,
      });
    }
  }
}
