import { OrderStatus } from "./OrderStatus";

export class Approval {
  id: string;
  quoteRequestId: string;
  approved: boolean;
  status: OrderStatus;

  constructor(id: string, quoteRequestId: string, approved: boolean) {
    this.id = id;
    this.quoteRequestId = quoteRequestId;
    this.approved = approved;
    this.status = approved ? OrderStatus.APROBADO : OrderStatus.RECHAZADO;
  }
}
