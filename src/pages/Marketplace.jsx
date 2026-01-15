import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'

const jerseys = [
    {
        id: 1,
        name: "Manchester United 1998/99",
        details: "Home Shirt · Size L · Excellent",
        price: "€149,00",
        team: "Manchester United",
        era: "1990s",
        size: "L",
        image: "/assets/vintage_jersey_1_1768502696438.png",
        verificationStatus: "Verified"
    },
    {
        id: 2,
        name: "Brazil 2002 World Cup",
        details: "Home Shirt · Size M · Near Mint",
        price: "€199,00",
        team: "Brazil",
        era: "2000s",
        size: "M",
        image: "/assets/vintage_jersey_2_1768502710990.png",
        verificationStatus: "Verified"
    },
    {
        id: 3,
        name: "AC Milan 1990s Home",
        details: "Home Shirt · Size L · Good Condition",
        price: "€125,00",
        team: "AC Milan",
        era: "1990s",
        size: "L",
        image: "/assets/vintage_jersey_3_1768502728581.png",
        verificationStatus: "In Review"
    },
    {
        id: 4,
        name: "France 1998 Home",
        details: "Home Shirt · Size XL · Authentic",
        price: "€180,00",
        team: "France",
        era: "1990s",
        size: "XL",
        image: "/assets/vintage_jersey_4_1768502742454.png",
        verificationStatus: "Verified"
    }
]

function Marketplace() {
    const { t } = useTranslation()
    const [searchQuery, setSearchQuery] = useState('')
    const [activeFilter, setActiveFilter] = useState(t('marketplace.all'))
    const eras = [t('marketplace.all'), '1990s', '2000s', 'Pre-90s', 'Modern']

    const filteredJerseys = jerseys.filter(j => {
        const matchesSearch = j.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            j.team.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesEra = activeFilter === t('marketplace.all') || j.era === activeFilter
        return matchesSearch && matchesEra
    })

    return (
        <div className="pt-32 pb-20 px-6 bg-gray-50 min-h-screen">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-black tracking-tighter italic uppercase underline decoration-accent decoration-4 md:decoration-8 underline-offset-[8px] md:underline-offset-[12px] mb-8">{t('marketplace.title')}</h2>
                        <div className="flex gap-2 md:gap-3 overflow-x-auto pb-4 no-scrollbar w-screen -ml-6 px-6 md:w-auto md:ml-0 md:px-0">
                            {eras.map(era => (
                                <button
                                    onClick={() => setActiveFilter(era)}
                                    className={`px-6 md:px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 whitespace-nowrap ${activeFilter === era ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'bg-white text-gray-400 hover:text-primary border border-gray-100'}`}
                                    key={era}
                                >
                                    {era}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="w-full md:w-96 relative group">
                        <input
                            type="text"
                            placeholder={t('marketplace.search')}
                            className="w-full bg-white border border-gray-100 rounded-[30px] px-10 py-5 text-sm font-bold shadow-sm focus:ring-4 focus:ring-accent/10 outline-none transition-all group-hover:border-accent italic"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20">🔍</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
                    {filteredJerseys.map((jersey) => (
                        <Link to={`/product/${jersey.id}`} key={jersey.id} className="group cursor-pointer">
                            <div className="bg-white rounded-[50px] overflow-hidden shadow-sm border border-gray-50 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-700 relative">
                                <div className="aspect-[4/5] overflow-hidden bg-gray-100">
                                    <img
                                        src={jersey.image}
                                        alt={jersey.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                    />
                                </div>
                                <div className="absolute top-6 left-6">
                                    <span className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest backdrop-blur-md border ${(jersey.verificationStatus || '').includes('Verified') ? 'bg-green-500/10 border-green-500/20 text-green-600' : 'bg-accent/10 border-accent/20 text-accent'}`}>
                                        {jersey.verificationStatus || 'In Review'}
                                    </span>
                                </div>
                                <div className="p-8">
                                    <h4 className="font-black text-lg italic uppercase tracking-tighter mb-1 line-clamp-1 group-hover:text-accent transition-colors">{jersey.name}</h4>
                                    <div className="flex justify-between items-center">
                                        <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest italic">{jersey.era} · {jersey.size}</p>
                                        <div className="font-black text-lg text-primary">{jersey.price}</div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {filteredJerseys.length === 0 && (
                    <div className="text-center py-44">
                        <div className="text-4xl md:text-6xl mb-8 opacity-20 italic font-black">No Results.</div>
                        <p className="text-gray-400 font-medium px-6">{t('marketplace.noResults')}</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Marketplace
