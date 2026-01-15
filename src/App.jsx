import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './components/LanguageSwitcher'
import Home from './pages/Home'
import Marketplace from './pages/Marketplace'
import ProductDetail from './pages/ProductDetail'
import LegitCheck from './pages/LegitCheck'
import AdminPanel from './pages/AdminPanel'
import Community from './pages/Community'
import Checkout from './pages/Checkout'
import SellJersey from './pages/SellJersey'
import Profile from './pages/Profile'
import Swaps from './pages/Swaps'
import Auth from './pages/Auth'

function App() {
  const { t } = useTranslation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <Router>
      <div className="min-h-screen bg-[#f8f9fa] font-sans selection:bg-accent selection:text-white overflow-x-hidden">
        {/* Navigation */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
          <div className="container mx-auto px-4 md:px-6 py-4 md:py-6 flex justify-between items-center">
            <Link to="/" className="text-xl md:text-2xl font-black tracking-tighter hover:scale-105 transition-transform flex-shrink-0">
              EUR<span className="text-accent underline decoration-2 underline-offset-4">SHIRT</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-10 text-[13px] font-bold uppercase tracking-widest text-gray-500">
              <Link to="/marketplace" className="hover:text-primary transition-colors">{t('nav.marketplace')}</Link>
              <Link to="/legit-check" className="hover:text-primary transition-colors">{t('nav.legitCheck')}</Link>
              <Link to="/community" className="hover:text-primary transition-colors">{t('nav.community')}</Link>
              <Link to="/swaps" className="hover:text-primary transition-colors">{t('nav.swaps')}</Link>
            </nav>

            <div className="flex items-center space-x-4 md:space-x-6">
              <div className="hidden lg:block">
                <LanguageSwitcher />
              </div>
              <Link to="/admin" className="hidden sm:block text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-accent transition-colors">{t('nav.admin')}</Link>
              <Link to="/auth" className="bg-primary text-white px-6 md:px-8 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-accent hover:shadow-xl hover:shadow-accent/20 transition-all duration-300">
                {t('nav.signIn')}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 text-primary focus:outline-none"
              >
                <div className="w-6 h-5 flex flex-col justify-between relative">
                  <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                  <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                  <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Menu Overlay */}
          <div className={`md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 transition-all duration-500 overflow-hidden ${isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="p-8 border-b border-gray-50 flex justify-center">
              <LanguageSwitcher />
            </div>
            <nav className="flex flex-col p-8 space-y-6 text-xl font-black uppercase tracking-tighter italic">
              <Link to="/marketplace" onClick={() => setIsMenuOpen(false)} className="hover:text-accent border-b border-gray-50 pb-4">{t('nav.marketplace')}</Link>
              <Link to="/legit-check" onClick={() => setIsMenuOpen(false)} className="hover:text-accent border-b border-gray-50 pb-4">{t('nav.legitCheck')}</Link>
              <Link to="/community" onClick={() => setIsMenuOpen(false)} className="hover:text-accent border-b border-gray-50 pb-4">{t('nav.community')}</Link>
              <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="hover:text-accent border-b border-gray-50 pb-4">{t('nav.admin')}</Link>
              <Link to="/sell" onClick={() => setIsMenuOpen(false)} className="hover:text-accent border-b border-gray-50 pb-4">Sell a Jersey</Link>
              <Link to="/swaps" onClick={() => setIsMenuOpen(false)} className="hover:text-accent border-b border-gray-50 pb-4">{t('nav.swaps')}</Link>
              <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="hover:text-accent">My Dashboard</Link>
            </nav>
            <div className="p-8 bg-gray-50 flex justify-between items-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Join the Collective</span>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs">𝕏</div>
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs">📸</div>
              </div>
            </div>
          </div>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/legit-check" element={<LegitCheck />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/community" element={<Community />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/sell" element={<SellJersey />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/swaps" element={<Swaps />} />
            <Route path="/auth" element={<Auth />} />
            {/* Fallback */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <footer className="bg-primary text-white py-20 px-6 mt-20">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start gap-12 pb-12 border-b border-white/10">
              <div>
                <h1 className="text-3xl font-black tracking-tighter italic mb-6">
                  EUR<span className="text-accent">SHIRT</span>
                </h1>
                <p className="text-gray-400 max-w-xs font-medium">
                  The leading marketplace for authentic football jerseys and collector gear.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
                <div className="space-y-4">
                  <h6 className="font-black text-xs uppercase tracking-[0.2em] text-accent">Market</h6>
                  <ul className="space-y-2 text-sm text-gray-400 font-medium">
                    <li><Link to="/marketplace" className="hover:text-white transition-colors">Browse All</Link></li>
                    <li><a href="#" className="hover:text-white transition-colors">Sell Items</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Swaps</a></li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h6 className="font-black text-xs uppercase tracking-[0.2em] text-accent">Help</h6>
                  <ul className="space-y-2 text-sm text-gray-400 font-medium">
                    <li><a href="#" className="hover:text-white transition-colors">Verification</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
              <p>© 2026 EURSHIRT MARKETPLACE. ALL RIGHTS RESERVED.</p>
              <div className="flex gap-8">
                <a href="#" className="hover:text-white">Privacy</a>
                <a href="#" className="hover:text-white">Terms</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App
