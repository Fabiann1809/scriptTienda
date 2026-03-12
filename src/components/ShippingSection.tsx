import { useState } from 'react';
import { shippingManager } from '../services/ShippingManager';
import { useManager } from '../services/useManager';
import { Requisition } from '../models/Requisition';

export function ShippingSection() {
  const requisitions = useManager(shippingManager);
  const [desc, setDesc] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc) return;
    const req = new Requisition(`REQ-${Math.floor(Math.random() * 10000)}`, desc);
    shippingManager.add(req);
    setDesc('');
  };

  return (
    <div className="p-4 bg-blue-50 border border-blue-300 rounded-xl shadow-md min-w-[300px]">
      <h2 className="text-xl font-bold text-blue-800 mb-4 flex items-center">
        <span className="text-2xl mr-2">🏢</span> Shipping Office
      </h2>

      <form onSubmit={handleAdd} className="mb-4 bg-white p-3 rounded-lg shadow-sm">
        <label className="block text-sm font-semibold text-blue-800 mb-1">Nueva Requisición</label>
        <input 
          className="border border-blue-200 p-2 rounded w-full mb-2 text-sm focus:outline-none focus:border-blue-500"
          placeholder="Ej: 50 laptops"
          value={desc}
          onChange={e => setDesc(e.target.value)}
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full text-sm font-medium transition">
          Generar Requisición
        </button>
      </form>

      <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
        {requisitions.map(req => (
          <div key={req.id} className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-blue-500 hover:shadow-md transition">
            <div className="flex justify-between items-start mb-1">
              <span className="font-bold text-blue-900 text-sm">{req.id}</span>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-[10px] font-bold">
                {req.status}
              </span>
            </div>
            <p className="text-gray-600 text-sm">{req.description}</p>
            <button onClick={() => shippingManager.remove(req.id)} className="text-red-500 text-xs mt-2 hover:underline">
              Eliminar
            </button>
          </div>
        ))}
        {requisitions.length === 0 && <p className="text-gray-500 text-sm text-center italic">Sin requisiciones</p>}
      </div>
    </div>
  );
}
