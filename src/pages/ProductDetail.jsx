import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const allJerseys = [
    {
        id: 1,
        name: "Manchester United 1998/99",
        details: "Home Shirt · Size L · Excellent",
        price: "€149,00",
        team: "Manchester United",
        era: "1990s",
        size: "L",
        condition: "Excellent (9/10)",
        brand: "Umbro",
        description: "Iconic treble-winning home shirt as worn when United famously won the Premier League, FA Cup and Champions League. This piece is in remarkable condition with sharp sponsor details and vibrant red color.",
        image: "/assets/vintage_jersey_1_1768502696438.png",
        seller: "RedDevil99",
        verificationStatus: "Verified by Community",
        votes: 42
    },
    {
        id: 2,
        name: "Brazil 2002 World Cup",
        details: "Home Shirt · Size M · Near Mint",
        price: "€199,00",
        team: "Brazil",
        era: "2000s",
        size: "M",
        condition: "Near Mint (9.5/10)",
        brand: "Nike",
        description: "The shirt worn by R9 Ronaldo during the 2002 World Cup triumph in South Korea and Japan. A true collector's holy grail featuring the unique 2002 template and internal mesh layer.",
        image: "/assets/vintage_jersey_2_1768502710990.png",
        seller: "SambaCollector",
        verificationStatus: "Verified by Community",
        votes: 58
    },
    {
        id: 3,
        name: "AC Milan 1990s Home",
        details: "Home Shirt · Size L · Good Condition",
        price: "€125,00",
        team: "AC Milan",
        era: "1990s",
        size: "L",
        condition: "Good (7/10)",
        brand: "Lotto",
        description: "Classic AC Milan home shirt from the mid-90s with the legendary Pirelli sponsor. Slight wear on the sponsor tag but the fabric remains high quality. Perfect for matchday or display.",
        image: "/assets/vintage_jersey_3_1768502728581.png",
        seller: "RossoneriVintage",
        verificationStatus: "Pending Community Review",
        votes: 12
    },
    {
        id: 4,
        name: "France 1998 Home",
        details: "Home Shirt · Size XL · Authentic",
        price: "€180,00",
        team: "France",
        era: "1990s",
        size: "XL",
        condition: "Excellent (8.5/10)",
        brand: "Adidas",
        description: "Zidane's World Cup winning home shirt. One of the most beautiful templates ever made for Les Bleus. Authentic reproduction/vintage original with official federation crest.",
        image: "/assets/vintage_jersey_4_1768502742454.png",
        seller: "ParisianKits",
        verificationStatus: "Verified by Community",
        votes: 35
    }
]

const comments = [
    {
        user: 'ClassicLover92',
        date: '2 days ago',
        text: 'Is the sponsor logo felt or heat-pressed? I know some versions had different materials.',
        sellerReply: 'It\'s the classic felt material! Very soft and in great condition.'
    }
]

function ProductDetail() {
    const { t } = useTranslation()
    const { id } = useParams()
    const jersey = allJerseys.find(j => j.id === parseInt(id))

    if (!jersey) return <div className="pt-44 text-center">Product not found.</div>

    return (
        <div className="pt-32 pb-20 px-6">
            <div className="container mx-auto">
                {/* Breadcrumbs */}
                <nav className="flex mb-12 gap-2 text-xs font-black uppercase tracking-widest text-gray-400">
                    <Link to="/" className="hover:text-primary transition-colors">{t('nav.home') || 'Home'}</Link>
                    <span>/</span>
                    <Link to="/marketplace" className="hover:text-primary transition-colors">{t('nav.marketplace')}</Link>
                    <span>/</span>
                    <span className="text-primary">{jersey.name}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Image Gallery */}
                    <div className="space-y-6">
                        <div className="aspect-[4/5] bg-white rounded-[60px] overflow-hidden border border-gray-100 shadow-xl shadow-gray-200/50 relative group">
                            <img src={jersey.image} alt={jersey.name} className="w-full h-full object-cover" />
                            <div className="absolute top-10 left-10">
                                <span className="bg-white/90 backdrop-blur-md px-6 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em] shadow-lg border border-gray-100">
                                    {jersey.verificationStatus}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col">
                        <div className="mb-10">
                            <div className="flex justify-between items-start mb-4">
                                <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase leading-none max-w-lg">{jersey.name}</h2>
                                <div className="text-3xl font-black text-accent">{jersey.price}</div>
                            </div>
                            <p className="text-gray-400 font-bold uppercase tracking-widest text-sm mb-6">{jersey.details}</p>
                            <div className="flex gap-4">
                                <div className="px-4 py-2 bg-gray-50 rounded-2xl border border-gray-100 flex items-center gap-2">
                                    <span className="text-xl">🛡️</span>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-accent italic">
                                        {t('product.communityApprovals', { count: jersey.votes })}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-10">
                            {[
                                { label: t('product.era'), value: jersey.era },
                                { label: t('product.size'), value: jersey.size },
                                { label: t('product.condition'), value: jersey.condition },
                                { label: t('product.brand'), value: jersey.brand }
                            ].map((spec, i) => (
                                <div key={i} className="bg-gray-50/50 border border-gray-100 p-6 rounded-[30px] group hover:border-accent transition-all duration-300">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">{spec.label}</p>
                                    <p className="text-xl font-black italic">{spec.value}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mb-12">
                            <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-4 italic decoration-accent decoration-2 underline underline-offset-4">{t('product.description')}</h4>
                            <p className="text-gray-500 font-medium leading-relaxed italic">
                                {jersey.description}
                            </p>
                        </div>

                        <div className="mt-auto space-y-4">
                            <Link to="/checkout" className="block text-center w-full bg-primary text-white py-6 rounded-[30px] text-lg font-black uppercase tracking-widest hover:bg-accent hover:shadow-2xl hover:shadow-accent/40 transition-all duration-300">
                                {t('product.buyNow')}
                            </Link>
                            <div className="grid grid-cols-2 gap-4">
                                <button className="border-2 border-gray-200 text-primary py-5 rounded-[30px] text-sm font-black uppercase tracking-widest hover:border-primary transition-all duration-300">
                                    {t('product.makeOffer')}
                                </button>
                                <button className="bg-blue-600 text-white py-5 rounded-[30px] text-sm font-black uppercase tracking-widest hover:bg-blue-700 transition-all duration-300">
                                    {t('product.proposeSwap')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Seller & Q&A */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mt-32 pt-20 border-t border-gray-100">
                    <div>
                        <h3 className="text-sm font-black uppercase tracking-widest mb-8 decoration-accent decoration-4 underline underline-offset-8 italic">{t('product.sellerReputation')}</h3>
                        <div className="bg-gray-50/50 rounded-[40px] p-10 border border-gray-100">
                            <div className="flex items-center gap-6 mb-10">
                                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-black italic text-xl">RD</div>
                                <div>
                                    <h4 className="font-black text-xl italic uppercase tracking-tighter">RedDevil99</h4>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-accent italic">{t('product.proCollector')}</span>
                                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 italic">London, UK</span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-6 mb-10 pb-10 border-b border-gray-100">
                                <div className="text-center">
                                    <div className="text-2xl font-black italic">99%</div>
                                    <div className="text-[8px] font-black uppercase tracking-widest text-gray-400 mt-1">{t('product.positiveFeedback')}</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-black italic">124</div>
                                    <div className="text-[8px] font-black uppercase tracking-widest text-gray-400 mt-1">{t('product.totalSales')}</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-black italic">&lt; 1h</div>
                                    <div className="text-[8px] font-black uppercase tracking-widest text-gray-400 mt-1">{t('product.responseTime')}</div>
                                </div>
                            </div>

                            <button className="w-full py-4 border-2 border-gray-200 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-primary transition-all">
                                {t('product.viewCollection')}
                            </button>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-black uppercase tracking-widest mb-8 decoration-accent decoration-4 underline underline-offset-8 italic">{t('product.qa')}</h3>
                        <div className="space-y-8">
                            {comments.map((comment, i) => (
                                <div key={i} className="group italic">
                                    <div className="flex justify-between items-center mb-4">
                                        <div className="flex items-center gap-3">
                                            <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-black uppercase italic">{comment.user[0]}</span>
                                            <span className="text-[11px] font-black uppercase tracking-widest">{comment.user}</span>
                                        </div>
                                        <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{comment.date}</span>
                                    </div>
                                    <p className="text-lg font-medium text-gray-600 mb-6 pl-11">"{comment.text}"</p>
                                    <div className="bg-white rounded-[30px] p-6 ml-11 border-l-4 border-accent shadow-sm">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-accent mb-2">SELLER REPLY</p>
                                        <p className="text-sm font-bold text-primary italic">"{comment.sellerReply}"</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-12 bg-white rounded-[35px] border border-gray-100 p-2 flex gap-4 pr-6">
                            <input
                                className="flex-1 bg-transparent border-none px-6 py-4 text-sm font-medium focus:ring-0 outline-none"
                                placeholder={t('product.askQuestion')}
                            />
                            <button className="text-[10px] font-black uppercase tracking-widest text-accent">{t('product.send')}</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDetail
