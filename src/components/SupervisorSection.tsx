
import { supervisorManager } from '../services/SupervisorManager';
import { buyerManager } from '../services/BuyerManager';
import { useManager } from '../services/useManager';
import { Approval } from '../models/Approval';
import { OrderStatus } from '../models/OrderStatus';

export function SupervisorSection() {
  const approvals = useManager(supervisorManager);
  const quoteRequests = useManager(buyerManager);

  const pendingRequests = quoteRequests.filter(rfq => rfq.status === OrderStatus.PENDIENTE_REVISION);

  const handleEvaluation = (rfqId: string, isApproved: boolean) => {
    const approval = new Approval(`APP-${Math.floor(Math.random() * 10000)}`, rfqId, isApproved);
    supervisorManager.add(approval);
    
    buyerManager.update(rfqId, { 
      status: isApproved ? OrderStatus.APROBADO : OrderStatus.RECHAZADO 
    });
  };

  return (
    <div className="p-4 bg-purple-50 border border-purple-300 rounded-xl shadow-md min-w-[300px]">
      <h2 className="text-xl font-bold text-purple-800 mb-4 flex items-center">
        <span className="text-2xl mr-2">🤵‍♂️</span> Supervisor
      </h2>

      {pendingRequests.length > 0 && (
        <div className="mb-4 bg-purple-100 p-3 rounded-lg border border-purple-300">
          <h3 className="text-sm font-bold text-purple-900 mb-2">Solicitudes Pendientes</h3>
          {pendingRequests.map(rfq => (
            <div key={rfq.id} className="bg-white p-3 rounded text-sm mb-2 shadow-sm border-l-4 border-purple-400">
              <span className="font-bold flex justify-between">
                {rfq.id}
                <span className="text-xs text-gray-500">Ref: {rfq.requisitionId}</span>
              </span>
              <div className="flex gap-2 mt-3 w-full">
                <button onClick={() => handleEvaluation(rfq.id, true)} className="flex-1 bg-purple-600 text-white rounded py-1.5 hover:bg-purple-700 font-medium">Aprobar</button>
                <button onClick={() => handleEvaluation(rfq.id, false)} className="flex-1 border bg-white border-purple-300 text-purple-700 rounded py-1.5 hover:bg-purple-50 font-medium">Rechazar</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
        {approvals.map(app => (
          <div key={app.id} className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-purple-500 hover:shadow-md transition">
            <div className="flex justify-between items-start mb-1">
              <span className="font-bold text-purple-900 text-sm">{app.id}</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${app.approved ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {app.status}
              </span>
            </div>
            <p className="text-gray-600 text-xs mt-1">Ref RFQ: {app.quoteRequestId}</p>
          </div>
        ))}
        {approvals.length === 0 && <p className="text-gray-500 text-sm text-center italic">Sin aprobaciones procesadas</p>}
      </div>
    </div>
  );
}
