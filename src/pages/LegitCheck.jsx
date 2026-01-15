import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'

const legitChecks = [
    {
        id: 1,
        name: "Juventus 1997/98 Away",
        status: "In Review",
        votesAuthentic: 15,
        votesFake: 2,
        images: ["/assets/vintage_jersey_1_1768502696438.png"], // Placeholder using existing assets
        submittedBy: "BianconeriFan",
        description: "Looking for a second opinion on the Kappa logo embroidery and the wash tag. Seller claims it's match-worn."
    },
    {
        id: 2,
        name: "Arsenal 2005/06 Highbury Heritage",
        status: "Verified Authentic",
        votesAuthentic: 45,
        votesFake: 0,
        images: ["/assets/vintage_jersey_3_1768502728581.png"],
        submittedBy: "GoonerCollector",
        description: "Comparing the O2 sponsor texture with my known authentic. Everything looks spot on so far."
    }
]

function LegitCheck() {
    const { t } = useTranslation()
    const [activeTab, setActiveTab] = useState('active')

    return (
        <div className="pt-32 pb-20 px-6 bg-gray-50 min-h-screen">
            <div className="container mx-auto">
                <div className="max-w-4xl">
                    <h2 className="text-6xl font-black tracking-tighter italic uppercase underline decoration-accent decoration-8 underline-offset-[12px] mb-12">{t('nav.legitCheck')}</h2>
                    <p className="text-xl text-gray-500 font-medium italic mb-12">The community-driven verification engine. Help fellow collectors and earn XP by voting on active reviews.</p>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
                    <div>
                        {/* The h2 and p tags here were replaced by the new max-w-4xl div content */}
                    </div>
                    <button className="bg-accent text-white px-8 py-4 rounded-full text-sm font-black uppercase tracking-widest hover:shadow-xl hover:shadow-accent/30 transition-all">
                        Submit Legit Check
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex gap-8 border-b border-gray-100 mb-12">
                    <button
                        onClick={() => setActiveTab('active')}
                        className={`pb-4 text-xs font-black uppercase tracking-[0.2em] transition-all relative ${activeTab === 'active' ? 'text-primary' : 'text-gray-400'}`}
                    >
                        Active Reviews
                        {activeTab === 'active' && <div className="absolute bottom-0 left-0 w-full h-1 bg-accent rounded-full"></div>}
                    </button>
                    <button
                        onClick={() => setActiveTab('verified')}
                        className={`pb-4 text-xs font-black uppercase tracking-[0.2em] transition-all relative ${activeTab === 'verified' ? 'text-primary' : 'text-gray-400'}`}
                    >
                        Verified Archives
                        {activeTab === 'verified' && <div className="absolute bottom-0 left-0 w-full h-1 bg-accent rounded-full"></div>}
                    </button>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {legitChecks.map((item) => (
                        <div key={item.id} className="bg-white rounded-[40px] overflow-hidden border border-gray-100 italic transition-all duration-500 hover:shadow-2xl hover:shadow-gray-200">
                            <div className="aspect-video bg-gray-50 relative">
                                <img
                                    src={item.images[0]}
                                    alt={item.name}
                                    className="w-full h-full object-cover opacity-80"
                                />
                                <div className="absolute top-6 left-6">
                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm border ${item.status === 'Verified Authentic' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-orange-50 text-orange-600 border-orange-100'
                                        }`}>
                                        {item.status}
                                    </span>
                                </div>
                            </div>

                            <div className="p-8">
                                <h4 className="font-black text-xl mb-4 tracking-tight uppercase italic">{item.name}</h4>
                                <p className="text-gray-400 text-sm font-medium mb-8 line-clamp-2 leading-relaxed">
                                    "{item.description}"
                                </p>

                                <div className="space-y-6">
                                    <div className="flex justify-between items-end">
                                        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Community Confidence</div>
                                        <div className="text-lg font-black">{Math.round((item.votesAuthentic / (item.votesAuthentic + item.votesFake)) * 100)}% Authentic</div>
                                    </div>

                                    {/* Progress bar */}
                                    <div className="h-3 bg-gray-50 rounded-full overflow-hidden flex">
                                        <div
                                            className="h-full bg-green-500 transition-all duration-1000"
                                            style={{ width: `${(item.votesAuthentic / (item.votesAuthentic + item.votesFake)) * 100}%` }}
                                        ></div>
                                        <div
                                            className="h-full bg-red-500 transition-all duration-1000"
                                            style={{ width: `${(item.votesFake / (item.votesAuthentic + item.votesFake)) * 100}%` }}
                                        ></div>
                                    </div>

                                    <div className="flex gap-4 pt-4">
                                        <button className="flex-1 bg-gray-50 hover:bg-green-50 hover:text-green-600 border border-gray-100 hover:border-green-200 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
                                            Looks Legit ({item.votesAuthentic})
                                        </button>
                                        <button className="flex-1 bg-gray-50 hover:bg-red-50 hover:text-red-600 border border-gray-100 hover:border-red-200 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
                                            Looks Fake ({item.votesFake})
                                        </button>
                                    </div>
                                </div>

                                <div className="mt-8 pt-8 border-t border-gray-50 flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                                    <span>By {item.submittedBy}</span>
                                    <button className="text-accent underline">View Details</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default LegitCheck
