import React, { useState } from 'react';
import { CartItem, OrderDetails, ViewMode } from '../types';

interface CheckoutViewProps {
  items: CartItem[];
  currentStep: 'shipping' | 'payment';
  onNavigateStep: (step: 'shipping' | 'payment') => void;
  onCompleteOrder: (orderDetails: OrderDetails) => void;
  onNavigateBackToBag: () => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  items,
  currentStep,
  onNavigateStep,
  onCompleteOrder,
  onNavigateBackToBag
}) => {
  // Form state
  const [email, setEmail] = useState('julian.vane@example.com');
  const [phone, setPhone] = useState('+1 (555) 000-0000');
  const [fullName, setFullName] = useState('Julian Vane');
  const [address, setAddress] = useState('123 Luxury Avenue, Suite 400');
  const [city, setCity] = useState('New York');
  const [zip, setZip] = useState('10001');
  const [country, setCountry] = useState('United States');
  const [deliveryMethod, setDeliveryMethod] = useState<'white_glove' | 'express'>('white_glove');

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple_pay' | 'wire'>('card');
  const [cardName, setCardName] = useState('Julian Vane');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/25');
  const [cardCvv, setCardCvv] = useState('•••');

  const subtotal = items.reduce((acc, item) => acc + item.totalPrice, 0);
  const shippingCost = deliveryMethod === 'white_glove' ? 150 : 0;
  const total = subtotal + shippingCost;

  const handlePlaceOrder = () => {
    const orderNumber = '#LX-' + Math.floor(10000 + Math.random() * 90000);
    onCompleteOrder({
      orderNumber,
      items,
      subtotal,
      shippingMethod: deliveryMethod,
      shippingCost,
      total,
      customer: {
        email,
        phone,
        fullName,
        address,
        city,
        zip,
        country
      },
      estDelivery: 'Oct 24 - Oct 28'
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-5 md:px-10 pt-6 pb-36 min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#121414]/90 backdrop-blur-md border-b border-[#333535] h-16 flex items-center px-5 md:px-10 justify-between">
        <button 
          onClick={currentStep === 'payment' ? () => onNavigateStep('shipping') : onNavigateBackToBag}
          className="text-[#d0c5af] hover:text-[#f2ca50] transition-colors flex items-center justify-center w-10 h-10 -ml-2"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <span className="font-headline text-lg text-[#f2ca50] tracking-widest uppercase">
          SECURE CHECKOUT
        </span>
        <div className="w-10" />
      </header>

      {/* Progress Indicator */}
      <div className="mt-20 mb-8 flex flex-col items-center">
        <span className="font-label-caps text-xs text-[#d4af37] tracking-widest uppercase mb-2">
          Step {currentStep === 'shipping' ? '1' : '2'} of 3
        </span>
        <h1 className="font-headline text-2xl md:text-3xl text-[#e2e2e2] mb-4">
          {currentStep === 'shipping' ? 'Shipping & Delivery' : 'Payment & Review'}
        </h1>

        {/* Visual Bar */}
        <div className="flex w-full max-w-xs gap-2 h-1 bg-[#333535] rounded-full overflow-hidden">
          <div className="w-1/3 bg-[#d4af37] rounded-full h-full" />
          <div className={`w-1/3 h-full rounded-full ${currentStep === 'payment' ? 'bg-[#d4af37]' : 'bg-transparent'}`} />
          <div className="w-1/3 bg-transparent h-full" />
        </div>
      </div>

      {/* Step 1: Shipping & Delivery */}
      {currentStep === 'shipping' && (
        <form onSubmit={(e) => { e.preventDefault(); onNavigateStep('payment'); }} className="space-y-8 max-w-2xl mx-auto">
          {/* Contact */}
          <section className="space-y-4">
            <h2 className="font-headline text-lg text-[#e2e2e2] border-b border-[#333535] pb-2">
              Contact
            </h2>
            <div>
              <label className="block text-[11px] font-label-caps text-[#d0c5af] uppercase tracking-wider mb-1">
                Email Address
              </label>
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#1a1c1c] border-b border-[#333535] focus:border-[#d4af37] text-[#e2e2e2] px-4 py-3 font-sans text-sm focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] font-label-caps text-[#d0c5af] uppercase tracking-wider mb-1">
                Phone Number
              </label>
              <input 
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="w-full bg-[#1a1c1c] border-b border-[#333535] focus:border-[#d4af37] text-[#e2e2e2] px-4 py-3 font-sans text-sm focus:outline-none"
                required
              />
            </div>
          </section>

          {/* Shipping Address */}
          <section className="space-y-4 pt-2">
            <h2 className="font-headline text-lg text-[#e2e2e2] border-b border-[#333535] pb-2">
              Shipping Address
            </h2>
            <div>
              <label className="block text-[11px] font-label-caps text-[#d0c5af] uppercase tracking-wider mb-1">
                Full Name
              </label>
              <input 
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-[#1a1c1c] border-b border-[#333535] focus:border-[#d4af37] text-[#e2e2e2] px-4 py-3 font-sans text-sm focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] font-label-caps text-[#d0c5af] uppercase tracking-wider mb-1">
                Street Address
              </label>
              <input 
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-[#1a1c1c] border-b border-[#333535] focus:border-[#d4af37] text-[#e2e2e2] px-4 py-3 font-sans text-sm focus:outline-none"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-label-caps text-[#d0c5af] uppercase tracking-wider mb-1">
                  City
                </label>
                <input 
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#1a1c1c] border-b border-[#333535] focus:border-[#d4af37] text-[#e2e2e2] px-4 py-3 font-sans text-sm focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-[11px] font-label-caps text-[#d0c5af] uppercase tracking-wider mb-1">
                  Postal Code
                </label>
                <input 
                  type="text"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="w-full bg-[#1a1c1c] border-b border-[#333535] focus:border-[#d4af37] text-[#e2e2e2] px-4 py-3 font-sans text-sm focus:outline-none"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-label-caps text-[#d0c5af] uppercase tracking-wider mb-1">
                Country / Region
              </label>
              <div className="relative">
                <select 
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-[#1a1c1c] border-b border-[#333535] focus:border-[#d4af37] text-[#e2e2e2] px-4 py-3 font-sans text-sm focus:outline-none appearance-none cursor-pointer"
                >
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>Switzerland</option>
                  <option>Japan</option>
                  <option>United Arab Emirates</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[#d0c5af] pointer-events-none">
                  expand_more
                </span>
              </div>
            </div>
          </section>

          {/* Delivery Methods */}
          <section className="space-y-4 pt-2">
            <h2 className="font-headline text-lg text-[#e2e2e2] border-b border-[#333535] pb-2">
              Delivery Method
            </h2>
            <div className="space-y-3">
              <label 
                onClick={() => setDeliveryMethod('white_glove')}
                className={`flex items-start p-4 border rounded cursor-pointer transition-all relative overflow-hidden ${
                  deliveryMethod === 'white_glove' 
                    ? 'border-[#d4af37] bg-[#1a1c1c]' 
                    : 'border-[#333535] bg-[#0c0f0f] hover:border-[#333535]/80'
                }`}
              >
                <div className="flex items-center h-6 mr-4 mt-0.5">
                  <input 
                    type="radio" 
                    name="delivery" 
                    checked={deliveryMethod === 'white_glove'} 
                    onChange={() => setDeliveryMethod('white_glove')}
                    className="accent-[#d4af37]"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-sans text-sm text-[#e2e2e2] font-semibold">White Glove Concierge</span>
                    <span className="font-price text-sm text-[#d4af37] font-bold">$150</span>
                  </div>
                  <p className="text-xs text-[#d0c5af]">Hand-delivered by a dedicated specialist. Includes professional unboxing and fitting.</p>
                  <div className="mt-2 flex items-center text-[#d4af37] font-label-caps text-[11px]">
                    <span className="material-symbols-outlined text-[14px] mr-1">verified</span>
                    Premium Service
                  </div>
                </div>
              </label>

              <label 
                onClick={() => setDeliveryMethod('express')}
                className={`flex items-start p-4 border rounded cursor-pointer transition-all ${
                  deliveryMethod === 'express' 
                    ? 'border-[#d4af37] bg-[#1a1c1c]' 
                    : 'border-[#333535] bg-[#0c0f0f] hover:border-[#333535]/80'
                }`}
              >
                <div className="flex items-center h-6 mr-4 mt-0.5">
                  <input 
                    type="radio" 
                    name="delivery" 
                    checked={deliveryMethod === 'express'} 
                    onChange={() => setDeliveryMethod('express')}
                    className="accent-[#d4af37]"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-sans text-sm text-[#e2e2e2]">Secure Express Shipping</span>
                    <span className="font-price text-sm text-[#e2e2e2]">$0</span>
                  </div>
                  <p className="text-xs text-[#d0c5af]">Fully insured overnight delivery via armored courier. Signature strictly required.</p>
                </div>
              </label>
            </div>
          </section>

          <button 
            type="submit"
            className="w-full bg-[#d4af37] text-black font-label-caps text-xs py-4 rounded uppercase font-bold tracking-widest hover:bg-[#e9c349] transition-all flex justify-center items-center gap-2 shadow-lg"
          >
            <span>Continue to Payment</span>
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </button>
        </form>
      )}

      {/* Step 2: Payment & Review */}
      {currentStep === 'payment' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Payment Methods Left Column */}
          <div className="md:col-span-7 space-y-4">
            <section className="glass-panel p-6 rounded-lg border border-[#d4af37]/30 relative">
              <div className="flex items-center justify-between mb-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input 
                    type="radio" 
                    name="payment" 
                    checked={paymentMethod === 'card'} 
                    onChange={() => setPaymentMethod('card')}
                    className="accent-[#d4af37]"
                  />
                  <span className="font-headline text-base text-[#e2e2e2]">Credit / Debit Card</span>
                </label>
                <span className="material-symbols-outlined text-xl text-[#d0c5af]">credit_card</span>
              </div>

              {paymentMethod === 'card' && (
                <div className="space-y-4 pt-2">
                  <div>
                    <input 
                      type="text" 
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="Cardholder Name"
                      className="w-full bg-transparent border-b border-[#333535] focus:border-[#d4af37] text-[#e2e2e2] text-sm py-2 focus:outline-none"
                    />
                  </div>
                  <div>
                    <input 
                      type="text" 
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="Card Number"
                      className="w-full bg-transparent border-b border-[#333535] focus:border-[#d4af37] text-[#e2e2e2] text-sm font-price tracking-widest py-2 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="MM/YY"
                      className="w-full bg-transparent border-b border-[#333535] focus:border-[#d4af37] text-[#e2e2e2] text-sm py-2 text-center focus:outline-none"
                    />
                    <input 
                      type="password" 
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      placeholder="CVV"
                      className="w-full bg-transparent border-b border-[#333535] focus:border-[#d4af37] text-[#e2e2e2] text-sm py-2 text-center focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </section>

            <section 
              onClick={() => setPaymentMethod('apple_pay')}
              className={`glass-panel p-5 rounded-lg border cursor-pointer transition-colors ${
                paymentMethod === 'apple_pay' ? 'border-[#d4af37]' : 'border-[#333535] hover:border-[#333535]/80'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <input type="radio" checked={paymentMethod === 'apple_pay'} onChange={() => setPaymentMethod('apple_pay')} className="accent-[#d4af37]" />
                  <span className="font-headline text-base text-[#e2e2e2]">Apple Pay</span>
                </div>
                <span className="material-symbols-outlined text-xl text-[#d0c5af]">phone_iphone</span>
              </div>
            </section>

            <section 
              onClick={() => setPaymentMethod('wire')}
              className={`glass-panel p-5 rounded-lg border cursor-pointer transition-colors ${
                paymentMethod === 'wire' ? 'border-[#d4af37]' : 'border-[#333535] hover:border-[#333535]/80'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <input type="radio" checked={paymentMethod === 'wire'} onChange={() => setPaymentMethod('wire')} className="accent-[#d4af37]" />
                  <span className="font-headline text-base text-[#e2e2e2]">Concierge Wire Transfer</span>
                </div>
                <span className="material-symbols-outlined text-xl text-[#d0c5af]">account_balance</span>
              </div>
            </section>
          </div>

          {/* Order Summary Right Column */}
          <div className="md:col-span-5">
            <div className="bg-[#1a1c1c] border border-[#333535] rounded-lg p-6 space-y-4">
              <h3 className="font-headline text-xl text-[#e2e2e2] border-b border-[#333535] pb-3">
                Order Summary
              </h3>

              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center gap-3">
                    <div className="flex items-center gap-3">
                      <img src={item.product.image} alt={item.product.name} className="w-12 h-12 rounded object-cover bg-black" />
                      <div>
                        <p className="text-xs font-medium text-[#e2e2e2] line-clamp-1">{item.product.name}</p>
                        <p className="text-[10px] text-[#d0c5af]">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-price text-xs text-[#e2e2e2]">${item.totalPrice.toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#333535] pt-3 space-y-2 text-xs text-[#d0c5af]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Secured Shipping</span>
                  <span className="text-[#f2ca50]">{shippingCost === 0 ? 'Complimentary' : `$${shippingCost}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes</span>
                  <span>Calculated at next step</span>
                </div>
              </div>

              <div className="border-t border-[#333535] pt-3 flex justify-between items-center">
                <span className="font-headline text-base text-[#e2e2e2]">Total</span>
                <span className="font-price text-xl text-[#f2ca50] font-bold">${total.toLocaleString()}</span>
              </div>

              <button 
                onClick={handlePlaceOrder}
                className="w-full bg-[#d4af37] text-black font-label-caps py-4 rounded uppercase font-bold tracking-widest hover:bg-[#e9c349] transition-all shadow-lg mt-2"
              >
                PLACE ORDER
              </button>

              <div className="text-center pt-2">
                <div className="flex items-center justify-center gap-1.5 text-[#d0c5af] text-[10px] font-label-caps uppercase">
                  <span className="material-symbols-outlined text-xs">lock</span>
                  <span>Secure Encrypted Payment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
