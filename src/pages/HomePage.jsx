import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

/* ── Data ── */
const collectionCards = [
  { num: '01.', title: 'Bridal Silk\nSarees', img: '/images/sareer-1.png', href: '/bridal', alt: 'Bridal Silk Sarees' },
  { num: '02.', title: 'Kanchipuram\nSarees', img: '/images/saree-2.png', href: '/kanchipuram', alt: 'Kanchipuram Sarees' },
  { num: '03.', title: 'Soft Silk\nCollections', img: '/images/saree-3.png', href: '/soft-silk', alt: 'Soft Silk' },
  { num: '04.', title: 'Designer\nSarees', img: '/images/saree-4.png', href: '/designer', alt: 'Designer Sarees' },
  { num: '05.', title: 'Cotton\nSarees', img: '/images/saree-5.png', href: '/cotton', alt: 'Cotton Sarees' },
  { num: '06.', title: 'Festival\nCollections', img: '/images/saree-6.png', href: '/festival', alt: 'Festival' },
]

const featuredItems = [
  { img: '/images/m-saree1.png', name: 'Peacock Kanchipuram Silk', price: '₹ 18,900' },
  { img: '/images/m-saree2.png', name: 'Royal Bridal Silk Saree', price: '₹ 24,800' },
  { img: '/images/m-saree4.png', name: 'Pastel Soft Silk Saree', price: '₹ 12,500' },
  { img: '/images/saree-5.png', name: 'Classic Cotton Saree', price: '₹ 2,850' },
  { img: '/images/m-saree5.png', name: 'Designer Party Wear Saree', price: '₹ 15,990' },
]

const testimonials = [
  {
    quote: 'The saree is not just an outfit, it\'s an emotion, a tradition, a timeless beauty.',
    text: '"The quality, the texture, the elegance – everything is absolutely perfect. Truly a boutique that understands tradition and style."',
    author: '— Priyadharshini, Chennai',
  },
  {
    quote: 'Every thread tells a story of culture, craft, and timeless grace.',
    text: '"I ordered my wedding Kanchipuram from Arulmathi and it was beyond perfect. The weave, the zari work – absolutely breathtaking."',
    author: '— Kavitha Rajan, Coimbatore',
  },
  {
    quote: 'Wrapped in silk, draped in tradition, eternally elegant.',
    text: '"Arulmathi\'s collection is truly one of a kind. The softness of the fabric and the richness of the colors made me feel like royalty."',
    author: '— Ananya Krishnan, Madurai',
  },
  {
    quote: 'The finest silk, the boldest colors, the truest heritage.',
    text: '"Fast delivery, beautiful packaging and the saree was exactly as shown. Arulmathi is my go-to boutique for every occasion."',
    author: '— Deepa Suresh, Bengaluru',
  },
]

const trustItems = [
  {
    label: '100% AUTHENTIC', sub: 'SAREES',
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  },
  {
    label: 'SECURE', sub: 'PAYMENT',
    icon: <><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>,
  },
  {
    label: 'WORLDWIDE', sub: 'SHIPPING',
    icon: <><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>,
  },
  {
    label: 'CUSTOMER', sub: 'SUPPORT',
    icon: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  },
]

/* ── Reveal wrapper ── */
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el) } },
      { threshold: 0.12 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  )
}

/* ── Heart icon ── */
const HeartPath = () => (
  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
)

/* ── WishlistBtn ── */
function WishlistBtn({ className = '' }) {
  const [active, setActive] = useState(false)
  return (
    <button
      onClick={() => setActive(v => !v)}
      className={`w-8 h-8 rounded-full flex items-center justify-center bg-white/90 hover:bg-white transition-colors ${className}`}
      aria-label="Wishlist"
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill={active ? 'red' : 'none'} stroke={active ? 'red' : 'currentColor'} strokeWidth="2">
        <HeartPath />
      </svg>
    </button>
  )
}

export default function HomePage() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const id = window.location.hash ? window.location.hash.slice(1) : params.get('scroll')
    if (!id) return
    const timers = [80, 450, 950].map((delay) => (
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'auto' })
      }, delay)
    ))
    return () => timers.forEach(window.clearTimeout)
  }, [])

  /* Carousel */
  const [carouselIdx, setCarouselIdx] = useState(0)
  const trackRef = useRef(null)

  const getVisible = useCallback(() => {
    const w = window.innerWidth
    if (w <= 600) return 1
    if (w <= 900) return 2
    if (w <= 1100) return 3
    return 4
  }, [])

  const maxIdx = Math.max(0, featuredItems.length - getVisible())

  const scrollMobileCarousel = (direction) => {
    const track = trackRef.current
    if (!track) return false
    if (window.innerWidth > 600) return false
    const card = track.querySelector('.hp-card')
    if (!card) return false
    const gap = parseInt(getComputedStyle(track).gap) || 14
    track.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: 'smooth' })
    return true
  }

  const prev = () => {
    if (scrollMobileCarousel(-1)) return
    setCarouselIdx(i => Math.max(0, i - 1))
  }
  const next = () => {
    if (scrollMobileCarousel(1)) return
    setCarouselIdx(i => Math.min(maxIdx, i + 1))
  }

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    if (window.innerWidth <= 600) {
      track.style.transform = 'none'
      return
    }
    const cards = track.querySelectorAll('.hp-card')
    if (!cards.length) return
    const style = getComputedStyle(track)
    const gap = parseInt(style.gap) || 14
    const cardW = cards[0].offsetWidth + gap
    track.style.transform = `translateX(-${carouselIdx * cardW}px)`
  }, [carouselIdx])

  useEffect(() => {
    const onResize = () => setCarouselIdx(i => Math.min(i, Math.max(0, featuredItems.length - getVisible())))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [getVisible])

  /* Testimonials */
  const [testiIdx, setTestiIdx] = useState(0)
  const [testiVisible, setTestiVisible] = useState(true)
  const autoRef = useRef(null)

  const goTo = useCallback((idx) => {
    setTestiVisible(false)
    setTimeout(() => { setTestiIdx(idx); setTestiVisible(true) }, 420)
  }, [])

  const startAuto = useCallback(() => {
    clearInterval(autoRef.current)
    autoRef.current = setInterval(() => {
      setTestiIdx(i => {
        const next = (i + 1) % testimonials.length
        goTo(next)
        return i
      })
    }, 4000)
  }, [goTo])

  useEffect(() => { startAuto(); return () => clearInterval(autoRef.current) }, [startAuto])

  const handleDot = (i) => { goTo(i); startAuto() }

  /* Features */
  const features = [
    { label: 'Authentic\nWeavers', icon: <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" /> },
    { label: 'Premium\nQuality', icon: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /> },
    { label: 'Handpicked\nFabrics', icon: <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /> },
    { label: 'Made with\nLove', icon: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /> },
  ]

  const t = testimonials[testiIdx]

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section className="hero" id="home">
        <div className="hero-bg">
          <picture>
            <source media="(max-width: 768px)" srcSet="/images/hero-mobile.jpg" />
            <img src="/images/hero-post.png" alt="Hero background image" className="hero-img" />
          </picture>
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <p className="hero-eyebrow">
            <span className="eyebrow-line" />
            WOVEN WITH HERITAGE,<br className="eyebrow-break" /> STYLED FOR YOU
            <span className="eyebrow-line" />
          </p>
          <h1 className="hero-title">
            <span className="hero-title-desktop">Where Tamil Tradition<br />Meets Timeless</span>
            <span className="hero-title-mobile">Where Tamil<br />Tradition Meets<br />Timeless</span>
          </h1>
          <h2 className="hero-script">Elegance</h2>
          <p className="hero-desc">
            Discover handcrafted saree collections
            <br className="mobile-break" /> inspired by culture, beauty,
            <br className="mobile-break" /> and modern sophistication.
          </p>
          <div className="hero-btns">
            <a
              href="#collections"
              onClick={(e) => { e.preventDefault(); const el = document.getElementById('collections'); if (el) el.scrollIntoView({ behavior: 'smooth' }) }}
              className="btn-primary"
            >
              EXPLORE COLLECTIONS →
            </a>
            <a
              href="#story"
              onClick={(e) => { e.preventDefault(); const el = document.getElementById('story'); if (el) el.scrollIntoView({ behavior: 'smooth' }) }}
              className="btn-ghost"
            >
              <span className="play-icon">▶</span> VISIT BOUTIQUE
            </a>
          </div>
        </div>
        <div className="hero-mobile-divider" aria-hidden="true">
          <span />
        </div>
      </section>

      {/* ── COLLECTIONS GRID ── */}
      <section className="collections-section" id="collections">
        <p className="section-eyebrow">OUR COLLECTIONS</p>
        <h2 className="section-heading">
          Every Saree Tells A Story
          <span className="heading-deco">
            <svg width="160" height="12" viewBox="0 0 160 12">
              <path d="M0 6 Q40 0 80 6 Q120 12 160 6" stroke="#8B6914" strokeWidth="1.5" fill="none" />
            </svg>
          </span>
        </h2>
        <div className="collections-grid">
          {collectionCards.map((c) => (
              <Link
                key={c.href}
                to={c.href}
                className="col-card"
              >
                <div className="col-img-wrap">
                  <img src={c.img} alt={c.alt} />
                  <div className="col-gradient" />
                </div>
                <div className="col-num">{c.num}</div>
                <div className="col-info">
                  <h3 className="whitespace-pre-line">
                    {c.title}
                  </h3>
                  <span className="col-explore">EXPLORE →</span>
                </div>
              </Link>
          ))}
        </div>
      </section>

      {/* ── HERITAGE / OUR STORY ── */}
      <section className="heritage-section" id="story">
        <>
          {/* Left Image */}
          <div className="heritage-left">
            <div className="heritage-img-frame">
              <img
                src="/images/machine-img.png"
                alt="Saree Weaving"
              />
              <div className="heritage-img-deco" />
            </div>
          </div>
          {/* Right Content */}
          <div className="heritage-right">
            <p className="section-eyebrow text-left">OUR STORY</p>
            <h2 className="heritage-heading">A Heritage Woven</h2>
            <h3 className="heritage-script">Through Generations</h3>
            <p className="heritage-desc">
              Rooted in the rich weaving traditions of Tamil Nadu, our sarees are a celebration of artistry, culture and timeless craftsmanship passed down through generations.
            </p>
            <a href="#" className="btn-outline">
              DISCOVER OUR JOURNEY →
            </a>
            <div className="heritage-features">
              {features.map((f, i) => (
                  <div key={i} className="feat-item">
                    <div className="feat-icon-wrap">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8B6914" strokeWidth="1.5">
                        {f.icon}
                      </svg>
                    </div>
                    <span className="whitespace-pre-line">{f.label}</span>
                  </div>
              ))}
            </div>
          </div>
        </>
      </section>

      {/* ── HANDPICKED CAROUSEL ── */}
      <section className="handpicked-section" id="experience">
        <div className="hp-layout">
            {/* Sidebar */}
            <div className="hp-sidebar">
              <p className="section-eyebrow text-left">✦ FEATURED PICKS</p>
              <h2 className="hp-heading">
                Handpicked<br /><em>For You</em>
              </h2>
              <p className="hp-desc">Exquisite sarees crafted for<br />every special moment.</p>
              <a
                href="#collections"
                onClick={(e) => { e.preventDefault(); document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-outline-sm"
              >
                VIEW ALL COLLECTIONS →
              </a>
            </div>

            {/* Carousel */}
            <div className="hp-carousel-area">
              <button
                onClick={prev}
                className={`carousel-btn prev-btn ${carouselIdx === 0 ? 'opacity-35' : ''}`}
                aria-label="Previous"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
                <div
                  ref={trackRef}
                  className="hp-carousel-track"
                  style={{ transition: 'transform 0.4s ease' }}
                >
                  {featuredItems.map((item, i) => (
                      <div key={i} className="hp-card">
                        <div className="hp-img-wrap">
                          <img src={item.img} alt={item.name} />
                          <WishlistBtn className="hp-wishlist" />
                        </div>
                        <div className="hp-card-info">
                          <h4>{item.name}</h4>
                          <span className="hp-price">{item.price}</span>
                        </div>
                      </div>
                  ))}
                </div>
              <button
                onClick={next}
                className={`carousel-btn next-btn ${carouselIdx >= maxIdx ? 'opacity-35' : ''}`}
                aria-label="Next"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <section className="trust-strip">
          {trustItems.map((item, i) => (
            <React.Fragment key={item.label}>
              <div className="trust-item">
                <div className="trust-icon-wrap">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5">
                    {item.icon}
                  </svg>
                </div>
                <div className="trust-text">
                  <strong>{item.label}</strong>
                  <span>{item.sub}</span>
                </div>
              </div>
              {i < trustItems.length - 1 && <div className="trust-divider" />}
            </React.Fragment>
          ))}
      </section>

      {/* ── TESTIMONIAL ── */}
      <section className="testimonial-section">
        {/* Left */}
        <div className="testi-left testi-column-bg">
          <div className="testi-texture-overlay" />
          <div className="testi-inner">
            <div className="testi-quote-mark">"</div>
            <blockquote
              className="testi-quote testi-fade"
              style={{ opacity: testiVisible ? 1 : 0, transform: testiVisible ? 'translateY(0)' : 'translateY(12px)' }}
            >
              {t.quote}
            </blockquote>
          </div>
        </div>

        {/* Center Image */}
        <div className="testi-center">
          <div className="testi-img-wrap">
            <img src="/images/test-img.png" alt="Testimonial Saree" />
          </div>
        </div>

        {/* Right */}
        <div className="testi-right testi-column-bg">
          <div className="testi-texture-overlay" />
          <div className="testi-inner">
            <div className="testi-stars">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#D4AF37">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
            </div>
            <p
              className="testi-text testi-fade"
              style={{ opacity: testiVisible ? 1 : 0, transform: testiVisible ? 'translateY(0)' : 'translateY(12px)' }}
            >
              {t.text}
            </p>
            <p
              className="testi-author testi-fade"
              style={{ opacity: testiVisible ? 1 : 0, transform: testiVisible ? 'translateY(0)' : 'translateY(12px)' }}
            >
              {t.author}
            </p>
            <div className="testi-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => handleDot(i)}
                  className={`dot ${i === testiIdx ? 'active' : ''}`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
