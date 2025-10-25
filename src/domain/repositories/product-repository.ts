export interface SendNotificationParams {
  message: string;
  email: string;
}

export interface GetSalesHistoryMetricsParams {
  productId?: string;
  startDate: Date;
  endDate: Date;
}

export interface ProductRepository {
  sendNotification(params: SendNotificationParams): Promise<void>;
  getTotalSales(params: GetSalesHistoryMetricsParams): Promise<number>;
  getTotalRevenue(params: GetSalesHistoryMetricsParams): Promise<number>;
  getMostSoldProducts(params: GetSalesHistoryMetricsParams): Promise<string[]>;
}
