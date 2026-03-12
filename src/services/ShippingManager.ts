import { BaseManager } from "./BaseManager";
import { Requisition } from "../models/Requisition";

class ShippingManager extends BaseManager<Requisition> {
  get requisitionList() {
    return this.list();
  }
}

export const shippingManager = new ShippingManager();
