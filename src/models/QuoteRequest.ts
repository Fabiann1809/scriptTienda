import { OrderStatus } from "./OrderStatus";

export class QuoteRequest {
  id: string;
  requisitionId: string;
  needsReview: boolean;
  status: OrderStatus;

  constructor(id: string, requisitionId: string, needsReview: boolean) {
    this.id = id;
    this.requisitionId = requisitionId;
    this.needsReview = needsReview;
    this.status = needsReview ? OrderStatus.PENDIENTE_REVISION : OrderStatus.REQUISICION;
  }
}
