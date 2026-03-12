import { useState } from 'react';
import { buyerManager } from '../services/BuyerManager';
import { shippingManager } from '../services/ShippingManager';
import { sellerManager } from '../services/SellerManager';
import { useManager } from '../services/useManager';
import { QuoteRequest } from '../models/QuoteRequest';
import { OrderStatus } from '../models/OrderStatus';

export function BuyerSection() {
  const quoteRequests = useManager(buyerManager);
  const requisitions = useManager(shippingManager);
  const quotes = useManager(sellerManager);
  
  const pendingRequisitions = requisitions.filter(r => r.status === OrderStatus.REQUISICION);
  const pendingQuotes = quotes.filter(q => q.status === OrderStatus.COTIZACION_ENVIADA);

  const [reqId, setReqId] = useState('');
  const [needsReview, setNeedsReview] = useState(false);

  const handleCreateRFQ = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqId) return;
    
    const rfq = new QuoteRequest(`RFQ-${Math.floor(Math.random() * 10000)}`, reqId, needsReview);
    buyerManager.add(rfq);
    
    const newStatus = needsReview ? OrderStatus.PENDIENTE_REVISION : OrderStatus.COTIZACION_ENVIADA;
    shippingManager.update(reqId, { status: newStatus });
    
    setReqId('');
    setNeedsReview(false);
  };

  const verifyQuote = (quoteId: string, accept: boolean) => {
    sellerManager.update(quoteId, { 
      status: accept ? OrderStatus.ORDEN_CREADA : OrderStatus.COTIZACION_RECHAZADA 
    });
  };

  return (
    <div className="p-4 bg-green-50 border border-green-300 rounded-xl shadow-md min-w-[300px]">
      <h2 className="text-xl font-bold text-green-800 mb-4 flex items-center">
        <span className="text-2xl mr-2">👨‍💼</span> Buyer Agent
      </h2>

      <form onSubmit={handleCreateRFQ} className="mb-4 bg-white p-3 rounded-lg shadow-sm">
        <label className="block text-sm font-semibold text-green-800 mb-1">Preparar RFQ</label>
        <select 
          className="border border-green-200 p-2 rounded w-full mb-2 text-sm focus:outline-none focus:border-green-500"
          value={reqId}
          onChange={e => setReqId(e.target.value)}
        >
          <option value="">Seleccionar Requisición</option>
          {pendingRequisitions.map(r => (
            <option key={r.id} value={r.id}>{r.id} - {r.description}</option>
          ))}
        </select>
        
        <label className="flex items-center text-sm mb-3">
          <input type="checkbox" checked={needsReview} onChange={e => setNeedsReview(e.target.checked)} className="mr-2" />
          Requiere revisión del Supervisor
        </label>

        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full text-sm font-medium transition">
          Crear RFQ
        </button>
      </form>

      {pendingQuotes.length > 0 && (
        <div className="mb-4 bg-green-100 p-3 rounded-lg border border-green-300">
          <h3 className="text-sm font-bold text-green-900 mb-2">Evaluar Cotizaciones</h3>
          {pendingQuotes.map(q => (
            <div key={q.id} className="bg-white p-2 rounded text-sm mb-2 shadow-sm flex flex-col items-center">
              <span className="font-bold">{q.id} - ${q.price}</span>
              <div className="flex gap-2 mt-2 w-full">
                <button onClick={() => verifyQuote(q.id, true)} className="flex-1 bg-green-500 text-white rounded py-1 hover:bg-green-600 text-xs">Aceptar (Crear Orden)</button>
                <button onClick={() => verifyQuote(q.id, false)} className="flex-1 bg-red-500 text-white rounded py-1 hover:bg-red-600 text-xs">Rechazar</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
        {quoteRequests.map(rfq => (
          <div key={rfq.id} className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-green-500 hover:shadow-md transition">
            <div className="flex justify-between items-start mb-1">
              <span className="font-bold text-green-900 text-sm">{rfq.id}</span>
              <span className="px-2 py-0.5 bg-green-100 text-green-800 rounded text-[10px] font-bold">
                {rfq.status}
              </span>
            </div>
            <p className="text-gray-600 text-xs mt-1">Ref: {rfq.requisitionId}</p>
          </div>
        ))}
        {quoteRequests.length === 0 && <p className="text-gray-500 text-sm text-center italic">Sin RFQs</p>}
      </div>
    </div>
  );
}
