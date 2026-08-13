import React from 'react';
import { OrderDetails, ViewMode } from '../types';

interface ConfirmationViewProps {
  orderDetails: OrderDetails;
  onNavigateHome: () => void;
}

export const ConfirmationView: React.FC<ConfirmationViewProps> = ({
  orderDetails,
  onNavigateHome
}) => {
  return (
    <div className="max-w-2xl mx-auto px-5 md:px-10 pt-10 pb-36 min-h-screen text-center">
      {/* Success Badge */}
      <div className="w-20 h-20 bg-[#d4af37]/10 border-2 border-[#d4af37] rounded-full flex items-center justify-center mx-auto mb-6 text-[#d4af37]">
        <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
          check
        </span>
      </div>

      <span className="font-label-caps text-xs text-[#d4af37] tracking-[0.2em] uppercase mb-2 block">
        TRANSACTION COMPLETE
      </span>
      <h1 className="font-headline text-3xl md:text-4xl text-[#e2e2e2] mb-3">
        ORDER CONFIRMED
      </h1>
      <p className="font-price text-lg text-[#f2ca50] font-semibold mb-6">
        Order {orderDetails.orderNumber}
      </p>

      <p className="font-sans text-sm text-[#d0c5af] leading-relaxed max-w-md mx-auto mb-8">
        Thank you for your purchase, <b>{orderDetails.customer.fullName}</b>. A confirmation email and private tracking link have been dispatched to <b>{orderDetails.customer.email}</b>.
      </p>

      {/* Delivery Box */}
      <div className="glass-panel p-6 rounded-xl border border-[#d4af37]/30 text-left mb-8 space-y-4">
        <div className="flex items-center gap-3 border-b border-[#333535] pb-4">
          <span className="material-symbols-outlined text-[#f2ca50] text-2xl">
            local_shipping
          </span>
          <div>
            <span className="text-xs font-label-caps text-[#f2ca50] uppercase tracking-wider block">
              {orderDetails.shippingMethod === 'white_glove' ? 'White Glove Concierge Delivery' : 'Insured Express Shipping'}
            </span>
            <span className="font-sans text-sm text-[#e2e2e2] font-semibold">
              Estimated Delivery: {orderDetails.estDelivery}
            </span>
          </div>
        </div>

        <div>
          <span className="text-[11px] font-label-caps text-[#99907c] uppercase tracking-wider block mb-1">
            Destination Address
          </span>
          <p className="text-xs text-[#e2e2e2]">
            {orderDetails.customer.address}, {orderDetails.customer.city}, {orderDetails.customer.zip}, {orderDetails.customer.country}
          </p>
        </div>
      </div>

      {/* Ordered Items List */}
      <div className="bg-[#0c0f0f] border border-[#333535] rounded-xl p-6 text-left mb-8">
        <h3 className="font-headline text-lg text-[#e2e2e2] mb-4 border-b border-[#333535] pb-2">
          Items Ordered ({orderDetails.items.length})
        </h3>
        <div className="space-y-4">
          {orderDetails.items.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img src={item.product.image} alt={item.product.name} className="w-14 h-14 rounded object-cover border border-[#333535]" />
                <div>
                  <h4 className="font-sans text-sm text-[#e2e2e2] font-medium">{item.product.name}</h4>
                  <p className="text-xs text-[#d0c5af]">Qty: {item.quantity}</p>
                </div>
              </div>
              <span className="font-price text-sm text-[#f2ca50] font-semibold">
                ${item.totalPrice.toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-[#333535] mt-4 pt-4 flex justify-between items-center font-headline text-base">
          <span className="text-[#e2e2e2]">Total Paid</span>
          <span className="text-[#f2ca50] font-price text-xl font-bold">${orderDetails.total.toLocaleString()}</span>
        </div>
      </div>

      <button 
        onClick={onNavigateHome}
        className="w-full bg-[#d4af37] text-black font-label-caps text-xs py-4 rounded uppercase font-bold tracking-widest hover:bg-[#e9c349] transition-all shadow-lg"
      >
        RETURN TO HOME BOUTIQUE
      </button>
    </div>
  );
};
