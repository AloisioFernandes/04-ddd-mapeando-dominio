import type { ProductRepository } from "../repositories/product-repository.js";

export class SendNotificationUseCase {
  constructor(private productRepository: ProductRepository) {}

  async execute(params: { message: string; email: string }): Promise<void> {
    await this.productRepository.sendNotification({
      message: params.message,
      email: params.email,
    });
  }
}
