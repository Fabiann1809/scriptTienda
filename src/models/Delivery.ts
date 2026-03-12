import { OrderStatus } from "./OrderStatus";

export class Delivery {
  id: string;
  quoteId: string;
  status: OrderStatus;

  constructor(id: string, quoteId: string) {
    this.id = id;
    this.quoteId = quoteId;
    this.status = OrderStatus.EN_ENTREGA;
  }
}
