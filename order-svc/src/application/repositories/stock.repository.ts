export const STOCK_REPOSITORY = "STOCK_REPOSITORY";

export interface StockRepository {
  ensureAvailability(items: { skuId: string; quantity: number }[]): Promise<void>;
  consume(items: { skuId: string; quantity: number }[]): Promise<void>;
  setStock(skuId: string, quantity: number): Promise<void>;
}
