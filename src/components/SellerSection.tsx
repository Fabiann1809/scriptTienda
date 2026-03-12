import { useState } from 'react';
import { sellerManager } from '../services/SellerManager';
import { buyerManager } from '../services/BuyerManager';
import { receiveManager } from '../services/ReceiveManager';
import { useManager } from '../services/useManager';
import { Quote } from '../models/Quote';
import { Delivery } from '../models/Delivery';
import { OrderStatus } from '../models/OrderStatus';

export function SellerSection() {
  const quotes = useManager(sellerManager);
  const quoteRequests = useManager(buyerManager);

  // Rfqs available to quote: APROBADO or REQUISICION (if no review needed)
  const availableRfqs = quoteRequests.filter(
    rfq => rfq.status === OrderStatus.APROBADO || rfq.status === OrderStatus.REQUISICION
  );
  
  const pendingOrders = quotes.filter(q => q.status === OrderStatus.ORDEN_CREADA);

  const [rfqId, setRfqId] = useState('');
  const [price, setPrice] = useState('');

  const handleCreateQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rfqId || !price) return;
    
    const quote = new Quote(`QTE-${Math.floor(Math.random() * 10000)}`, rfqId, parseFloat(price));
    sellerManager.add(quote);
    
    // Update RFQ status to indicate quote was sent
    buyerManager.update(rfqId, { status: OrderStatus.COTIZACION_ENVIADA as any }); // valid flow override
    
    setRfqId('');
    setPrice('');
  };

  const handleOrder = (quoteId: string, accept: boolean) => {
    const newStatus = accept ? OrderStatus.ORDEN_ACEPTADA : OrderStatus.ORDEN_RECHAZADA;
    sellerManager.update(quoteId, { status: newStatus });
    
    if (accept) {
      const delivery = new Delivery(`DEL-${Math.floor(Math.random() * 10000)}`, quoteId);
      receiveManager.add(delivery);
    }
  };

  return (
    <div className="p-4 bg-orange-50 border border-orange-300 rounded-xl shadow-md min-w-[300px]">
      <h2 className="text-xl font-bold text-orange-800 mb-4 flex items-center">
        <span className="text-2xl mr-2">🏪</span> Seller
      </h2>

      <form onSubmit={handleCreateQuote} className="mb-4 bg-white p-3 rounded-lg shadow-sm">
        <label className="block text-sm font-semibold text-orange-800 mb-1">Preparar Cotización</label>
        <select 
          className="border border-orange-200 p-2 rounded w-full mb-2 text-sm focus:outline-none focus:border-orange-500"
          value={rfqId}
          onChange={e => setRfqId(e.target.value)}
        >
          <option value="">Seleccionar RFQ</option>
          {availableRfqs.map(r => (
            <option key={r.id} value={r.id}>{r.id} - Ref: {r.requisitionId}</option>
          ))}
        </select>
        
        <input 
          type="number"
          className="border border-orange-200 p-2 rounded w-full mb-3 text-sm focus:outline-none focus:border-orange-500"
          placeholder="Precio Cotizado ($)"
          value={price}
          onChange={e => setPrice(e.target.value)}
          min="1"
        />

        <button type="submit" className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 w-full text-sm font-medium transition">
          Enviar Cotización
        </button>
      </form>

      {pendingOrders.length > 0 && (
        <div className="mb-4 bg-orange-100 p-3 rounded-lg border border-orange-300">
          <h3 className="text-sm font-bold text-orange-900 mb-2">Órdenes de Compra</h3>
          {pendingOrders.map(q => (
            <div key={q.id} className="bg-white p-2 rounded text-sm mb-2 shadow-sm flex flex-col">
              <span className="font-bold flex justify-between">
                Orden: {q.id}
                <span className="text-green-700 font-black">${q.price}</span>
              </span>
              <div className="flex gap-2 mt-2 w-full">
                <button onClick={() => handleOrder(q.id, true)} className="flex-1 bg-orange-500 text-white rounded py-1 hover:bg-orange-600 text-[11px] font-bold">Aceptar Orden</button>
                <button onClick={() => handleOrder(q.id, false)} className="flex-1 bg-red-400 text-white rounded py-1 hover:bg-red-500 text-[11px] font-bold">Rechazar</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
        {quotes.map(q => (
          <div key={q.id} className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-orange-400 hover:shadow-md transition">
            <div className="flex justify-between items-start mb-1">
              <span className="font-bold text-orange-900 text-sm">{q.id}</span>
              <span className="px-2 py-0.5 bg-orange-100 text-orange-800 rounded text-[10px] font-bold text-right leading-tight max-w-[120px]">
                {q.status}
              </span>
            </div>
            <div className="flex justify-between items-center mt-2 text-xs">
              <span className="text-gray-600">Ref RFQ: {q.quoteRequestId}</span>
              <span className="font-bold text-green-700 bg-green-50 px-2 rounded">${q.price}</span>
            </div>
          </div>
        ))}
        {quotes.length === 0 && <p className="text-gray-500 text-sm text-center italic">Sin cotizaciones / órdenes</p>}
      </div>
    </div>
  );
}
