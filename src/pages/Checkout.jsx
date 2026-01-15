import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Checkout() {
    const navigate = useNavigate()
    const [step, setStep] = useState(1)
    const [isProcessing, setIsProcessing] = useState(false)

    const handlePayment = () => {
        setIsProcessing(true)
        setTimeout(() => {
            setIsProcessing(false)
            setStep(3)
        }, 2500)
    }

    return (
        <div className="pt-32 pb-20 px-6 bg-gray-50 min-h-screen">
            <div className="container mx-auto max-w-5xl">
                <div className="flex flex-col lg:flex-row gap-12">

                    {/* Progress & Form */}
                    <div className="flex-1 space-y-8">
                        <div className="flex items-center gap-4 mb-12">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${step >= 1 ? 'bg-primary text-white' : 'bg-gray-200'}`}>1</div>
                            <div className="h-px bg-gray-200 flex-1"></div>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${step >= 2 ? 'bg-primary text-white' : 'bg-gray-200'}`}>2</div>
                            <div className="h-px bg-gray-200 flex-1"></div>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${step >= 3 ? 'bg-primary text-white' : 'bg-gray-200'}`}>3</div>
                        </div>

                        {step === 1 && (
                            <div className="bg-white rounded-[40px] p-10 shadow-sm border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <h3 className="text-2xl font-black mb-8 italic uppercase tracking-tight">Shipping Information</h3>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="col-span-2 md:col-span-1">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2 px-2">First Name</label>
                                        <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="John" />
                                    </div>
                                    <div className="col-span-2 md:col-span-1">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2 px-2">Last Name</label>
                                        <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="Doe" />
                                    </div>
                                    <div className="col-span-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2 px-2">Address</label>
                                        <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="123 Football Lane" />
                                    </div>
                                    <div className="col-span-2 md:col-span-1">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2 px-2">City</label>
                                        <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="London" />
                                    </div>
                                    <div className="col-span-2 md:col-span-1">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2 px-2">Postal Code</label>
                                        <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="E1 6AN" />
                                    </div>
                                </div>
                                <button onClick={() => setStep(2)} className="w-full mt-10 bg-primary text-white py-5 rounded-[30px] font-black uppercase tracking-widest hover:bg-black transition-all">Proceed to Payment</button>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="bg-white rounded-[40px] p-10 shadow-sm border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex justify-between items-center mb-10">
                                    <h3 className="text-2xl font-black italic uppercase tracking-tight">Payment Method</h3>
                                    <div className="flex gap-2">
                                        <div className="w-10 h-6 bg-gray-100 rounded flex items-center justify-center font-bold text-[8px] text-gray-400 uppercase">Visa</div>
                                        <div className="w-10 h-6 bg-gray-100 rounded flex items-center justify-center font-bold text-[8px] text-gray-400 uppercase">Mc</div>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="bg-accent/5 border border-accent/20 p-4 rounded-2xl flex items-center gap-4 mb-6">
                                        <span className="text-xl">🛡️</span>
                                        <p className="text-[11px] font-bold text-accent uppercase tracking-widest leading-relaxed">
                                            Funds are held in escrow until you verify the shirt's authenticity.
                                        </p>
                                    </div>

                                    <div>
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2 px-2">Card Number</label>
                                        <div className="relative">
                                            <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="**** **** **** 4242" />
                                            <span className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300">🔒</span>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2 px-2">Expiry Date</label>
                                            <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="MM / YY" />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2 px-2">CVC</label>
                                            <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="***" />
                                        </div>
                                    </div>
                                </div>

                                <button
                                    disabled={isProcessing}
                                    onClick={handlePayment}
                                    className={`w-full mt-12 py-5 rounded-[30px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${isProcessing ? 'bg-gray-200 text-gray-400 animate-pulse' : 'bg-accent text-white hover:bg-black hover:shadow-2xl hover:shadow-accent/40'
                                        }`}
                                >
                                    {isProcessing ? 'Securing Transaction...' : 'Pay €162.50 Now'}
                                </button>
                                <button onClick={() => setStep(1)} className="w-full mt-4 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-colors">← Back to shipping</button>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="bg-white rounded-[40px] p-16 shadow-2xl shadow-green-500/10 border border-green-50 text-center animate-in zoom-in-95 duration-700">
                                <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white text-5xl mx-auto mb-10 shadow-xl shadow-green-500/30">✓</div>
                                <h3 className="text-3xl font-black italic uppercase tracking-tight mb-4 text-primary">Order Confirmed!</h3>
                                <p className="text-gray-400 font-medium mb-10 leading-relaxed max-w-sm mx-auto">
                                    Your payment is safely held in escrow. RedDevil99 has been notified to ship your kit.
                                </p>
                                <div className="flex flex-col gap-4">
                                    <button onClick={() => navigate('/marketplace')} className="bg-primary text-white py-5 rounded-[30px] font-black uppercase tracking-widest hover:bg-accent transition-all">Back to Marketplace</button>
                                    <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-colors">View Order Status</button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Checkout Sidebar (Summary) */}
                    <div className="w-full lg:w-[380px] space-y-8">
                        <div className="bg-white rounded-[40px] p-10 shadow-sm border border-gray-100">
                            <h4 className="text-[11px] font-black uppercase tracking-widest text-gray-400 mb-8 pb-4 border-b border-gray-50 italic">Order Summary</h4>

                            <div className="flex gap-6 mb-8 group">
                                <div className="w-24 h-24 bg-gray-100 rounded-[25px] overflow-hidden group-hover:scale-105 transition-transform duration-500">
                                    <img src="/assets/vintage_jersey_1_1768502696438.png" className="w-full h-full object-cover" alt="Product" />
                                </div>
                                <div className="flex flex-col justify-center">
                                    <h5 className="font-black text-xs uppercase italic tracking-tight mb-1">Man Utd 1998/99</h5>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Size L · Home</p>
                                    <p className="font-black text-accent">€149.00</p>
                                </div>
                            </div>

                            <div className="space-y-4 pt-6 border-t border-gray-50 mb-8">
                                <div className="flex justify-between text-sm font-bold text-gray-400 uppercase tracking-widest">
                                    <span className="text-[10px]">Subtotal</span>
                                    <span className="text-primary">€149.00</span>
                                </div>
                                <div className="flex justify-between text-sm font-bold text-gray-400 uppercase tracking-widest">
                                    <span className="text-[10px]">Shipping</span>
                                    <span className="text-primary">€8.50</span>
                                </div>
                                <div className="flex justify-between text-sm font-bold text-accent uppercase tracking-widest">
                                    <span className="text-[10px]">Protection Fee</span>
                                    <span className="font-black">€5.00</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-end pt-6 border-t border-primary/10">
                                <span className="text-[10px] font-black uppercase tracking-widest text-primary">Total Amount</span>
                                <span className="text-3xl font-black italic text-primary">€162.50</span>
                            </div>
                        </div>

                        <div className="bg-primary text-white p-10 rounded-[40px] shadow-2xl shadow-primary/20">
                            <h5 className="font-black uppercase tracking-widest text-[10px] mb-6 decoration-accent/50 underline italic">Security Note</h5>
                            <p className="text-[11px] font-medium leading-relaxed text-white/70">
                                EurShirt uses 256-bit encryption. Your seller only gets paid after you confirm the item matches the description.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Checkout
