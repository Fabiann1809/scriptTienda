import { OrderStatus } from "./OrderStatus";

export class Requisition {
  id: string;
  description: string;
  createdAt: Date;
  status: OrderStatus;

  constructor(id: string, description: string) {
    this.id = id;
    this.description = description;
    this.createdAt = new Date();
    this.status = OrderStatus.REQUISICION;
  }
}
