import type { ProductRepository } from "../repositories/product-repository.js";

interface GetSalesHistoryMetricsUseCaseRequest {
  productId: string;
  startDate: Date;
  endDate: Date;
}

interface GetSalesHistoryMetricsUseCaseResponse {
  totalSales: number;
  totalRevenue: number;
  mostSoldProducts: string[];
}

export class GetSalesHistoryMetricsUseCase {
  constructor(private productRepository: ProductRepository) {}

  async execute({
    productId,
    startDate,
    endDate,
  }: GetSalesHistoryMetricsUseCaseRequest): Promise<GetSalesHistoryMetricsUseCaseResponse> {
    // Lógica para obter as métricas do histórico de vendas
    const totalSales = await this.productRepository.getTotalSales({
      productId,
      startDate,
      endDate,
    });

    const totalRevenue = await this.productRepository.getTotalRevenue({
      productId,
      startDate,
      endDate,
    });

    const mostSoldProducts = await this.productRepository.getMostSoldProducts({
      startDate,
      endDate,
    });

    return {
      totalSales,
      totalRevenue,
      mostSoldProducts,
    };
  }
}
