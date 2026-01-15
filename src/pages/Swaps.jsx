import React from 'react'

const activeSwaps = [
    {
        id: 1,
        partner: 'KitCollector_UK',
        myItem: 'Ajax 1994 Home (L)',
        theirItem: 'England 2002 Away (L)',
        status: 'Proposed',
        date: '2 hours ago'
    },
    {
        id: 2,
        partner: 'ParisKits',
        myItem: 'Real Madrid 2002 Home (M)',
        theirItem: 'France 1998 Home (M) + €20',
        status: 'In Negotiation',
        date: '1 day ago'
    }
]

function Swaps() {
    return (
        <div className="pt-32 pb-20 px-6 bg-[#f8f9fa] min-h-screen">
            <div className="container mx-auto">
                <h2 className="text-4xl font-black italic uppercase tracking-tighter mb-12">THE SWAP <span className="text-accent underline decoration-4">ROOM</span></h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 space-y-8">
                        {activeSwaps.map(swap => (
                            <div key={swap.id} className="bg-white rounded-[40px] p-10 border border-gray-50 shadow-sm group hover:shadow-xl transition-all duration-500 overflow-hidden relative">
                                <div className="absolute top-0 right-0 p-8">
                                    <span className={`text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full ${swap.status === 'Proposed' ? 'bg-accent/10 text-accent' : 'bg-blue-100 text-blue-600'
                                        }`}>
                                        {swap.status}
                                    </span>
                                </div>

                                <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                                    {/* My Item */}
                                    <div className="flex-1 text-center md:text-left">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Your Offer</div>
                                        <div className="flex items-center gap-6 justify-center md:justify-start">
                                            <div className="w-20 h-20 bg-gray-100 rounded-3xl overflow-hidden shadow-sm"></div>
                                            <h4 className="text-lg font-black italic uppercase italic leading-tight">{swap.myItem}</h4>
                                        </div>
                                    </div>

                                    <div className="text-3xl opacity-20 hidden md:block">⇄</div>

                                    {/* Their Item */}
                                    <div className="flex-1 text-center md:text-right">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Their Kit</div>
                                        <div className="flex items-center gap-6 justify-center md:flex-row-reverse md:justify-start text-right">
                                            <div className="w-20 h-20 bg-gray-100 rounded-3xl overflow-hidden shadow-sm"></div>
                                            <h4 className="text-lg font-black italic uppercase italic leading-tight">{swap.theirItem}</h4>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-12 pt-10 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent"></div>
                                        <span className="text-[11px] font-black uppercase tracking-widest">Partner: {swap.partner}</span>
                                    </div>
                                    <div className="flex gap-4 w-full md:w-auto">
                                        <button className="flex-1 md:flex-none px-8 py-4 bg-gray-50 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-100 transition-all">View Chat</button>
                                        <button className="flex-1 md:flex-none px-8 py-4 bg-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all">Manage Trade</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-8">
                        <div className="bg-primary text-white p-10 rounded-[45px] shadow-2xl shadow-primary/20">
                            <h4 className="text-xl font-black italic uppercase mb-6 underline decoration-accent/50 decoration-4">Why Swap?</h4>
                            <p className="text-[11px] font-medium leading-relaxed text-white/60 mb-8">
                                Trade kits with verified collectors worldwide. Our escrow system ensures both parties ship their items before the trade is finalized.
                            </p>
                            <button className="w-full bg-accent py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-primary transition-all">How it works</button>
                        </div>

                        <div className="bg-white p-8 rounded-[40px] border border-gray-50">
                            <h4 className="text-[11px] font-black uppercase tracking-widest text-gray-400 mb-6 italic underline decoration-accent/30 decoration-2">Recent Trades</h4>
                            <div className="space-y-6">
                                {[1, 2].map(i => (
                                    <div key={i} className="flex items-center gap-4 group cursor-pointer">
                                        <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-lg">👕</div>
                                        <div>
                                            <p className="text-[11px] font-black leading-tight uppercase group-hover:text-accent transition-colors">United '98 for Milan '94</p>
                                            <span className="text-[8px] font-bold text-gray-300 uppercase tracking-widest">Completed · 2 days ago</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Swaps
