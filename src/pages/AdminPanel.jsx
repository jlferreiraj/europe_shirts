import React, { useState } from 'react'

const stats = [
    { label: 'Total Revenue', value: '€24,500', trend: '+12%', color: 'text-green-600' },
    { label: 'Avg. Commission', value: '12.5%', trend: 'Stable', color: 'text-blue-600' },
    { label: 'Pending Mediations', value: '8', trend: '-2', color: 'text-orange-600' },
    { label: 'Flagged Listings', value: '14', trend: '+5', color: 'text-red-600' }
]

const recentTransactions = [
    { id: 'TX9021', seller: 'RedDevil99', buyer: 'VintageLover', amount: '€149.00', commission: '€18.62', status: 'Completed' },
    { id: 'TX9022', seller: 'SambaCollector', buyer: 'JerseyKing', amount: '€199.00', commission: '€24.87', status: 'In Mediation' }
]

const moderationQueue = [
    { id: 1, item: 'Real Madrid 2002 Home', reporter: 'UserX', reason: 'Possible Counterfeit', date: '2 hours ago' },
    { id: 2, item: 'Barcelona 1992 Away', reporter: 'System', reason: 'Unclear Photos', date: '5 hours ago' }
]

const topEras = [
    { era: '1990s', demand: '94%', growth: '+15%', color: 'bg-accent' },
    { era: '1980s', demand: '82%', growth: '+5%', color: 'bg-blue-500' },
    { era: '2000s', demand: '76%', growth: '+22%', color: 'bg-green-500' }
]

function AdminPanel() {
    const [activeTab, setActiveTab] = useState('dashboard')

    return (
        <div className="pt-32 pb-20 px-6 bg-[#fcfcfc] min-h-screen font-sans">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
                    <div>
                        <h2 className="text-5xl font-black tracking-tighter uppercase italic leading-none mb-2">ADMIN<span className="text-accent underline">COMMAND</span></h2>
                        <p className="text-gray-400 font-bold uppercase tracking-[0.3em] text-[10px]">EurShirt Operations & Governance</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="bg-white px-8 py-4 rounded-[20px] border border-gray-100 text-[11px] font-black uppercase tracking-widest hover:shadow-lg transition-all">Audit Logs</button>
                        <button className="bg-primary text-white px-8 py-4 rounded-[20px] text-[11px] font-black uppercase tracking-widest hover:bg-accent hover:shadow-xl hover:shadow-accent/30 transition-all">System Config</button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {stats.map((stat, i) => (
                        <div key={i} className="bg-white p-10 rounded-[40px] border border-gray-50 shadow-sm relative overflow-hidden group hover:shadow-xl transition-all duration-500">
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <div className="w-20 h-20 bg-primary rounded-full"></div>
                            </div>
                            <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">{stat.label}</p>
                            <div className="flex justify-between items-end relative z-10">
                                <h3 className={`text-4xl font-black tracking-tight ${stat.color}`}>{stat.value}</h3>
                                <span className="text-[10px] font-black bg-gray-50 px-3 py-1.5 rounded-full text-gray-500 border border-gray-100">{stat.trend}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Main Content Area (8 cols) */}
                    <div className="lg:col-span-8 space-y-12">

                        {/* Market Trends (NEW) */}
                        <div className="bg-white rounded-[50px] border border-gray-50 p-12 shadow-sm">
                            <div className="flex justify-between items-end mb-12">
                                <div>
                                    <h4 className="text-2xl font-black tracking-tight mb-2 uppercase italic">Market Trends</h4>
                                    <p className="text-gray-400 font-medium">Era-based demand and inventory rotation.</p>
                                </div>
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 bg-accent rounded-full"></div>
                                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {topEras.map((era, i) => (
                                    <div key={i} className="p-8 bg-gray-50/50 rounded-[35px] border border-gray-50">
                                        <div className="flex justify-between items-start mb-6">
                                            <span className="text-xs font-black uppercase tracking-widest text-gray-400">{era.era}</span>
                                            <span className="text-xs font-black text-green-500">{era.growth}</span>
                                        </div>
                                        <div className="text-3xl font-black mb-4">{era.demand}</div>
                                        <div className="h-1.5 w-full bg-white rounded-full overflow-hidden">
                                            <div className={`h-full ${era.color}`} style={{ width: era.demand }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Financial Overview */}
                        <div className="bg-white rounded-[50px] border border-gray-50 p-12 shadow-sm">
                            <div className="flex justify-between items-center mb-10">
                                <h4 className="text-2xl font-black tracking-tight uppercase italic">Platform Commissions</h4>
                                <button className="text-[11px] font-black uppercase tracking-widest text-accent hover:underline">View All Payouts</button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">
                                            <th className="pb-8">Order ID</th>
                                            <th className="pb-8">Stakeholders</th>
                                            <th className="pb-8">Gross</th>
                                            <th className="pb-8">Net Commission</th>
                                            <th className="pb-8">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {recentTransactions.map(tx => (
                                            <tr key={tx.id} className="border-b border-gray-50/50 hover:bg-gray-50/50 transition-colors">
                                                <td className="py-8 font-black text-primary uppercase tracking-tighter">{tx.id}</td>
                                                <td className="py-8">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-[10px] font-black">S</div>
                                                        <div className="flex flex-col">
                                                            <span className="font-bold text-gray-900">{tx.seller}</span>
                                                            <span className="text-[9px] text-gray-400 font-black uppercase tracking-widest">To: {tx.buyer}</span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-8 font-black">{tx.amount}</td>
                                                <td className="py-8">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-black text-accent">{tx.commission}</span>
                                                        <span className="text-[9px] font-bold text-gray-300">(12.5%)</span>
                                                    </div>
                                                </td>
                                                <td className="py-8">
                                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${tx.status === 'Completed' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-orange-50 text-orange-600 border border-orange-100'
                                                        }`}>
                                                        {tx.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Area (4 cols) */}
                    <div className="lg:col-span-4 space-y-12">

                        {/* Dispute Resolution (ENHANCED) */}
                        <div className="bg-white rounded-[50px] border border-gray-50 p-10 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 -mr-16 -mt-16 rounded-full"></div>
                            <h4 className="text-xl font-black mb-8 tracking-tight uppercase italic border-b border-gray-50 pb-6">Dispute Hub</h4>
                            <div className="space-y-8">
                                <div className="p-8 bg-red-50/30 border border-red-100 rounded-[40px] relative group hover:bg-red-50/50 transition-all">
                                    <div className="flex flex-col gap-6">
                                        <div className="flex justify-between items-start">
                                            <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-[9px] font-black uppercase tracking-widest">High Priority</span>
                                            <span className="text-[10px] font-bold text-red-900/40">ID: #8812</span>
                                        </div>
                                        <div>
                                            <h5 className="font-black text-lg text-red-900 mb-1 italic">Condition Mismatch</h5>
                                            <p className="text-red-700/60 text-[11px] font-bold uppercase tracking-widest leading-relaxed">
                                                Buyer claims "Excellent" shirt arrived with stains.
                                            </p>
                                        </div>
                                        <div className="flex gap-2">
                                            <button className="flex-1 bg-red-900 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:shadow-lg hover:shadow-red-900/20 transition-all">Moderate</button>
                                            <button className="bg-white border border-red-100 text-red-900 px-4 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-all">Logs</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <button className="w-full mt-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-primary transition-colors italic">View Mediation Archive →</button>
                        </div>

                        {/* Moderation Queue */}
                        <div className="bg-white rounded-[50px] border border-gray-50 p-10 shadow-sm">
                            <h4 className="text-xl font-black mb-10 tracking-tight uppercase italic border-b border-gray-50 pb-6">Flagging Queue</h4>
                            <div className="space-y-8">
                                {moderationQueue.map(item => (
                                    <div key={item.id} className="group relative">
                                        <div className="flex justify-between items-start mb-3">
                                            <h6 className="font-black text-sm tracking-tight group-hover:text-accent transition-colors uppercase italic">{item.item}</h6>
                                            <span className="px-2 py-0.5 bg-gray-50 text-[8px] font-black text-gray-400 rounded-md">{item.date}</span>
                                        </div>
                                        <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mb-6">{item.reason}</p>
                                        <div className="flex gap-4">
                                            <button className="text-[10px] font-black uppercase tracking-[0.15em] text-accent hover:underline">Verify</button>
                                            <button className="text-[10px] font-black uppercase tracking-[0.15em] text-gray-300 hover:text-primary transition-colors">Dismiss</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* User Reputation (NEW) */}
                        <div className="bg-primary text-white rounded-[50px] p-10 shadow-2xl shadow-primary/30 relative overflow-hidden">
                            <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/5 -mb-24 -mr-24 rounded-full"></div>
                            <h4 className="text-xl font-black mb-8 italic tracking-tight uppercase border-b border-white/10 pb-6">Trust Governance</h4>
                            <div className="space-y-8 relative z-10">
                                <div>
                                    <div className="flex justify-between mb-3 text-[10px] font-black uppercase tracking-widest text-white/40">
                                        <span>Community Trust Score</span>
                                        <span className="text-green-400">92%</span>
                                    </div>
                                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                        <div className="w-[92%] h-full bg-green-400"></div>
                                    </div>
                                </div>
                                <div className="pt-4">
                                    <h6 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-white/40">Top Verifiers</h6>
                                    <div className="flex -space-x-3">
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} className="w-10 h-10 rounded-full border-2 border-primary bg-accent/20 flex items-center justify-center text-[10px] font-black">V{i}</div>
                                        ))}
                                        <div className="w-10 h-10 rounded-full border-2 border-primary bg-white/10 flex items-center justify-center text-[10px] font-black">+12</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdminPanel
