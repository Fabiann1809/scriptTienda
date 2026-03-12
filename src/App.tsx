
import { ShippingSection } from './components/ShippingSection';
import { BuyerSection } from './components/BuyerSection';
import { SupervisorSection } from './components/SupervisorSection';
import { SellerSection } from './components/SellerSection';
import { ReceiveSection } from './components/ReceiveSection';
import { sellerManager } from './services/SellerManager';
import { useManager } from './services/useManager';
import { OrderStatus } from './models/OrderStatus';

function App() {
  const quotes = useManager(sellerManager);
  
  // Total of accepted orders
  const acceptedOrders = quotes.filter(q => 
    q.status === OrderStatus.ORDEN_ACEPTADA || 
    q.status === OrderStatus.EN_ENTREGA || 
    q.status === OrderStatus.ENTREGADO || 
    q.status === OrderStatus.PAGADO
  ).length;

  return (
    <div className="min-h-screen bg-gray-50 font-sans p-4 md:p-8 text-gray-900">
      <header className="max-w-[1700px] mx-auto mb-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">Sistema de Gestión de Pedidos</h1>
          <p className="text-gray-500 mt-1 font-medium">Flujo colaborativo con listas y managers independientes</p>
        </div>
        
        <div className="bg-blue-600 text-white px-8 py-3 rounded-xl shadow-md flex items-center justify-center gap-4 transform hover:scale-105 transition cursor-default">
          <span className="text-sm font-bold uppercase tracking-wider opacity-90 text-right">Órdenes<br/>Completadas</span>
          <span className="text-5xl font-black leading-none">{acceptedOrders}</span>
        </div>
      </header>

      <div className="flex gap-6 overflow-x-auto pb-8 snap-x max-w-[1700px] mx-auto custom-scrollbar">
        <div className="snap-center"><ShippingSection /></div>
        
        <div className="flex flex-col justify-center items-center text-gray-300 min-w-[20px]">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
        </div>
        
        <div className="snap-center"><BuyerSection /></div>
        
        <div className="flex flex-col justify-center items-center text-gray-300 min-w-[20px]">
          <svg className="w-10 h-10 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          <span className="text-[10px] font-bold tracking-widest uppercase rotate-90 mt-6 md:rotate-0 md:mt-2 text-gray-400">Revisión</span>
        </div>

        <div className="snap-center"><SupervisorSection /></div>

        <div className="flex flex-col justify-center items-center text-gray-300 min-w-[20px]">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
        </div>

        <div className="snap-center"><SellerSection /></div>

        <div className="flex flex-col justify-center items-center text-gray-300 min-w-[20px]">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
        </div>

        <div className="snap-center"><ReceiveSection /></div>
      </div>
    </div>
  );
}

export default App;
