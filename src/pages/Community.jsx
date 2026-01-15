import React from 'react'

const news = [
    {
        id: 1,
        title: "How to Spot Fake 90s Umbro Shirts",
        category: "Guides",
        readTime: "5 min",
        excerpt: "The ultimate guide to verifying tags, embroidery, and sponsor textures for 90s classics.",
        author: "KitWizard"
    },
    {
        id: 2,
        title: "The Rise of Rare 2000s Asian Market Kits",
        category: "Insights",
        readTime: "8 min",
        excerpt: "Why collectors are flocking to unique regional variants from the J-League and beyond.",
        author: "SambaCollector"
    }
]

const trendingQuestions = [
    { q: "Is 'Lotto' sizing smaller than Nike from the same era?", answers: 12 },
    { q: "What's the best way to wash a sponsor-flocked 1994 shirt?", answers: 45 },
    { q: "Are reproduction kits from 'Classic Football Shirts' worth collecting?", answers: 89 }
]

function Community() {
    return (
        <div className="pt-32 pb-20 px-6 bg-[#f8f9fa] min-h-screen">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div>
                        <h2 className="text-5xl font-black tracking-tight uppercase italic mb-4 underline decoration-accent/30 decoration-8">COLLECTORS<span className="text-accent">CORE</span></h2>
                        <p className="text-gray-400 font-medium text-lg leading-relaxed max-w-xl">
                            The global knowledge base and Q&A hub for football shirt enthusiasts.
                        </p>
                    </div>
                    <button className="bg-primary text-white px-10 py-5 rounded-[25px] text-xs font-black uppercase tracking-widest hover:bg-accent transition-all shadow-xl shadow-primary/10">
                        Write a Guide
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Guides & Insights */}
                    <div className="lg:col-span-2 space-y-10">
                        <h3 className="text-xl font-black uppercase tracking-widest italic border-b border-gray-100 pb-4">Latest Insights</h3>
                        {news.map(n => (
                            <div key={n.id} className="bg-white rounded-[45px] p-10 border border-gray-50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group cursor-pointer">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="px-4 py-1.5 bg-accent/5 text-accent text-[10px] font-black uppercase tracking-widest rounded-full">{n.category}</span>
                                    <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{n.readTime} read</span>
                                </div>
                                <h4 className="text-2xl font-black mb-4 group-hover:text-accent transition-colors tracking-tight italic uppercase">{n.title}</h4>
                                <p className="text-gray-500 font-medium leading-relaxed mb-8">
                                    {n.excerpt}
                                </p>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center font-black text-[10px] italic">W</div>
                                    <span className="text-[11px] font-black uppercase tracking-widest text-primary">By {n.author}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Social / Questions Sidebar */}
                    <div className="space-y-12">
                        <div className="bg-white rounded-[45px] p-8 border border-gray-50 shadow-sm">
                            <h4 className="text-lg font-black uppercase tracking-widest mb-8 border-b border-gray-50 pb-4 italic">Trending Q&A</h4>
                            <div className="space-y-8">
                                {trendingQuestions.map((item, i) => (
                                    <div key={i} className="group cursor-pointer">
                                        <h5 className="font-bold text-sm leading-relaxed mb-2 group-hover:text-accent transition-colors">"{item.q}"</h5>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{item.answers} Answers</span>
                                            <span className="text-gray-200">·</span>
                                            <button className="text-[10px] font-black uppercase tracking-widest text-accent">Join Discuss</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full mt-10 py-4 bg-gray-50 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-colors">See All Questions →</button>
                        </div>

                        {/* Reputation Leaderboard */}
                        <div className="bg-primary text-white rounded-[45px] p-10 shadow-2xl shadow-primary/20 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 -mr-12 -mt-12 rounded-full"></div>
                            <h4 className="text-lg font-black uppercase tracking-widest mb-8 italic border-b border-white/10 pb-4">Top Collectors</h4>
                            <div className="space-y-6">
                                {[
                                    { name: 'KitWizard', xp: '12.4k', badge: '🏆' },
                                    { name: 'SambaCollector', xp: '9.8k', badge: '🥈' },
                                    { name: 'RedDevil99', xp: '8.2k', badge: '🥉' }
                                ].map((user, i) => (
                                    <div key={i} className="flex justify-between items-center bg-white/5 p-4 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer">
                                        <div className="flex items-center gap-4">
                                            <span className="font-black text-white/30 text-xs">0{i + 1}</span>
                                            <div>
                                                <div className="font-black text-sm italic uppercase">{user.name}</div>
                                                <div className="text-[9px] font-bold text-white/40 uppercase tracking-widest">{user.xp} Rep XP</div>
                                            </div>
                                        </div>
                                        <span className="text-lg">{user.badge}</span>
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

export default Community
