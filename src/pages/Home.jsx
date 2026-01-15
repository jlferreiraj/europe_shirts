import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const jerseys = [
    {
        id: 1,
        name: "Manchester United 1998/99",
        details: "Home Shirt · Size L · Excellent",
        price: "€149,00",
        image: "/assets/vintage_jersey_1_1768502696438.png"
    },
    {
        id: 2,
        name: "Brazil 2002 World Cup",
        details: "Home Shirt · Size M · Near Mint",
        price: "€199,00",
        image: "/assets/vintage_jersey_2_1768502710990.png"
    },
    {
        id: 3,
        name: "AC Milan 1990s Home",
        details: "Home Shirt · Size L · Good Condition",
        price: "€125,00",
        image: "/assets/vintage_jersey_3_1768502728581.png"
    },
    {
        id: 4,
        name: "France 1998 Home",
        details: "Home Shirt · Size XL · Authentic",
        price: "€180,00",
        image: "/assets/vintage_jersey_4_1768502742454.png"
    }
]

function Home() {
    const { t } = useTranslation()

    return (
        <div>
            {/* Hero Section */}
            <section className="relative pt-44 pb-32 px-6 overflow-hidden">
                <div className="absolute inset-0 bg-primary z-0">
                    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                </div>

                <div className="container mx-auto relative z-10">
                    <div className="max-w-4xl">
                        <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 px-4 py-2 rounded-full mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
                            <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
                            <span className="text-accent text-[10px] font-black uppercase tracking-widest italic">Live in Europe</span>
                        </div>
                        <h1 className="text-7xl md:text-9xl font-black text-white leading-[0.8] mb-12 tracking-tighter italic">
                            {t('hero.title1')}<br />
                            <span className="text-accent underline decoration-8 decoration-white/10">{t('hero.title2')}</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-white/50 font-medium mb-12 max-w-2xl leading-relaxed">
                            {t('hero.subtitle')}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6">
                            <Link to="/marketplace" className="bg-accent text-white px-12 py-6 rounded-[35px] text-lg font-black uppercase tracking-widest hover:bg-white hover:text-primary hover:shadow-2xl hover:shadow-accent/40 transition-all duration-500 text-center">
                                {t('hero.cta')}
                            </Link>
                            <button className="w-full sm:w-auto border-2 border-white/20 text-white px-12 py-6 rounded-[35px] text-lg font-black uppercase tracking-widest hover:border-white hover:bg-white hover:text-primary transition-all duration-500 text-center">
                                How it Works
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Grid */}
            <section className="bg-white py-32 px-6 rounded-[60px] shadow-2xl shadow-gray-200/50">
                <div className="container mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div>
                            <h3 className="text-4xl font-black mb-4 tracking-tight">RECENTLY DROPPED</h3>
                            <p className="text-gray-400 font-medium text-lg leading-relaxed max-w-md">
                                Hand-picked authentic gems from our global community of collectors.
                            </p>
                        </div>
                        <Link to="/marketplace" className="bg-gray-50 hover:bg-gray-100 px-8 py-4 rounded-2xl text-[13px] font-black uppercase tracking-widest transition-colors flex items-center">
                            Explore All
                            <span className="ml-3">↗</span>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {jerseys.map((jersey) => (
                            <Link to={`/product/${jersey.id}`} key={jersey.id} className="group cursor-pointer">
                                <div className="aspect-[4/5] bg-gray-50 rounded-[40px] overflow-hidden mb-8 relative border border-gray-100">
                                    <div className="absolute top-6 left-6 z-10">
                                        <span className="bg-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm border border-gray-100">
                                            100% Genuine
                                        </span>
                                    </div>
                                    <img
                                        src={jersey.image}
                                        alt={jersey.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                </div>
                                <div className="px-2">
                                    <h4 className="font-black text-xl mb-1 tracking-tight group-hover:text-accent transition-colors">{jersey.name}</h4>
                                    <p className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-4">{jersey.details}</p>
                                    <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                                        <span className="text-2xl font-black">{jersey.price}</span>
                                        <div className="bg-primary text-white p-3 rounded-2xl group-hover:bg-accent transition-all duration-300">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Community Trust Section */}
            <section className="py-32 px-6">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="aspect-square bg-accent/5 rounded-[60px] overflow-hidden relative">
                            <div className="absolute inset-0 flex items-center justify-center p-12">
                                <div className="text-center">
                                    <span className="text-8xl mb-6 block">🛡️</span>
                                    <h4 className="text-3xl font-black mb-4">COMMUNITY VERIFIED</h4>
                                    <p className="text-gray-500 font-medium">Every item undergoes a multi-layer verification process by expert collectors.</p>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-12">
                            <h3 className="text-5xl font-black tracking-tight leading-[0.9]">
                                BUILT ON <br />
                                <span className="text-accent italic">TRUST</span> & KNOWLEDGE.
                            </h3>
                            <div className="space-y-8">
                                <div className="flex gap-6">
                                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-md shrink-0">
                                        <span className="text-xl">✅</span>
                                    </div>
                                    <div>
                                        <h5 className="font-black text-xl mb-2 italic">LEGIT CHECK PORTAL</h5>
                                        <p className="text-gray-500 font-medium">Upload photos and get a second opinion from the global community before buying.</p>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-md shrink-0">
                                        <span className="text-xl">🔄</span>
                                    </div>
                                    <div>
                                        <h5 className="font-black text-xl mb-2 italic">COLLECTOR SWAPS</h5>
                                        <p className="text-gray-500 font-medium">Trade jerseys safely with our integrated escrow and verification service.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
