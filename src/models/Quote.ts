import { OrderStatus } from "./OrderStatus";

export class Quote {
  id: string;
  quoteRequestId: string;
  price: number;
  status: OrderStatus;

  constructor(id: string, quoteRequestId: string, price: number) {
    this.id = id;
    this.quoteRequestId = quoteRequestId;
    this.price = price;
    this.status = OrderStatus.COTIZACION_ENVIADA;
  }
}
