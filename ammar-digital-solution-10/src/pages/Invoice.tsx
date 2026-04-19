import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { BUSINESS_INFO } from '../constants/data';
import { CheckCircle2, CircleDot, Clock, Printer } from 'lucide-react';

export default function Invoice() {
  const { id } = useParams();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!id) return;
      const { data, error } = await supabase.from('orders').select('*').eq('id', id).single();
      if (!error && data) {
        setOrder(data);
      }
      setLoading(false);
    };
    fetchOrder();
  }, [id]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center font-bold tracking-widest uppercase">Initializing Matrix...</div>;
  }

  if (!order) {
    return <div className="min-h-screen flex items-center justify-center font-bold tracking-widest text-red-500 uppercase">Invoice Not Found</div>;
  }

  const handlePrint = () => {
    window.print();
  };

  const currentStatus = order.status || 'pending';

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-black py-10 print:py-0 print:bg-white px-4 text-black font-sans">
      
      {/* Floating Action Bar (Hidden in Print) */}
      <div className="max-w-[210mm] mx-auto mb-6 flex justify-end print:hidden">
        <button onClick={handlePrint} className="bg-black dark:bg-white text-white dark:text-black hover:opacity-80 transition-opacity px-6 py-3 rounded-xl flex items-center gap-2 font-black uppercase tracking-widest text-xs shadow-xl">
          <Printer size={16} /> Print / Save as PDF
        </button>
      </div>

      {/* A4 Paper Sheet */}
      <div className="max-w-[210mm] mx-auto bg-white p-12 md:p-16 shadow-2xl print:shadow-none print:p-0 min-h-[297mm] ring-1 ring-black/5 dark:ring-white/10 print:ring-0">
        
        {/* Header line */}
        <div className="w-full h-2 bg-black mb-12" />

        {/* Brand & Invoice Header */}
        <div className="flex justify-between items-start mb-16">
          <div>
            <h1 className="text-4xl font-black tracking-tighter uppercase mb-4">RipperWhite<span className="text-black/30">.</span></h1>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{BUSINESS_INFO.email}</p>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest max-w-[200px]">{BUSINESS_INFO.address}</p>
          </div>
          <div className="text-right">
            <h2 className="text-4xl font-black uppercase tracking-tight text-gray-200 mb-4">Invoice</h2>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Date: <span className="text-black">{new Date(order.created_at).toLocaleDateString()}</span></p>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Invoice Ref: <span className="text-black">{order.id.split('-')[0]}</span></p>
          </div>
        </div>

        {/* Client Details */}
        <div className="bg-gray-50 p-8 rounded-2xl mb-16 border border-gray-100">
          <p className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-400 mb-6">Billed To</p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-lg font-black uppercase tracking-tight mb-2">{order.name}</p>
              <p className="text-sm font-bold text-gray-600">{order.email}</p>
              <p className="text-sm font-bold text-gray-600">{order.phone}</p>
            </div>
            <div className="text-right">
               <p className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-400 mb-3">Project Status</p>
               <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest border border-gray-200 bg-white">
                  {currentStatus === 'completed' && <CheckCircle2 size={14} className="text-black" />}
                  {currentStatus === 'in-progress' && <CircleDot size={14} className="text-black" />}
                  {currentStatus === 'pending' && <Clock size={14} className="text-black" />}
                  {currentStatus.replace('-', ' ')}
               </div>
            </div>
          </div>
        </div>

        {/* Line Items */}
        <div className="mb-16">
          <div className="border-b-2 border-black pb-4 mb-4 flex">
             <div className="flex-grow"><p className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-500">Description</p></div>
             <div className="w-32 text-right"><p className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-500">Total</p></div>
          </div>
          
          <div className="py-6 border-b border-gray-100 flex items-start">
             <div className="flex-grow pr-8">
               <h3 className="text-md font-black uppercase tracking-tight mb-2">Digital Infrastructures & Services</h3>
               <div className="flex flex-wrap gap-2 mb-4">
                  {order.selected_services?.map((svc: string) => (
                    <span key={svc} className="text-[10px] px-3 py-1 bg-gray-100 rounded text-gray-700 font-bold uppercase">{svc.replace('-', ' ')}</span>
                  ))}
               </div>
               {order.project_specs && (
                 <p className="text-xs text-gray-500 font-medium leading-relaxed italic border-l-2 border-gray-200 pl-4">"{order.project_specs}"</p>
               )}
             </div>
             <div className="w-32 text-right">
               <p className="text-lg font-black">{order.amount ? `$${order.amount}` : 'TBD'}</p>
             </div>
          </div>
          
          <div className="flex justify-between items-end mt-8 pt-8">
            <div className="w-1/2">
               {/* Spacer */}
            </div>
            <div className="w-1/2 max-w-sm">
               <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Subtotal</p>
                  <p className="text-sm font-bold">{order.amount ? `$${order.amount}` : 'TBD'}</p>
               </div>
               <div className="flex justify-between items-center py-4 border-b-4 border-black">
                  <p className="text-sm font-black uppercase tracking-widest">Total Due</p>
                  <p className="text-3xl font-black">{order.amount ? `$${order.amount}` : 'TBD'}</p>
               </div>
            </div>
          </div>
        </div>

        {/* Terms and System Footers */}
        <div className="mt-32 border-t border-gray-200 pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
           <div>
              <p className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-400 mb-2">Terms & Conditions</p>
              <p className="text-[10px] text-gray-500 font-bold uppercase leading-relaxed max-w-xs">
                Digital service once provided cannot be reversed or refunded. Project delivery is final upon deployment.
              </p>
           </div>
           
           <div className="md:text-right">
              <p className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-400 mb-2">Verification Notice</p>
              <p className="text-[10px] text-gray-500 font-bold uppercase leading-relaxed">
                This is a system generated invoice and does not require a physical signature or stamp to be considered valid.
              </p>
           </div>
        </div>

      </div>
    </div>
  );
}
