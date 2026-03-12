import { BaseManager } from "./BaseManager";
import { QuoteRequest } from "../models/QuoteRequest";

class BuyerManager extends BaseManager<QuoteRequest> {
  get quoteRequestList() {
    return this.list();
  }
}

export const buyerManager = new BuyerManager();
