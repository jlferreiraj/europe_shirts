import React from 'react'

const myListings = [
    { id: 1, name: "Ajax 1994 Home", price: "€110.00", status: "Active", views: 242 },
    { id: 2, name: "Inter Milan 1998 Away", price: "€210.00", status: "Awaiting Verification", views: 45 }
]

function Profile() {
    return (
        <div className="pt-32 pb-20 px-6 bg-[#fcfcfc] min-h-screen">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row gap-12">

                    {/* Sidebar: Profile Info */}
                    <div className="w-full lg:w-[320px]">
                        <div className="bg-white rounded-[40px] p-8 border border-gray-50 shadow-sm text-center">
                            <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-6 flex items-center justify-center text-white text-3xl font-black italic">RD</div>
                            <h2 className="text-xl font-black mb-1 tracking-tight">RedDevil99</h2>
                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6 italic underline decoration-accent/30 decoration-2">Pro Collector</p>

                            <div className="flex justify-center gap-6 py-6 border-y border-gray-50 mb-8">
                                <div className="text-center">
                                    <div className="font-black">124</div>
                                    <div className="text-[8px] font-black uppercase text-gray-300">Sales</div>
                                </div>
                                <div className="text-center">
                                    <div className="font-black">12.4k</div>
                                    <div className="text-[8px] font-black uppercase text-gray-300">XP</div>
                                </div>
                            </div>

                            <button className="w-full bg-gray-50 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-100 transition-all">Edit Profile</button>
                        </div>
                    </div>

                    {/* Main Content: Tabs & Stats */}
                    <div className="flex-1 space-y-12">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { label: 'Active Listings', val: '2' },
                                { label: 'Successful Swaps', val: '14' },
                                { label: 'Verified Kits', val: '45' },
                                { label: 'Reputation XP', val: '12,400' }
                            ].map((stat, i) => (
                                <div key={i} className="bg-white p-6 rounded-3xl border border-gray-50 shadow-sm">
                                    <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-2">{stat.label}</p>
                                    <h4 className="text-2xl font-black tracking-tight">{stat.val}</h4>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white rounded-[45px] p-10 border border-gray-50 shadow-sm">
                            <div className="flex justify-between items-end mb-10">
                                <h3 className="text-2xl font-black italic uppercase tracking-tight">My Collection</h3>
                                <div className="flex gap-4">
                                    <button className="text-[10px] font-black uppercase tracking-widest text-primary border-b-2 border-primary pb-1">Selling</button>
                                    <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-colors pb-1">Archive</button>
                                </div>
                            </div>

                            <div className="space-y-6">
                                {myListings.map(listing => (
                                    <div key={listing.id} className="p-6 bg-gray-50/50 rounded-[30px] border border-gray-50 flex items-center justify-between group hover:border-accent transition-all">
                                        <div className="flex items-center gap-6">
                                            <div className="w-16 h-16 bg-gray-200 rounded-2xl overflow-hidden">
                                                {/* Image Placeholder */}
                                            </div>
                                            <div>
                                                <h5 className="font-black text-sm uppercase italic mb-1 group-hover:text-accent transition-colors">{listing.name}</h5>
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full ${listing.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                                                        }`}>
                                                        {listing.status}
                                                    </span>
                                                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">· {listing.views} Views</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="font-black mb-1">{listing.price}</div>
                                            <button className="text-[9px] font-black uppercase text-accent hover:underline">Manage Listing</button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button className="w-full mt-10 py-5 bg-primary text-white rounded-[30px] font-black uppercase tracking-widest hover:bg-black transition-all">
                                List a New Jersey
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile
