import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function SellJersey() {
    const navigate = useNavigate()
    const [step, setStep] = useState(1)
    const [listingData, setListingData] = useState({
        name: '',
        team: '',
        era: '',
        size: '',
        condition: '',
        price: ''
    })

    return (
        <div className="pt-32 pb-20 px-6 bg-[#fcfcfc] min-h-screen">
            <div className="container mx-auto max-w-3xl">
                <div className="mb-12">
                    <h2 className="text-4xl font-black italic uppercase tracking-tighter mb-4">LIST A <span className="text-accent underline">JERSEY</span></h2>
                    <p className="text-gray-400 font-medium">Follow our collectors guide to get your shirt verified faster.</p>
                </div>

                {/* Steps */}
                <div className="bg-white rounded-[40px] border border-gray-50 shadow-sm p-10 md:p-16">
                    {step === 1 && (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                            <h3 className="text-xl font-black mb-8 border-b border-gray-50 pb-4">01. THE BASICS</h3>
                            <div className="space-y-6">
                                <div>
                                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2">Shirt Name / Title</label>
                                    <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold outline-none ring-accent/20 focus:ring-2 transition-all" placeholder="e.g. Manchester United 1998 Home" />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2">Era</label>
                                        <select className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold outline-none transition-all">
                                            <option>1990-1999</option>
                                            <option>2000-2009</option>
                                            <option>Pre-90s</option>
                                            <option>Modern</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2">Size</label>
                                        <select className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold outline-none transition-all">
                                            <option>S</option>
                                            <option>M</option>
                                            <option>L</option>
                                            <option>XL</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => setStep(2)} className="w-full mt-10 bg-primary text-white py-6 rounded-[30px] font-black uppercase tracking-widest hover:bg-accent transition-all">Next: Condition & Photos</button>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                            <h3 className="text-xl font-black mb-8 border-b border-gray-50 pb-4">02. CONDITION & PHOTOS</h3>
                            <div className="space-y-8">
                                <div className="grid grid-cols-3 gap-4">
                                    {['Excellent', 'Mint', 'Fair'].map(cond => (
                                        <button key={cond} className="py-4 border border-gray-100 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-accent hover:bg-accent/5 transition-all">{cond}</button>
                                    ))}
                                </div>

                                <div className="border-2 border-dashed border-gray-100 rounded-[35px] p-12 text-center group hover:border-accent transition-colors cursor-pointer bg-gray-50/30">
                                    <div className="text-4xl mb-4 opacity-30 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">📸</div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Upload Shirt Photos</p>
                                    <p className="text-[9px] font-bold text-gray-300">Min 3 photos: Front, Back & Inner Tags</p>
                                </div>
                            </div>
                            <div className="flex gap-4 mt-12">
                                <button onClick={() => setStep(1)} className="bg-gray-50 text-gray-400 px-10 py-6 rounded-[30px] font-black uppercase tracking-widest hover:text-primary transition-all">Back</button>
                                <button onClick={() => setStep(3)} className="flex-1 bg-primary text-white py-6 rounded-[30px] font-black uppercase tracking-widest hover:bg-black transition-all">Final Step: Pricing</button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-500 text-center">
                            <h3 className="text-xl font-black mb-12 border-b border-gray-50 pb-4 text-left italic">03. PRICING & VISIBILITY</h3>

                            <div className="inline-flex items-end gap-2 mb-12">
                                <span className="text-4xl font-black italic">€</span>
                                <input type="text" className="text-7xl font-black tracking-tighter w-48 bg-transparent border-b-4 border-gray-100 focus:border-accent outline-none text-center" placeholder="0.00" />
                            </div>

                            <div className="bg-gray-50 p-6 rounded-3xl mb-12 text-left">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Platform Fee (12.5%)</span>
                                    <span className="text-sm font-bold">€0.00</span>
                                </div>
                                <div className="flex justify-between items-center text-primary">
                                    <span className="text-[10px] font-black uppercase tracking-widest">You'll Earn</span>
                                    <span className="text-xl font-black italic underline decoration-accent/30 decoration-4">€0.00</span>
                                </div>
                            </div>

                            <button
                                onClick={() => navigate('/marketplace')}
                                className="w-full bg-accent text-white py-6 rounded-[30px] font-black uppercase tracking-widest hover:bg-black hover:shadow-2xl hover:shadow-accent/40 shadow-xl shadow-accent/20 transition-all"
                            >
                                Submit for Verification
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default SellJersey
