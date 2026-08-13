import React, { useState } from 'react';
import { OrderDetails, OrderStatus, Product } from '../types';

interface OrderHistoryViewProps {
  orders: OrderDetails[];
  onSelectProduct?: (product: Product) => void;
  onNavigateToBag?: () => void;
  onReorderItem?: (item: any) => void;
}

export const OrderHistoryView: React.FC<OrderHistoryViewProps> = ({
  orders,
  onSelectProduct,
  onNavigateToBag,
  onReorderItem
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'in_progress' | 'delivered'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCertModal, setActiveCertModal] = useState<OrderDetails | null>(null);
  const [activeTrackingModal, setActiveTrackingModal] = useState<OrderDetails | null>(null);

  // Filter orders
  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.items.some(i => i.product.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (order.trackingNumber && order.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedFilter === 'in_progress') {
      return order.status !== 'Delivered';
    }
    if (selectedFilter === 'delivered') {
      return order.status === 'Delivered';
    }
    return true;
  });

  const getStatusBadgeClass = (status: OrderStatus) => {
    switch (status) {
      case 'Order Placed':
      case 'Processing':
        return 'bg-[#d4af37]/20 text-[#f2ca50] border-[#d4af37]/40';
      case 'White Glove Dispatched':
      case 'In Transit':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Delivered':
      case 'In Vault Storage':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      default:
        return 'bg-[#282a2b] text-[#d0c5af] border-[#333535]';
    }
  };

  const getStatusStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'Order Placed':
        return 1;
      case 'Processing':
        return 2;
      case 'White Glove Dispatched':
      case 'In Transit':
        return 3;
      case 'Delivered':
      case 'In Vault Storage':
        return 4;
      default:
        return 1;
    }
  };

  const totalVaultSpent = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="w-full space-y-6">
      {/* Vault Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#0c0f0f] border border-[#282a2b] p-5 rounded-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#f2ca50]/10 border border-[#f2ca50]/30 flex items-center justify-center text-[#f2ca50]">
            <span className="material-symbols-outlined text-2xl">history</span>
          </div>
          <div>
            <p className="text-[10px] font-label-caps text-[#99907c] uppercase tracking-wider">Total Purchases</p>
            <h3 className="font-headline text-2xl text-[#e2e2e2]">{orders.length} Orders</h3>
          </div>
        </div>

        <div className="bg-[#0c0f0f] border border-[#282a2b] p-5 rounded-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#f2ca50]/10 border border-[#f2ca50]/30 flex items-center justify-center text-[#f2ca50]">
            <span className="material-symbols-outlined text-2xl">payments</span>
          </div>
          <div>
            <p className="text-[10px] font-label-caps text-[#99907c] uppercase tracking-wider">Acquisition Portfolio</p>
            <h3 className="font-headline text-2xl text-[#f2ca50]">${totalVaultSpent.toLocaleString()}</h3>
          </div>
        </div>

        <div className="bg-[#0c0f0f] border border-[#282a2b] p-5 rounded-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#f2ca50]/10 border border-[#f2ca50]/30 flex items-center justify-center text-[#f2ca50]">
            <span className="material-symbols-outlined text-2xl">verified_user</span>
          </div>
          <div>
            <p className="text-[10px] font-label-caps text-[#99907c] uppercase tracking-wider">Vault Guarantee</p>
            <h3 className="font-headline text-2xl text-[#e2e2e2]">100% Authenticated</h3>
          </div>
        </div>
      </div>

      {/* Filter and Search Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 bg-[#080909] p-4 rounded-xl border border-[#282a2b]">
        {/* Status Tabs */}
        <div className="flex items-center gap-2">
          {(['all', 'in_progress', 'delivered'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-label-caps uppercase tracking-wider transition-all ${
                selectedFilter === filter
                  ? 'bg-[#d4af37] text-black font-bold shadow-md'
                  : 'bg-[#121414] text-[#d0c5af] hover:text-[#f2ca50] border border-[#333535]'
              }`}
            >
              {filter === 'all' && `All Orders (${orders.length})`}
              {filter === 'in_progress' && `In Courier (${orders.filter(o => o.status !== 'Delivered').length})`}
              {filter === 'delivered' && `Delivered (${orders.filter(o => o.status === 'Delivered').length})`}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-xs">
          <span className="material-symbols-outlined absolute left-3 top-2.5 text-[#99907c] text-lg">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search order # or product..."
            className="w-full bg-[#121414] border border-[#333535] rounded-lg pl-9 pr-4 py-2 text-xs text-[#e2e2e2] placeholder-[#777] focus:outline-none focus:border-[#f2ca50]"
          />
        </div>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-[#0c0f0f] border border-[#282a2b] rounded-2xl p-12 text-center space-y-4">
          <span className="material-symbols-outlined text-4xl text-[#99907c]">inventory_2</span>
          <h3 className="font-headline text-xl text-[#e2e2e2]">No Orders Found</h3>
          <p className="text-xs text-[#99907c] max-w-md mx-auto">
            {searchQuery ? 'No past acquisitions match your search criteria.' : 'Your vault purchase history is empty. Explore our bespoke catalog to place your first order.'}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredOrders.map((order) => {
            const currentStep = getStatusStepIndex(order.status);

            return (
              <div 
                key={order.orderNumber}
                className="bg-[#0c0f0f] border border-[#282a2b] hover:border-[#d4af37]/40 transition-all rounded-2xl overflow-hidden shadow-xl"
              >
                {/* Order Top Bar */}
                <div className="bg-[#121414] p-5 border-b border-[#282a2b] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#080909] border border-[#333535] flex items-center justify-center text-[#f2ca50]">
                      <span className="material-symbols-outlined text-xl">package_2</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-headline text-lg text-[#e2e2e2] font-semibold">{order.orderNumber}</span>
                        <span className={`text-[10px] font-label-caps uppercase font-bold px-2.5 py-0.5 rounded-full border ${getStatusBadgeClass(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#99907c] mt-0.5">
                        Placed on {order.createdAt || 'Recent'} • Est. Delivery: <span className="text-[#d0c5af] font-medium">{order.estDelivery}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setActiveCertModal(order)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#333535] text-[11px] font-label-caps text-[#d0c5af] hover:text-[#f2ca50] hover:border-[#f2ca50]/50 transition-colors"
                    >
                      <span className="material-symbols-outlined text-sm text-[#f2ca50]">verified</span>
                      <span>Certificate</span>
                    </button>

                    <button
                      onClick={() => setActiveTrackingModal(order)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f2ca50]/10 border border-[#f2ca50]/30 text-[11px] font-label-caps text-[#f2ca50] hover:bg-[#f2ca50]/20 transition-colors"
                    >
                      <span className="material-symbols-outlined text-sm">local_shipping</span>
                      <span>Track White Glove</span>
                    </button>
                  </div>
                </div>

                {/* Status Timeline Progress Bar */}
                <div className="px-6 py-4 bg-[#080909] border-b border-[#282a2b]">
                  <div className="flex justify-between items-center max-w-2xl mx-auto relative">
                    {/* Connecting Line */}
                    <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-0.5 bg-[#282a2b] z-0" />
                    <div 
                      className="absolute top-1/2 left-0 h-0.5 bg-[#d4af37] z-0 transition-all duration-500"
                      style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
                    />

                    {[
                      { step: 1, label: 'Order Confirmed', icon: 'check_circle' },
                      { step: 2, label: 'Artisan QC', icon: 'precision_manufacturing' },
                      { step: 3, label: 'White Glove Courier', icon: 'local_shipping' },
                      { step: 4, label: 'Vault Delivered', icon: 'lock' }
                    ].map((s) => {
                      const isDone = currentStep >= s.step;
                      const isCurrent = currentStep === s.step;

                      return (
                        <div key={s.step} className="relative z-10 flex flex-col items-center group">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                            isDone 
                              ? 'bg-[#d4af37] text-black ring-4 ring-[#d4af37]/20 shadow-lg' 
                              : 'bg-[#181a1b] text-[#777] border border-[#333535]'
                          }`}>
                            <span className="material-symbols-outlined text-sm">{s.icon}</span>
                          </div>
                          <span className={`text-[10px] font-label-caps uppercase mt-1.5 text-center ${
                            isCurrent ? 'text-[#f2ca50] font-bold' : isDone ? 'text-[#e2e2e2]' : 'text-[#777]'
                          }`}>
                            {s.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Purchased Products List */}
                <div className="p-5 space-y-4">
                  {order.items.map((item) => (
                    <div 
                      key={item.id}
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-3 rounded-xl bg-[#121414] border border-[#282a2b]/60 hover:border-[#333535] transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <img 
                          src={item.product.image} 
                          alt={item.product.name}
                          className="w-16 h-16 object-cover rounded-lg border border-[#333535] cursor-pointer hover:scale-105 transition-transform"
                          onClick={() => onSelectProduct?.(item.product)}
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-label-caps text-[#f2ca50] uppercase tracking-wider">{item.product.brand}</span>
                            {item.product.refCode && (
                              <span className="text-[9px] text-[#99907c]">REF: {item.product.refCode}</span>
                            )}
                          </div>
                          <h4 
                            onClick={() => onSelectProduct?.(item.product)}
                            className="font-headline text-base text-[#e2e2e2] hover:text-[#f2ca50] cursor-pointer transition-colors"
                          >
                            {item.product.name}
                          </h4>

                          {/* Customizer Config Info if present */}
                          {item.config && (
                            <div className="mt-1 flex flex-wrap items-center gap-2">
                              <span className="text-[9px] bg-[#d4af37]/15 text-[#f2ca50] border border-[#d4af37]/30 px-2 py-0.5 rounded">
                                Custom: {item.config.caseMaterial} • {item.config.dialColor}
                              </span>
                            </div>
                          )}

                          <p className="text-xs text-[#99907c] mt-0.5">
                            Qty: <span className="text-[#e2e2e2] font-semibold">{item.quantity}</span> • ${item.product.price.toLocaleString()} each
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between w-full sm:w-auto gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#282a2b]">
                        <span className="font-headline text-lg text-[#f2ca50] font-semibold">
                          ${(item.totalPrice || item.product.price * item.quantity).toLocaleString()}
                        </span>

                        {onReorderItem && (
                          <button
                            onClick={() => onReorderItem(item)}
                            className="text-xs font-label-caps text-[#d0c5af] hover:text-[#f2ca50] underline uppercase tracking-wider"
                          >
                            Buy Again
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer Summary & White Glove Address */}
                <div className="bg-[#080909] px-5 py-4 border-t border-[#282a2b] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-[#99907c]">
                  <div>
                    <span className="font-label-caps uppercase text-[10px] text-[#f2ca50] font-semibold block mb-0.5">
                      White Glove Destination
                    </span>
                    <p className="text-[#e2e2e2]">
                      {order.customer.fullName} • {order.customer.address}, {order.customer.city}, {order.customer.country}
                    </p>
                  </div>

                  <div className="text-right w-full sm:w-auto">
                    <span className="font-label-caps uppercase text-[10px] text-[#99907c]">Total Valuation Paid:</span>
                    <span className="font-headline text-xl text-[#f2ca50] font-bold block">
                      ${order.total.toLocaleString()} USD
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Certificate of Authenticity Modal */}
      {activeCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#121414] border border-[#d4af37]/40 w-full max-w-lg rounded-2xl p-6 relative space-y-6 shadow-2xl">
            <button 
              onClick={() => setActiveCertModal(null)}
              className="absolute top-4 right-4 text-[#99907c] hover:text-[#f2ca50]"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>

            <div className="text-center space-y-2 border-b border-[#333535] pb-4">
              <div className="w-12 h-12 rounded-full bg-[#f2ca50]/10 border border-[#f2ca50] mx-auto flex items-center justify-center text-[#f2ca50]">
                <span className="material-symbols-outlined text-2xl">verified</span>
              </div>
              <p className="font-label-caps text-[10px] text-[#f2ca50] uppercase tracking-widest font-bold">
                GENEVA HOROLOGY & JEWELRY ARCHIVE
              </p>
              <h3 className="font-headline text-2xl text-[#e2e2e2]">Digital Certificate of Authenticity</h3>
              <p className="text-xs text-[#99907c]">Vault Register Code: {activeCertModal.orderNumber}</p>
            </div>

            <div className="space-y-3 bg-[#080909] p-4 rounded-xl border border-[#282a2b] text-xs">
              <div className="flex justify-between border-b border-[#282a2b] pb-2">
                <span className="text-[#99907c]">Registered Owner:</span>
                <span className="text-[#e2e2e2] font-semibold">{activeCertModal.customer.fullName}</span>
              </div>
              <div className="flex justify-between border-b border-[#282a2b] pb-2">
                <span className="text-[#99907c]">Acquisition Date:</span>
                <span className="text-[#e2e2e2] font-semibold">{activeCertModal.createdAt || 'August 2026'}</span>
              </div>
              <div className="flex justify-between border-b border-[#282a2b] pb-2">
                <span className="text-[#99907c]">Cryptographic Verification:</span>
                <span className="text-[#f2ca50] font-mono text-[10px]">0x8f2a...91bc (Verified)</span>
              </div>
              <div className="pt-2 space-y-1">
                <span className="text-[#99907c] block font-label-caps uppercase text-[10px]">Certified Items:</span>
                {activeCertModal.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-[#e2e2e2]">
                    <span>• {item.product.name} ({item.product.brand})</span>
                    <span className="text-[#f2ca50]">REF: {item.product.refCode || 'LX-AUTHENTIC'}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-[#99907c]">
              <div className="flex items-center gap-1 text-[#f2ca50]">
                <span className="material-symbols-outlined text-sm">lock</span>
                <span>Lifetime Swiss Guarantee</span>
              </div>
              <button 
                onClick={() => {
                  alert("Official Certificate PDF exported to your device.");
                  setActiveCertModal(null);
                }}
                className="bg-[#d4af37] text-black px-4 py-2 rounded-lg font-label-caps text-xs font-bold uppercase hover:bg-[#e9c349] transition-all"
              >
                Download PDF Seal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* White Glove Courier Tracking Modal */}
      {activeTrackingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#121414] border border-[#333535] w-full max-w-xl rounded-2xl p-6 relative space-y-6 shadow-2xl">
            <button 
              onClick={() => setActiveTrackingModal(null)}
              className="absolute top-4 right-4 text-[#99907c] hover:text-[#f2ca50]"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>

            <div className="flex items-center gap-3 border-b border-[#333535] pb-4">
              <div className="w-10 h-10 rounded-full bg-[#f2ca50]/10 border border-[#f2ca50]/30 flex items-center justify-center text-[#f2ca50]">
                <span className="material-symbols-outlined text-xl">local_shipping</span>
              </div>
              <div>
                <h3 className="font-headline text-xl text-[#e2e2e2]">White Glove Dispatch Details</h3>
                <p className="text-xs text-[#99907c]">Tracking #: <span className="text-[#f2ca50] font-mono">{activeTrackingModal.trackingNumber || 'WG-GLOBAL-998124'}</span></p>
              </div>
            </div>

            {/* Simulated Live Route Graphic */}
            <div className="bg-[#080909] border border-[#282a2b] rounded-xl p-4 space-y-3 relative overflow-hidden">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#99907c]">Courier Officer:</span>
                <span className="text-[#e2e2e2] font-semibold">Agent Marc V. (Private Security Transport)</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#99907c]">Current Location:</span>
                <span className="text-[#f2ca50] font-semibold">In Transit • Secured Armored Escort</span>
              </div>
              <div className="w-full bg-[#1e2020] h-2 rounded-full overflow-hidden">
                <div className="bg-[#d4af37] h-full w-3/4 rounded-full animate-pulse" />
              </div>
              <p className="text-[11px] text-[#99907c] text-center">
                Estimated Arrival Window: <span className="text-[#e2e2e2] font-medium">{activeTrackingModal.estDelivery} (10:00 AM - 2:00 PM local)</span>
              </p>
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                onClick={() => {
                  alert("Concierge Agent Marc V. has been notified. They will call your registered phone prior to arrival.");
                }}
                className="text-xs text-[#f2ca50] border border-[#f2ca50]/40 px-3 py-2 rounded-lg font-label-caps uppercase hover:bg-[#f2ca50]/10 transition-colors"
              >
                Contact Escort Agent
              </button>
              <button 
                onClick={() => setActiveTrackingModal(null)}
                className="bg-[#333535] text-[#e2e2e2] px-4 py-2 rounded-lg font-label-caps text-xs uppercase hover:bg-[#444646]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
