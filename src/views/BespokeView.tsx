import React, { useState } from 'react';

interface BespokeViewProps {
  initialTab?: 'quote' | 'viewing';
}

export const BespokeView: React.FC<BespokeViewProps> = ({ initialTab = 'quote' }) => {
  const [activeTab, setActiveTab] = useState<'quote' | 'viewing'>(initialTab);
  
  // Form States
  const [metal, setMetal] = useState<string>('18K Yellow Gold');
  const [budget, setBudget] = useState<string>('');
  const [vision, setVision] = useState<string>('');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const [date, setDate] = useState<string>('2026-10-24');
  const [time, setTime] = useState<string>('14:00');
  const [timezone, setTimezone] = useState<string>('EST - Eastern Standard Time');
  const [channel, setChannel] = useState<'video' | 'whatsapp' | 'zoom'>('video');

  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFileName(e.target.files[0].name);
    }
  };

  const handleRequestQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedMessage("Thank you. Your bespoke custom quote request has been received by our Master Jeweler. A specialist will reach out within 24 hours.");
  };

  const handleScheduleViewing = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedMessage(`Your Virtual Viewing appointment is confirmed for ${date} at ${time} (${timezone}) via ${channel.toUpperCase()}. A calendar invitation has been sent.`);
  };

  return (
    <div className="max-w-4xl mx-auto px-5 md:px-10 py-8 pb-32">
      {/* Page Header */}
      <div className="text-center mb-10">
        <span className="font-label-caps text-xs text-[#f2ca50] uppercase tracking-[0.2em] mb-2 block">
          Private Atelier Services
        </span>
        <h2 className="font-headline text-3xl md:text-5xl text-[#e2e2e2] mb-3">
          Bespoke Services
        </h2>
        <p className="font-sans text-sm md:text-base text-[#d0c5af] max-w-xl mx-auto">
          Elevate your vision with our master craftsmen or consult with a specialist.
        </p>
      </div>

      {/* Tabs Navigation */}
      <div className="flex justify-center mb-8 border-b border-[#333535]">
        <button 
          onClick={() => { setActiveTab('quote'); setSubmittedMessage(null); }}
          className={`px-6 py-3 font-label-caps text-xs tracking-widest border-b-2 transition-all ${
            activeTab === 'quote' 
              ? 'border-[#f2ca50] text-[#f2ca50] font-bold' 
              : 'border-transparent text-[#d0c5af] hover:text-[#e2e2e2]'
          }`}
        >
          CUSTOM QUOTE
        </button>
        <button 
          onClick={() => { setActiveTab('viewing'); setSubmittedMessage(null); }}
          className={`px-6 py-3 font-label-caps text-xs tracking-widest border-b-2 transition-all ${
            activeTab === 'viewing' 
              ? 'border-[#f2ca50] text-[#f2ca50] font-bold' 
              : 'border-transparent text-[#d0c5af] hover:text-[#e2e2e2]'
          }`}
        >
          VIRTUAL VIEWING
        </button>
      </div>

      {/* Success Modal Notification */}
      {submittedMessage && (
        <div className="mb-8 p-6 bg-[#0D0D0D] border border-[#f2ca50] rounded-xl text-center shadow-[0_0_30px_rgba(212,175,55,0.15)] animate-fade-in">
          <span className="material-symbols-outlined text-4xl text-[#f2ca50] mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>
            check_circle
          </span>
          <h3 className="font-headline text-xl text-[#e2e2e2] mb-2">Request Confirmed</h3>
          <p className="text-xs text-[#d0c5af] leading-relaxed mb-4 max-w-md mx-auto">{submittedMessage}</p>
          <button 
            onClick={() => setSubmittedMessage(null)}
            className="bg-[#d4af37] text-black px-6 py-2 rounded font-label-caps text-xs uppercase font-bold"
          >
            Done
          </button>
        </div>
      )}

      {/* Tab A: Custom Quote */}
      {activeTab === 'quote' && !submittedMessage && (
        <section className="glass-panel rounded-xl p-6 md:p-10 border border-[#333535]">
          <form onSubmit={handleRequestQuote} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Metal Preference */}
              <div className="flex flex-col gap-1.5">
                <label className="font-label-caps text-xs text-[#d0c5af] uppercase tracking-wider">
                  Metal Preference
                </label>
                <div className="relative border border-[#333535] rounded bg-[#121414] p-3 focus-within:border-[#f2ca50]">
                  <select 
                    value={metal}
                    onChange={(e) => setMetal(e.target.value)}
                    className="w-full bg-transparent text-[#e2e2e2] font-sans text-sm focus:outline-none appearance-none cursor-pointer pr-8"
                  >
                    <option className="bg-[#121414] text-[#e2e2e2]">18K Yellow Gold</option>
                    <option className="bg-[#121414] text-[#e2e2e2]">18K White Gold</option>
                    <option className="bg-[#121414] text-[#e2e2e2]">18K Rose Gold</option>
                    <option className="bg-[#121414] text-[#e2e2e2]">Platinum</option>
                    <option className="bg-[#121414] text-[#e2e2e2]">Aerospace Titanium & Gold</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[#d0c5af] pointer-events-none">
                    expand_more
                  </span>
                </div>
              </div>

              {/* Estimated Budget */}
              <div className="flex flex-col gap-1.5">
                <label className="font-label-caps text-xs text-[#d0c5af] uppercase tracking-wider">
                  Estimated Budget (USD)
                </label>
                <div className="border border-[#333535] rounded bg-[#121414] p-3 focus-within:border-[#f2ca50]">
                  <input 
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="e.g., 5,000 - 10,000"
                    className="w-full bg-transparent text-[#e2e2e2] font-sans text-sm focus:outline-none placeholder-[#d0c5af]/40"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Design Vision */}
            <div className="flex flex-col gap-1.5">
              <label className="font-label-caps text-xs text-[#d0c5af] uppercase tracking-wider">
                Design Vision
              </label>
              <div className="border border-[#333535] rounded bg-[#121414] p-3 focus-within:border-[#f2ca50]">
                <textarea 
                  rows={4}
                  value={vision}
                  onChange={(e) => setVision(e.target.value)}
                  placeholder="Describe your dream piece in detail (gemstones, engraving, dimensions)..."
                  className="w-full bg-transparent text-[#e2e2e2] font-sans text-sm focus:outline-none placeholder-[#d0c5af]/40 resize-none"
                  required
                />
              </div>
            </div>

            {/* File Upload Trigger */}
            <label className="flex flex-col gap-1 items-center border border-dashed border-[#333535] rounded-lg p-6 text-center cursor-pointer hover:border-[#f2ca50]/60 transition-colors bg-[#1a1c1c]/50">
              <input type="file" onChange={handleFileUpload} accept="image/*" className="hidden" />
              <span className="material-symbols-outlined text-4xl text-[#f2ca50] mb-1">
                cloud_upload
              </span>
              <p className="font-sans text-sm text-[#e2e2e2] font-medium">
                {uploadedFileName ? `Attached: ${uploadedFileName}` : 'Upload Reference Images'}
              </p>
              <p className="font-label-caps text-[11px] text-[#d0c5af]">
                PNG, JPG, HEIC up to 10MB
              </p>
            </label>

            <button 
              type="submit"
              className="mt-2 w-full bg-[#d4af37] text-black font-label-caps text-xs font-bold py-4 rounded hover:bg-[#e9c349] transition-all uppercase tracking-widest shadow-lg"
            >
              Request Quote
            </button>
          </form>
        </section>
      )}

      {/* Tab B: Virtual Viewing */}
      {activeTab === 'viewing' && !submittedMessage && (
        <section className="glass-panel rounded-xl p-6 md:p-10 border border-[#333535]">
          <form onSubmit={handleScheduleViewing} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Date */}
              <div className="flex flex-col gap-1.5">
                <label className="font-label-caps text-xs text-[#d0c5af] uppercase tracking-wider">
                  Select Date
                </label>
                <div className="border border-[#333535] rounded bg-[#121414] p-3 focus-within:border-[#f2ca50]">
                  <input 
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-transparent text-[#e2e2e2] font-sans text-sm focus:outline-none [color-scheme:dark]"
                    required
                  />
                </div>
              </div>

              {/* Time */}
              <div className="flex flex-col gap-1.5">
                <label className="font-label-caps text-xs text-[#d0c5af] uppercase tracking-wider">
                  Select Time
                </label>
                <div className="border border-[#333535] rounded bg-[#121414] p-3 focus-within:border-[#f2ca50]">
                  <input 
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-transparent text-[#e2e2e2] font-sans text-sm focus:outline-none [color-scheme:dark]"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Time Zone */}
            <div className="flex flex-col gap-1.5">
              <label className="font-label-caps text-xs text-[#d0c5af] uppercase tracking-wider">
                Time Zone
              </label>
              <div className="relative border border-[#333535] rounded bg-[#121414] p-3 focus-within:border-[#f2ca50]">
                <select 
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full bg-transparent text-[#e2e2e2] font-sans text-sm focus:outline-none appearance-none cursor-pointer pr-8"
                >
                  <option className="bg-[#121414] text-[#e2e2e2]">GMT - Greenwich Mean Time</option>
                  <option className="bg-[#121414] text-[#e2e2e2]">EST - Eastern Standard Time</option>
                  <option className="bg-[#121414] text-[#e2e2e2]">PST - Pacific Standard Time</option>
                  <option className="bg-[#121414] text-[#e2e2e2]">CET - Central European Time</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[#d0c5af] pointer-events-none">
                  public
                </span>
              </div>
            </div>

            {/* Contact Channel */}
            <div className="flex flex-col gap-1.5">
              <label className="font-label-caps text-xs text-[#d0c5af] uppercase tracking-wider">
                Preferred Consultation Channel
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'video', label: 'Video Call', icon: 'videocam' },
                  { id: 'whatsapp', label: 'WhatsApp', icon: 'chat' },
                  { id: 'zoom', label: 'Zoom', icon: 'co_present' }
                ].map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setChannel(ch.id as any)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-lg border text-center transition-all ${
                      channel === ch.id
                        ? 'border-[#f2ca50] bg-[#f2ca50]/10 text-[#f2ca50]'
                        : 'border-[#333535] bg-[#121414] text-[#d0c5af] hover:border-[#f2ca50]/40'
                    }`}
                  >
                    <span className="material-symbols-outlined text-2xl">{ch.icon}</span>
                    <span className="font-label-caps text-[11px] uppercase">{ch.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button 
              type="submit"
              className="mt-2 w-full bg-transparent border border-[#d4af37] text-[#e2e2e2] font-label-caps text-xs font-bold py-4 rounded hover:bg-[#d4af37] hover:text-black transition-all uppercase tracking-widest"
            >
              Schedule Appointment
            </button>
          </form>
        </section>
      )}
    </div>
  );
};
