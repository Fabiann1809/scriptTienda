import { BaseManager } from "./BaseManager";
import { Quote } from "../models/Quote";

class SellerManager extends BaseManager<Quote> {
  get quoteList() {
    return this.list();
  }
}

export const sellerManager = new SellerManager();
