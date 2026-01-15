import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function Auth() {
    const [isLogin, setIsLogin] = useState(true)
    const navigate = useNavigate()

    const handleAuth = (e) => {
        e.preventDefault()
        // Mock successful auth
        navigate('/profile')
    }

    return (
        <div className="pt-32 pb-20 px-6 bg-white min-h-screen flex items-center justify-center">
            <div className="w-full max-w-md">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-black italic uppercase tracking-tighter mb-4">
                        {isLogin ? 'WELCOME' : 'JOIN THE'} <span className="text-accent underline decoration-4">COLLECTIVE</span>
                    </h2>
                    <p className="text-gray-400 font-medium italic">
                        {isLogin ? 'Access your collection and active swaps.' : 'Start your journey as a verified kit collector.'}
                    </p>
                </div>

                <div className="bg-white rounded-[50px] border border-gray-50 shadow-2xl shadow-gray-200/50 p-10 md:p-12">
                    {/* Tab Toggle */}
                    <div className="flex bg-gray-50 rounded-2xl p-1 mb-10">
                        <button
                            onClick={() => setIsLogin(true)}
                            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${isLogin ? 'bg-white shadow-sm text-primary' : 'text-gray-400'}`}
                        >
                            Sign In
                        </button>
                        <button
                            onClick={() => setIsLogin(false)}
                            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${!isLogin ? 'bg-white shadow-sm text-primary' : 'text-gray-400'}`}
                        >
                            Create Account
                        </button>
                    </div>

                    {/* Social Logins */}
                    <div className="space-y-4 mb-10">
                        <button onClick={() => navigate('/profile')} className="w-full border border-gray-100 py-4 rounded-2xl flex items-center justify-center gap-4 hover:bg-gray-50 transition-all group">
                            <span className="text-lg">Google Icon</span>
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 group-hover:text-primary transition-colors">Continue with Google</span>
                        </button>
                        <button onClick={() => navigate('/profile')} className="w-full border border-gray-100 py-4 rounded-2xl flex items-center justify-center gap-4 hover:bg-gray-50 transition-all group">
                            <span className="text-lg">Facebook Icon</span>
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 group-hover:text-primary transition-colors">Continue with Facebook</span>
                        </button>
                    </div>

                    <div className="relative mb-10">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-50"></div></div>
                        <div className="relative flex justify-center text-[8px] font-black uppercase tracking-widest text-gray-300">
                            <span className="bg-white px-4 italic">Or use email</span>
                        </div>
                    </div>

                    <form onSubmit={handleAuth} className="space-y-6">
                        {!isLogin && (
                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2 px-2">Collector Username</label>
                                <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-black italic outline-none focus:ring-2 focus:ring-accent/20 transition-all placeholder:text-gray-200" placeholder="e.g. KitWizard99" />
                            </div>
                        )}
                        <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2 px-2">Email Address</label>
                            <input type="email" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-black italic outline-none focus:ring-2 focus:ring-accent/20 transition-all placeholder:text-gray-200" placeholder="your@email.com" />
                        </div>
                        <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2 px-2">Password</label>
                            <input type="password" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-black italic outline-none focus:ring-2 focus:ring-accent/20 transition-all placeholder:text-gray-200" placeholder="••••••••" />
                        </div>

                        <button className="w-full bg-primary text-white py-6 rounded-[30px] text-[11px] font-black uppercase tracking-widest hover:bg-accent hover:shadow-2xl hover:shadow-accent/40 shadow-xl shadow-primary/20 transition-all duration-300">
                            {isLogin ? 'Enter The Archive' : 'Create My Collection'}
                        </button>
                    </form>

                    {isLogin && (
                        <p className="text-center mt-8">
                            <a href="#" className="text-[9px] font-black uppercase tracking-widest text-gray-300 hover:text-accent transition-colors">Forgot your password?</a>
                        </p>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Auth
