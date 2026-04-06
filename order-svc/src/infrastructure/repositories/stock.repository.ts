import { Injectable } from "@nestjs/common";
import { StockRepository } from "../../application/repositories/stock.repository";

@Injectable()
export class InMemoryStockRepository implements StockRepository {
  private readonly stockBySku = new Map<string, number>();

  async ensureAvailability(items: { skuId: string; quantity: number }[]): Promise<void> {
    for (const item of items) {
      if (item.quantity <= 0) {
        throw new Error("quantity must be greater than zero");
      }
      const currentStock = this.stockBySku.get(item.skuId) ?? 100;
      if (currentStock < item.quantity) {
        throw new Error(`insufficient stock for sku ${item.skuId}`);
      }
    }
  }

  async consume(items: { skuId: string; quantity: number }[]): Promise<void> {
    await this.ensureAvailability(items);
    for (const item of items) {
      const currentStock = this.stockBySku.get(item.skuId) ?? 100;
      this.stockBySku.set(item.skuId, currentStock - item.quantity);
    }
  }

  async setStock(skuId: string, quantity: number): Promise<void> {
    this.stockBySku.set(skuId, quantity);
  }
}
