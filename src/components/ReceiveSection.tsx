
import { receiveManager } from '../services/ReceiveManager';
import { useManager } from '../services/useManager';
import { OrderStatus } from '../models/OrderStatus';

export function ReceiveSection() {
  const deliveries = useManager(receiveManager);

  const pendingDeliveries = deliveries.filter(d => d.status === OrderStatus.EN_ENTREGA);
  const receivedDeliveries = deliveries.filter(d => d.status === OrderStatus.ENTREGADO);

  const handleReceive = (deliveryId: string) => {
    receiveManager.update(deliveryId, { status: OrderStatus.ENTREGADO });
  };
  
  const handlePay = (deliveryId: string) => {
    receiveManager.update(deliveryId, { status: OrderStatus.PAGADO });
  };

  return (
    <div className="p-4 bg-red-50 border border-red-300 rounded-xl shadow-md min-w-[300px]">
      <h2 className="text-xl font-bold text-red-800 mb-4 flex items-center">
        <span className="text-2xl mr-2">🏭</span> Receive Agent
      </h2>

      {pendingDeliveries.length > 0 && (
        <div className="mb-4 bg-red-100 p-3 rounded-lg border border-red-300">
          <h3 className="text-sm font-bold text-red-900 mb-2">Entregas en Camino</h3>
          {pendingDeliveries.map(d => (
            <div key={d.id} className="bg-white p-3 rounded text-sm mb-2 shadow-sm border-l-4 border-red-400 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold">{d.id}</span>
                <span className="text-xs text-gray-500">Ref: {d.quoteId}</span>
              </div>
              <button 
                onClick={() => handleReceive(d.id)} 
                className="bg-red-500 text-white rounded px-3 py-1.5 hover:bg-red-600 font-medium text-xs transition w-full"
              >
                📥 Confirmar Recepción
              </button>
            </div>
          ))}
        </div>
      )}
      
      {receivedDeliveries.length > 0 && (
        <div className="mb-4 bg-teal-100 p-3 rounded-lg border border-teal-300">
          <h3 className="text-sm font-bold text-teal-900 mb-2">Procesar Pagos</h3>
          {receivedDeliveries.map(d => (
            <div key={d.id} className="bg-white p-3 rounded text-sm mb-2 shadow-sm border-l-4 border-teal-400 flex justify-between items-center">
              <div>
                <span className="font-bold space-x-1">{d.id}</span>
              </div>
              <button 
                onClick={() => handlePay(d.id)} 
                className="bg-teal-600 text-white rounded px-3 py-1.5 hover:bg-teal-700 font-medium text-xs transition"
              >
                💳 Pagar Factura
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
        {deliveries.map(d => (
          <div key={d.id} className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-red-500 hover:shadow-md transition">
            <div className="flex justify-between items-start mb-1">
              <span className="font-bold text-red-900 text-sm">{d.id}</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                d.status === OrderStatus.PAGADO ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {d.status}
              </span>
            </div>
            <p className="text-gray-600 text-xs mt-1">Ref Quote: {d.quoteId}</p>
          </div>
        ))}
        {deliveries.length === 0 && <p className="text-gray-500 text-sm text-center italic">Sin entregas</p>}
      </div>
    </div>
  );
}
