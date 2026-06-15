import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

/* ── CardSlider: multi-image slider per product card ── */
function CardSlider({ images, imagePosition = 'object-center' }) {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIdx(i => (i + 1) % images.length), 3000)
    return () => clearInterval(timer)
  }, [images.length])

  return (
    <div className="relative w-full h-full overflow-hidden">
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`product-${i}`}
          className={`absolute inset-0 w-full h-full object-cover ${imagePosition} transition-opacity duration-500 ${i === idx ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
      <button
        onClick={(e) => { e.stopPropagation(); setIdx(i => (i - 1 + images.length) % images.length) }}
        className="absolute left-2 top-1/2 -translate-y-1/2 w-6 h-6 bg-dark/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Previous"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); setIdx(i => (i + 1) % images.length) }}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 bg-dark/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Next"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
        {images.map((_, i) => (
          <span key={i} className={`w-1.5 h-1.5 rounded-full ${i === idx ? 'bg-gold' : 'bg-white/40'}`} />
        ))}
      </div>
    </div>
  )
}

/* ── WishlistBtn ── */
function WishlistBtn() {
  const [active, setActive] = useState(false)
  return (
    <button
      onClick={(e) => { e.stopPropagation(); setActive(v => !v) }}
      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
      aria-label="Wishlist"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill={active ? 'red' : 'none'} stroke={active ? 'red' : 'currentColor'} strokeWidth="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  )
}

/* ── ProductCard ── */
function ProductCard({ product, dark = false }) {
  const [inCart, setInCart] = useState(false)
  const navigate = useNavigate()
  const detailUrl = product.id ? `/product/${product.id}` : null

  return (
    <div
      onClick={() => detailUrl && navigate(detailUrl)}
      className={`group relative overflow-hidden transition-all duration-300 ${detailUrl ? 'cursor-pointer' : ''} ${dark ? 'bg-[#1a0a05] border border-gold/15 rounded-xl hover:border-gold/35 hover:shadow-[0_16px_40px_rgba(0,0,0,0.5)] hover:-translate-y-1' : 'bg-white border border-gray-100 hover:shadow-lg'}`}
    >
      <div className={`relative overflow-hidden ${dark ? 'aspect-[4/5] bg-[#2a0d10]' : 'aspect-[3/4]'}`}>
        <CardSlider images={product.images} imagePosition={dark ? 'object-top' : 'object-center'} />
        <WishlistBtn />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-gold text-dark font-lato text-[9px] tracking-[1.5px] uppercase px-2 py-0.5">
            {product.badge}
          </span>
        )}
      </div>
      <div className={`${dark ? 'p-2.5 gap-1.5' : 'p-4'} flex items-end justify-between`}>
        <div>
          <h3 className={`font-cormorant leading-snug mb-0.5 ${dark ? 'text-[12px] font-medium text-white/90' : 'text-[15px] text-dark'}`}>{product.name}</h3>
          <p className={`font-lato font-medium ${dark ? 'text-xs text-gold' : 'text-sm text-gold'}`}>{product.price}</p>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); setInCart(v => !v) }}
          className={`${dark ? 'w-[30px] h-[30px] rounded flex-shrink-0' : 'w-9 h-9'} border flex items-center justify-center transition-all ${dark ? (inCart ? 'bg-gold border-gold text-dark' : 'border-gold/35 text-gold hover:bg-gold hover:text-dark hover:border-gold') : (inCart ? 'bg-dark border-dark text-white' : 'border-dark text-dark hover:bg-dark hover:text-white')}`}
          aria-label="Add to cart"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </button>
      </div>
    </div>
  )
}

/* ── Main CollectionPage ── */
export default function CollectionPage({
  title,
  scriptTitle,
  heroImage,
  heroBg = 'bg-maroon',
  eyebrow,
  breadcrumb,
  filters = [],
  products = [],
  variant = 'default',
}) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const isBridal = variant === 'bridal'

  const filtered = products.filter(p => activeFilter === 'all' || p.category === activeFilter)

  const sorted = [...filtered].sort((a, b) => {
    const pa = parseInt(a.price.replace(/\D/g, ''))
    const pb = parseInt(b.price.replace(/\D/g, ''))
    if (sortBy === 'price-asc') return pa - pb
    if (sortBy === 'price-desc') return pb - pa
    return 0
  })

  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div className="pt-[68px] bg-dark border-b border-gold/15">
        <div className="max-w-[1280px] mx-auto px-6 py-3 flex items-center gap-2 font-lato text-[11px] text-white/40">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>›</span>
          <button
            onClick={() => { window.location.href = '/#collections' }}
            className="hover:text-gold transition-colors"
          >Collections</button>
          <span>›</span>
          <span className="text-gold/70">{breadcrumb}</span>
        </div>
      </div>

      {/* Hero Banner */}
      <section className={`relative flex items-center overflow-hidden ${isBridal ? 'min-h-[88vh] bg-[#1a0508]' : `h-[50vh] md:h-[60vh] justify-center ${heroBg}`}`}>
        <div className="absolute inset-0">
          <img src={heroImage} alt={title} className="w-full h-full object-cover object-center" />
          <div className={`absolute inset-0 ${isBridal ? 'bg-gradient-to-r from-[#0a0302]/75 via-[#0a0302]/35 to-[#0a0302]/5' : 'bg-dark/60'}`} />
        </div>
        <div className={`relative z-10 px-6 ${isBridal ? 'max-w-[560px] md:ml-10 lg:ml-16 text-left' : 'text-center'}`}>
          <p className={`font-lato text-[10px] tracking-[3px] uppercase text-gold mb-4 ${isBridal ? 'flex items-center gap-2.5' : ''}`}>
            <span className="text-gold">✦</span> {eyebrow}
          </p>
          <h1 className={`font-cormorant font-light text-white leading-tight mb-1 ${isBridal ? 'text-[clamp(36px,5vw,68px)]' : 'text-[clamp(36px,5vw,72px)]'}`}>{title}</h1>
          <h2 className={`font-great-vibes leading-none mb-6 ${isBridal ? 'text-[clamp(56px,8vw,100px)] text-gold-lt' : 'text-[clamp(44px,6vw,88px)] text-gold'}`}>{scriptTitle}</h2>
          {isBridal && (
            <p className="font-lato text-[13.5px] font-light text-white/75 leading-[1.75] mb-8 max-w-[520px]">
              Discover bridal silk sarees woven for sacred beginnings, radiant ceremonies, and heirloom memories.
            </p>
          )}
          <a
            href="#collection-grid"
            onClick={(e) => { e.preventDefault(); document.getElementById('collection-grid')?.scrollIntoView({ behavior: 'smooth' }) }}
            className={`inline-block px-7 py-3 font-lato text-[10px] tracking-[2px] uppercase transition-all ${isBridal ? 'bg-gold text-dark font-bold hover:bg-gold-lt hover:-translate-y-0.5' : 'border border-gold text-gold hover:bg-gold hover:text-dark'}`}
          >
            EXPLORE COLLECTION →
          </a>
        </div>
      </section>

      {/* Collection Grid */}
      <section className={`py-14 md:py-20 ${isBridal ? 'px-4 sm:px-6 bg-[#0f0705]' : 'px-6 bg-offwhite'}`} id="collection-grid">
        <div className="max-w-[1280px] mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <p className="font-lato text-[10px] tracking-[2.5px] uppercase text-gold mb-1">✦ OUR {eyebrow}</p>
              <h2 className={`font-cormorant text-[clamp(22px,2.5vw,34px)] font-normal ${isBridal ? 'text-white' : 'text-dark'}`}>
                {title} {scriptTitle}
                <span className="block mt-1">
                  <svg width="140" height="14" viewBox="0 0 140 14">
                    <path d="M0 7 Q35 1 70 7 Q105 13 140 7" stroke="#D4AF37" strokeWidth="1.2" fill="none" />
                  </svg>
                </span>
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <label className={`font-lato text-[11px] uppercase tracking-wider ${isBridal ? 'text-white/50' : 'text-text-mid'}`}>Sort By:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={`font-lato text-[11px] border px-3 py-2 outline-none ${isBridal ? 'bg-[#1a0a05] border-gold/30 text-white/85' : 'bg-white border-dark/20'}`}
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Filter Tabs */}
          {filters.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              <button
                onClick={() => setActiveFilter('all')}
                className={`font-lato text-[10px] tracking-[1.5px] uppercase px-4 py-2 border transition-all ${
                  activeFilter === 'all'
                    ? (isBridal ? 'bg-gold text-dark border-gold font-bold' : 'bg-dark text-white border-dark')
                    : (isBridal ? 'border-white/15 text-white/60 hover:border-gold hover:text-gold' : 'border-dark/30 text-dark/70 hover:border-dark hover:text-dark')
                }`}
              >
                ALL
              </button>
              {filters.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setActiveFilter(f.value)}
                  className={`font-lato text-[10px] tracking-[1.5px] uppercase px-4 py-2 border transition-all ${
                    activeFilter === f.value
                      ? (isBridal ? 'bg-gold text-dark border-gold font-bold' : 'bg-dark text-white border-dark')
                      : (isBridal ? 'border-white/15 text-white/60 hover:border-gold hover:text-gold' : 'border-dark/30 text-dark/70 hover:border-dark hover:text-dark')
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}

          {/* Product Grid */}
          <div className={`grid ${isBridal ? 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'}`}>
            {sorted.map((product, i) => (
              <ProductCard key={i} product={product} dark={isBridal} />
            ))}
          </div>

          {sorted.length === 0 && (
            <div className="text-center py-20">
              <p className="font-cormorant text-2xl text-text-mid">No sarees found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  )
}
