import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const collections = [
  { href: '/bridal', icon: '👰', title: 'Bridal Silk Sarees', sub: 'Royal Kanchipuram & More' },
  { href: '/kanchipuram', icon: '🏛', title: 'Kanchipuram Sarees', sub: 'Pure Silk Weaves' },
  { href: '/soft-silk', icon: '🌸', title: 'Soft Silk Collections', sub: 'Light & Elegant' },
  { href: '/designer', icon: '✨', title: 'Designer Sarees', sub: 'Contemporary Styles' },
  { href: '/cotton', icon: '🌿', title: 'Cotton Sarees', sub: 'Everyday Comfort' },
  { href: '/festival', icon: '🪔', title: 'Festival Collections', sub: 'Celebratory Weaves' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobDropOpen, setMobDropOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
    setMobDropOpen(false)
  }, [location])

  useEffect(() => {
    if (mobileOpen) setMobDropOpen(true)
  }, [mobileOpen])

  const scrollTo = (id) => {
    if (location.pathname !== '/') {
      window.location.href = `/#${id}`
      return
    }
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 68
      window.scrollTo({ top, behavior: 'smooth' })
    }
    setMobileOpen(false)
  }

  return (
    <header
      className={`site-header fixed top-0 left-0 right-0 z-50 border-b border-gold/25 backdrop-blur-md transition-colors duration-300 ${
        scrolled ? 'bg-dark' : 'bg-dark/96'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 h-[68px] flex items-center gap-8">
        {/* Logo */}
        <Link to="/" className="brand-lockup flex items-center gap-2.5 flex-shrink-0 no-underline">
          
          <div className="flex flex-col leading-tight">
            <span className="brand-name font-cormorant text-xl font-semibold tracking-[4px] text-white">Arulmathi</span>
            <span className="brand-sub font-lato text-[7px] tracking-[2.5px] text-gold uppercase">THE SAREE BOUTIQUE</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7 mx-auto">
          <button
            onClick={() => scrollTo('home')}
            className="font-lato text-[11.5px] tracking-[1.5px] uppercase text-white/85 hover:text-gold transition-colors relative pb-0.5 nav-link-item"
          >
            Home
          </button>

          {/* Collections Dropdown */}
          <div className="nav-dropdown relative">
            <button className="font-lato text-[11.5px] tracking-[1.5px] uppercase text-white/85 hover:text-gold transition-colors flex items-center gap-1 pb-0.5 nav-link-item">
              Collections
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {/* Dropdown Menu */}
            <div
              className="nav-drop-menu absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[520px] bg-dark border border-gold/20 shadow-2xl opacity-0 invisible translate-y-2 transition-all duration-200 z-50"
              style={{ transition: 'opacity 0.2s, visibility 0.2s, transform 0.2s' }}
            >
              <div className="px-5 py-3 border-b border-gold/20 font-lato text-[9px] tracking-[2px] text-gold/70 uppercase">
                SHOWCASE SAREE COLLECTION
              </div>
              <div className="grid grid-cols-2 gap-1 p-3">
                {collections.map((c) => (
                  <Link
                    key={c.href}
                    to={c.href}
                    className={`flex items-center gap-3 p-3 hover:bg-gold/10 transition-colors ${
                      location.pathname === c.href ? 'bg-gold/10' : ''
                    }`}
                  >
                    <span className="text-xl">{c.icon}</span>
                    <div>
                      <div className="font-lato text-xs text-white">{c.title}</div>
                      <div className="font-lato text-[10px] text-white/50">{c.sub}</div>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="px-5 py-3 border-t border-gold/20">
                <button
                  onClick={() => scrollTo('collections')}
                  className="font-lato text-[10px] tracking-[1.5px] text-gold hover:text-gold-lt transition-colors uppercase"
                >
                  View All Collections →
                </button>
              </div>
            </div>
          </div>

          {['story', 'designers', 'experience', 'contact'].map((id) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="font-lato text-[11.5px] tracking-[1.5px] uppercase text-white/85 hover:text-gold transition-colors relative pb-0.5 nav-link-item"
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </nav>

        {/* Desktop Icons */}
        <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
          {[
            <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></>,
            <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
            <><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></>,
          ].map((paths, i) => (
            <button
              key={i}
              className="w-8 h-8 flex items-center justify-center text-white/70 hover:text-gold transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {paths}
              </svg>
            </button>
          ))}
          <button
            onClick={() => scrollTo('contact')}
            className="ml-1 px-4 py-2 border border-gold text-gold font-lato text-[10px] tracking-[2px] uppercase hover:bg-gold hover:text-dark transition-all duration-200"
          >
            BOOK APPOINTMENT
          </button>
        </div>

        {/* Hamburger */}
        <button
          className="mobile-menu-toggle lg:hidden ml-auto flex flex-col gap-[5px] p-2"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span
            className={`hamburger-bar ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`}
          />
          <span className={`hamburger-bar ${mobileOpen ? 'opacity-0' : ''}`} />
          <span
            className={`hamburger-bar ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`mobile-nav-panel lg:hidden bg-dark/98 border-t border-gold/20 overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col px-6 py-4 gap-1">
          <button
            onClick={() => scrollTo('home')}
            className="text-left font-lato text-sm tracking-widest uppercase text-white/80 hover:text-gold py-3 border-b border-white/10 transition-colors"
          >
            Home
          </button>

          {/* Mobile Collections */}
          <div className="border-b border-white/10">
            <button
              className="w-full text-left font-lato text-sm tracking-widest uppercase text-white/80 hover:text-gold py-3 flex items-center justify-between transition-colors"
              onClick={() => setMobDropOpen((v) => !v)}
            >
              Collections
              <svg
                className={`transition-transform duration-200 ${mobDropOpen ? 'rotate-180' : ''}`}
                width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            <div className={`overflow-hidden transition-all duration-200 ${mobDropOpen ? 'max-h-72' : 'max-h-0'}`}>
              <div className="flex flex-col gap-0.5 pb-3 pl-3">
                {collections.map((c) => (
                  <Link
                    key={c.href}
                    to={c.href}
                    className="font-lato text-xs tracking-wider text-white/70 hover:text-gold py-2 flex items-center gap-2 transition-colors"
                  >
                    <span>{c.icon}</span> {c.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {['story', 'designers', 'experience', 'contact'].map((id) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-left font-lato text-sm tracking-widest uppercase text-white/80 hover:text-gold py-3 border-b border-white/10 transition-colors"
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}

          <button
            onClick={() => scrollTo('contact')}
            className="mt-3 py-3 border border-gold text-gold font-lato text-xs tracking-[2px] uppercase hover:bg-gold hover:text-dark transition-all"
          >
            BOOK APPOINTMENT
          </button>
        </div>
      </div>
    </header>
  )
}
