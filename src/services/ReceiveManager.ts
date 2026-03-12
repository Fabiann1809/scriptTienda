import { BaseManager } from "./BaseManager";
import { Delivery } from "../models/Delivery";

class ReceiveManager extends BaseManager<Delivery> {
  get deliveryList() {
    return this.list();
  }
}

export const receiveManager = new ReceiveManager();
