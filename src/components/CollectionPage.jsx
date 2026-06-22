import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

/* ══════════════════════════════════════════════════════
   SHARED UTILITIES
══════════════════════════════════════════════════════ */

/** IntersectionObserver hook for scroll-reveal */
function useReveal(threshold = 0.12) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.unobserve(el) }
    }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return [ref, visible]
}

/** Reusable image-slider — caller supplies CSS class names for enter/exit */
function Slider({ images, enterCls, exitCls, imgClass = 'object-top', wrapClass = '', curImgClass = '' }) {
  const [cur, setCur]   = useState(0)
  const [prev, setPrev] = useState(null)
  const [busy, setBusy] = useState(false)

  const go = (next) => {
    if (busy || next === cur) return
    setPrev(cur); setCur(next); setBusy(true)
  }

  useEffect(() => {
    const t = setInterval(() => go((cur + 1) % images.length), 3400)
    return () => clearInterval(t)
  }, [cur, busy, images.length])

  useEffect(() => {
    if (!busy) return
    const t = setTimeout(() => { setPrev(null); setBusy(false) }, 750)
    return () => clearTimeout(t)
  }, [busy])

  return (
    <div className={`relative w-full h-full overflow-hidden ${wrapClass}`}>
      {images.map((src, i) => {
        const isCur  = i === cur
        const isPrev = i === prev && busy
        if (!isCur && !isPrev) return null
        return (
          <img
            key={i}
            src={src}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover ${imgClass}
              ${isCur ? enterCls : exitCls}
              ${isCur && curImgClass ? curImgClass : ''}`}
          />
        )
      })}

      {/* Arrows */}
      <button onClick={e => { e.stopPropagation(); go((cur - 1 + images.length) % images.length) }}
        className="absolute left-2 top-1/2 -translate-y-1/2 w-6 h-6 bg-black/55 rounded-full flex items-center justify-center
                   opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <button onClick={e => { e.stopPropagation(); go((cur + 1) % images.length) }}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 bg-black/55 rounded-full flex items-center justify-center
                   opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
        {images.map((_, i) => (
          <button key={i} onClick={e => { e.stopPropagation(); go(i) }}
            className={`rounded-full transition-all duration-300 ${i === cur ? 'w-4 h-1.5 bg-gold' : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70'}`}
          />
        ))}
      </div>
    </div>
  )
}

/** Wishlist heart button */
function Heart({ style = 'default' }) {
  const [on, setOn] = useState(false)
  const base = style === 'dark'
    ? `absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 z-30
       ${on ? 'bg-red-500 shadow-[0_0_14px_rgba(239,68,68,0.65)] scale-110' : 'bg-white/15 backdrop-blur-sm hover:bg-white/30'}`
    : `absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 z-30
       ${on ? 'bg-red-500 shadow-[0_0_14px_rgba(239,68,68,0.65)] scale-110' : 'bg-white/90 hover:bg-white hover:scale-110'}`
  return (
    <button onClick={e => { e.stopPropagation(); setOn(v => !v) }} className={base} aria-label="Wishlist">
      <svg width="14" height="14" viewBox="0 0 24 24"
        fill={on ? 'white' : 'none'} stroke={on ? 'white' : (style === 'dark' ? 'white' : 'currentColor')} strokeWidth="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    </button>
  )
}

/** Cart bag SVG */
const BagIcon = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
)

const ENTRANCE = ['entr-fade-up','entr-zoom','entr-left','entr-right','entr-flip','entr-rotate','entr-drop','entr-pop']
const STAGGER  = ['sd-1','sd-2','sd-3','sd-4','sd-5','sd-6','sd-7','sd-8']

/* ══════════════════════════════════════════════════════
   CARD 1 — Classic Dark  ·  fade transition
   Rounded-xl · shimmer sweep · gold glow border
══════════════════════════════════════════════════════ */
function Card1({ product, idx }) {
  const [cart, setCart] = useState(false)
  const [ref, vis] = useReveal()
  const nav = useNavigate()
  const url = product.id ? `/product/${product.id}` : null

  return (
    <div ref={ref}
      onClick={() => url && nav(url)}
      className={`c1-card card-reveal ${vis ? `card-in ${ENTRANCE[idx % 8]} ${STAGGER[idx % 8]}` : ''}
        group relative overflow-hidden cursor-pointer
        bg-[#1a0a05] border border-gold/15 rounded-xl`}
    >
      {/* Image */}
      <div className="c1-img-wrap relative aspect-[4/5] overflow-hidden bg-[#2a0d10]">
        <Slider images={product.images} enterCls="c1-img-enter" exitCls="c1-img-exit" />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/65 to-transparent pointer-events-none z-10"/>
        <Heart />
        {product.badge && (
          <span className="absolute top-3 left-3 z-20 bg-gold text-dark font-lato text-[8px] tracking-[2px] uppercase px-2.5 py-1 font-bold shadow-lg">
            {product.badge}
          </span>
        )}
      </div>
      {/* Info */}
      <div className="p-3 flex items-end justify-between">
        <div>
          <h3 className="font-cormorant text-[12.5px] font-medium text-white/90 leading-snug mb-0.5 group-hover:text-gold-lt transition-colors duration-200">
            {product.name}
          </h3>
          <p className="font-lato text-[11px] font-semibold text-gold">{product.price}</p>
        </div>
        <button onClick={e => { e.stopPropagation(); setCart(v => !v) }}
          className={`w-8 h-8 rounded flex-shrink-0 border flex items-center justify-center transition-all duration-200 active:scale-90
            ${cart ? 'bg-gold border-gold text-dark shadow-[0_0_10px_rgba(212,175,55,0.5)]' : 'border-gold/35 text-gold hover:bg-gold hover:text-dark hover:border-gold hover:scale-110'}`}>
          <BagIcon />
        </button>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   CARD 2 — Zoom Reveal  ·  zoom-in transition
   Sharp corners · gold top-line on hover · ken-burns on hover
══════════════════════════════════════════════════════ */
function Card2({ product, idx }) {
  const [cart, setCart] = useState(false)
  const [ref, vis] = useReveal()
  const nav = useNavigate()
  const url = product.id ? `/product/${product.id}` : null

  return (
    <div ref={ref}
      onClick={() => url && nav(url)}
      className={`c2-card card-reveal ${vis ? `card-in ${ENTRANCE[idx % 8]} ${STAGGER[idx % 8]}` : ''}
        group relative overflow-hidden cursor-pointer
        bg-[#150604] border border-gold/10`}
    >
      {/* Image */}
      <div className="c2-img-wrap relative aspect-[4/5] overflow-hidden bg-[#2a0d10]">
        <Slider images={product.images} enterCls="c2-img-enter" exitCls="c2-img-exit" />
        {/* overlay on hover */}
        <div className="c2-overlay absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70 z-10 pointer-events-none"/>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent pointer-events-none z-10"/>
        <Heart style="dark" />
        {product.badge && (
          <span className="absolute top-3 left-3 z-20 bg-transparent border border-gold text-gold font-lato text-[8px] tracking-[2px] uppercase px-2.5 py-1">
            {product.badge}
          </span>
        )}
        {/* "View" label fades in on hover */}
        <div className="c2-overlay absolute inset-x-0 bottom-6 flex justify-center z-20 pointer-events-none">
          <span className="font-lato text-[9px] tracking-[3px] uppercase text-white/80">✦ View Details ✦</span>
        </div>
      </div>
      {/* Info */}
      <div className="p-3 flex items-center justify-between border-t border-gold/10">
        <div>
          <h3 className="font-cormorant text-[12.5px] text-white/85 leading-snug mb-0.5 group-hover:text-gold transition-colors duration-200">
            {product.name}
          </h3>
          <p className="font-lato text-[11px] font-bold text-gold">{product.price}</p>
        </div>
        <button onClick={e => { e.stopPropagation(); setCart(v => !v) }}
          className={`w-7 h-7 flex-shrink-0 flex items-center justify-center rounded-full transition-all duration-200 active:scale-90
            ${cart ? 'bg-gold text-dark' : 'border border-gold/40 text-gold/70 hover:bg-gold hover:text-dark hover:scale-110'}`}>
          <BagIcon size={12} />
        </button>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   CARD 3 — Slide Transition  ·  slide left/right
   Pill badge · 3D tilt on hover · gold bottom sweep
══════════════════════════════════════════════════════ */
function Card3({ product, idx }) {
  const [cart, setCart] = useState(false)
  const [ref, vis] = useReveal()
  const nav = useNavigate()
  const url = product.id ? `/product/${product.id}` : null

  return (
    <div ref={ref}
      onClick={() => url && nav(url)}
      className={`c3-card card-reveal ${vis ? `card-in ${ENTRANCE[idx % 8]} ${STAGGER[idx % 8]}` : ''}
        group relative overflow-hidden cursor-pointer
        bg-[#180805] border border-[#3a1208]/60 rounded-2xl`}
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-2xl bg-[#2a0d10]">
        <Slider images={product.images} enterCls="c3-img-enter" exitCls="c3-img-exit" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent pointer-events-none z-10"/>
        <Heart />
        {product.badge && (
          <span className="absolute top-3 left-3 z-20 bg-gold/90 text-dark font-lato text-[8px] tracking-[1.5px] uppercase px-3 py-1 rounded-full font-bold shadow-md">
            {product.badge}
          </span>
        )}
      </div>
      {/* Info */}
      <div className={`c3-info p-3 rounded-b-2xl flex items-end justify-between bg-[#180805]`}>
        <div>
          <h3 className="font-cormorant text-[12.5px] text-white/88 leading-snug mb-0.5 group-hover:text-gold-lt transition-colors duration-200">
            {product.name}
          </h3>
          <p className="font-lato text-[11px] font-semibold text-gold">{product.price}</p>
        </div>
        <button onClick={e => { e.stopPropagation(); setCart(v => !v) }}
          className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-200 active:scale-90
            ${cart ? 'bg-gold text-dark shadow-[0_0_12px_rgba(212,175,55,0.4)]' : 'bg-gold/15 text-gold hover:bg-gold hover:text-dark hover:scale-110'}`}>
          <BagIcon />
        </button>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   CARD 4 — Slide-Up  ·  slide-up transition
   Full-cover hover info panel slides up from bottom
══════════════════════════════════════════════════════ */
function Card4({ product, idx }) {
  const [cart, setCart] = useState(false)
  const [ref, vis] = useReveal()
  const nav = useNavigate()
  const url = product.id ? `/product/${product.id}` : null

  return (
    <div ref={ref}
      onClick={() => url && nav(url)}
      className={`c4-card card-reveal ${vis ? `card-in ${ENTRANCE[idx % 8]} ${STAGGER[idx % 8]}` : ''}
        group relative overflow-hidden cursor-pointer
        rounded-xl bg-[#160604] border border-gold/12`}
    >
      {/* Image — fills the whole card */}
      <div className="c4-img-wrap relative aspect-[4/5] overflow-hidden bg-[#2a0d10]">
        <Slider images={product.images} enterCls="c4-img-enter" exitCls="c4-img-exit" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none z-10"/>
        {/* Static bottom info (always visible) */}
        <div className="absolute inset-x-0 bottom-0 z-20 px-3 pb-2 pt-0 pointer-events-none">
          <h3 className="font-cormorant text-[12px] text-white/90 leading-snug mb-0.5">{product.name}</h3>
          <p className="font-lato text-[10.5px] font-semibold text-gold">{product.price}</p>
        </div>
        <Heart style="dark" />
        {product.badge && (
          <span className="absolute top-3 left-3 z-20 bg-maroon text-white font-lato text-[8px] tracking-[2px] uppercase px-2.5 py-1 font-bold">
            {product.badge}
          </span>
        )}
      </div>
      {/* Hover panel slides up */}
      <div className="c4-hover-panel absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#0a0302]/97 via-[#0a0302]/90 to-transparent pt-8 pb-3 px-3 pointer-events-none group-hover:pointer-events-auto">
        <h3 className="font-cormorant text-[13px] font-medium text-white leading-snug mb-1">{product.name}</h3>
        <p className="font-lato text-[11px] font-bold text-gold mb-3">{product.price}</p>
        <div className="flex items-center justify-between">
          <span className="font-lato text-[8.5px] tracking-[2px] uppercase text-gold/60">✦ Tap to view</span>
          <button onClick={e => { e.stopPropagation(); setCart(v => !v) }}
            className={`w-7 h-7 rounded flex items-center justify-center transition-all active:scale-90 pointer-events-auto
              ${cart ? 'bg-gold text-dark' : 'border border-gold/50 text-gold hover:bg-gold hover:text-dark'}`}>
            <BagIcon size={12} />
          </button>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   CARD 5 — Flip  ·  3D flip transition
   Diagonal corner ribbon · scale+shadow hover · price pop
══════════════════════════════════════════════════════ */
function Card5({ product, idx }) {
  const [cart, setCart] = useState(false)
  const [ref, vis] = useReveal()
  const nav = useNavigate()
  const url = product.id ? `/product/${product.id}` : null

  return (
    <div ref={ref}
      onClick={() => url && nav(url)}
      className={`c5-card card-reveal ${vis ? `card-in ${ENTRANCE[idx % 8]} ${STAGGER[idx % 8]}` : ''}
        group relative overflow-hidden cursor-pointer
        bg-[#1a0a05] border border-gold/15 rounded-lg`}
    >
      {/* Diagonal ribbon */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden z-20 pointer-events-none">
        <div className="c5-ribbon">SILK</div>
      </div>

      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#2a0d10]">
        <Slider images={product.images} enterCls="c5-img-enter" exitCls="c5-img-exit" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/65 to-transparent pointer-events-none z-10"/>
        <Heart />
        {product.badge && (
          <span className="absolute top-3 left-3 z-20 bg-[#3D0C11] text-gold font-lato text-[8px] tracking-[2px] uppercase px-2.5 py-1 font-bold border border-gold/30">
            {product.badge}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-3 flex items-end justify-between">
        <div className="c5-price">
          <h3 className="font-cormorant text-[12.5px] text-white/90 leading-snug mb-0.5 group-hover:text-gold transition-colors">
            {product.name}
          </h3>
          <p className="font-lato text-[11px] font-bold text-gold">{product.price}</p>
        </div>
        <button onClick={e => { e.stopPropagation(); setCart(v => !v) }}
          className={`w-8 h-8 flex-shrink-0 border flex items-center justify-center transition-all duration-200 active:scale-90
            ${cart ? 'bg-gold border-gold text-dark' : 'border-gold/30 text-gold/70 hover:bg-gold hover:text-dark hover:border-gold hover:scale-110'}`}>
          <BagIcon />
        </button>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   CARD 6 — Ken Burns  ·  pan-zoom transition
   Left gold bar · horizontal-feel · continuous kb on hover
══════════════════════════════════════════════════════ */
function Card6({ product, idx }) {
  const [cart, setCart] = useState(false)
  const [ref, vis] = useReveal()
  const nav = useNavigate()
  const url = product.id ? `/product/${product.id}` : null
  const [cur, setCur] = useState(0)
  const [prev, setPrev] = useState(null)
  const [busy, setBusy] = useState(false)

  const go = (next) => {
    if (busy || next === cur) return
    setPrev(cur); setCur(next); setBusy(true)
  }
  useEffect(() => {
    const t = setInterval(() => go((cur + 1) % product.images.length), 3600)
    return () => clearInterval(t)
  }, [cur, busy])
  useEffect(() => {
    if (!busy) return
    const t = setTimeout(() => { setPrev(null); setBusy(false) }, 800)
    return () => clearTimeout(t)
  }, [busy])

  return (
    <div ref={ref}
      onClick={() => url && nav(url)}
      className={`c6-card card-reveal ${vis ? `card-in ${ENTRANCE[idx % 8]} ${STAGGER[idx % 8]}` : ''}
        group relative overflow-hidden cursor-pointer
        bg-[#130503] border border-gold/10 rounded-xl`}
    >
      {/* Image — Ken-Burns continuous on hover */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#2a0d10]">
        {product.images.map((src, i) => {
          const isCur  = i === cur
          const isPrev = i === prev && busy
          if (!isCur && !isPrev) return null
          return (
            <img key={i} src={src} alt=""
              className={`absolute inset-0 w-full h-full object-cover object-top
                ${isCur ? 'c6-img-enter' : 'c6-img-exit'}
                ${isCur ? 'c6-cur-img' : ''}`}
            />
          )
        })}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none z-10"/>

        {/* Arrows */}
        <button onClick={e => { e.stopPropagation(); go((cur - 1 + product.images.length) % product.images.length) }}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-6 h-6 bg-black/55 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <button onClick={e => { e.stopPropagation(); go((cur + 1) % product.images.length) }}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 bg-black/55 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
          {product.images.map((_, i) => (
            <button key={i} onClick={e => { e.stopPropagation(); go(i) }}
              className={`rounded-full transition-all duration-300 ${i === cur ? 'w-4 h-1.5 bg-gold' : 'w-1.5 h-1.5 bg-white/40'}`}/>
          ))}
        </div>

        <Heart style="dark" />
        {product.badge && (
          <span className="absolute top-3 left-3 z-20 bg-black/60 backdrop-blur-sm text-gold border border-gold/40 font-lato text-[8px] tracking-[2px] uppercase px-2.5 py-1 rounded-sm">
            {product.badge}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-3 flex items-end justify-between border-t border-gold/10">
        <div>
          <p className="font-lato text-[8px] tracking-[2px] uppercase text-gold/50 mb-0.5">Pure Silk</p>
          <h3 className="font-cormorant text-[12.5px] text-white/88 leading-snug mb-0.5 group-hover:text-gold-lt transition-colors">
            {product.name}
          </h3>
          <p className="font-lato text-[11px] font-semibold text-gold">{product.price}</p>
        </div>
        <button onClick={e => { e.stopPropagation(); setCart(v => !v) }}
          className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center transition-all duration-200 active:scale-90
            ${cart ? 'bg-gold text-dark' : 'bg-gold/10 text-gold hover:bg-gold hover:text-dark hover:scale-110'}`}>
          <BagIcon />
        </button>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   CARD 7 — Rotate Transition  ·  rotate in/out
   Big number watermark · slight card tilt hover · gold bottom bar
══════════════════════════════════════════════════════ */
function Card7({ product, idx }) {
  const [cart, setCart] = useState(false)
  const [ref, vis] = useReveal()
  const nav = useNavigate()
  const url = product.id ? `/product/${product.id}` : null
  const num = String(idx + 1).padStart(2, '0')

  return (
    <div ref={ref}
      onClick={() => url && nav(url)}
      className={`c7-card card-reveal ${vis ? `card-in ${ENTRANCE[idx % 8]} ${STAGGER[idx % 8]}` : ''}
        group relative overflow-hidden cursor-pointer
        bg-[#160504] border border-[#3a1208]/50 rounded-none`}
    >
      {/* Big watermark number */}
      <div className="c7-num absolute -bottom-2 -right-1 font-cormorant text-[90px] font-bold text-gold/10 leading-none pointer-events-none select-none z-0">
        {num}
      </div>

      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#2a0d10] z-10">
        <Slider images={product.images} enterCls="c7-img-enter" exitCls="c7-img-exit" />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/70 to-transparent pointer-events-none z-10"/>
        <Heart />
        {product.badge && (
          <span className="absolute top-0 left-0 z-20 bg-gold text-dark font-lato text-[8px] tracking-[1.5px] uppercase px-3 py-1.5 font-bold">
            {product.badge}
          </span>
        )}
        {/* Sequence tag bottom-left */}
        <div className="absolute bottom-3 left-3 z-20">
          <span className="font-cormorant text-[22px] font-light text-white/50 leading-none">{num}.</span>
        </div>
      </div>

      {/* Info */}
      <div className="relative z-10 p-3 flex items-end justify-between">
        <div>
          <h3 className="font-cormorant text-[12.5px] text-white/88 leading-snug mb-0.5 group-hover:text-gold transition-colors">
            {product.name}
          </h3>
          <p className="font-lato text-[11px] font-semibold text-gold">{product.price}</p>
        </div>
        <button onClick={e => { e.stopPropagation(); setCart(v => !v) }}
          className={`w-8 h-8 flex-shrink-0 flex items-center justify-center transition-all duration-200 active:scale-90
            ${cart ? 'bg-gold text-dark' : 'text-gold/60 hover:text-gold hover:scale-125'}`}>
          <BagIcon />
        </button>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   CARD 8 — Pop / Spring  ·  zoom-out pop transition
   Full image bg · sticky bottom bar · ring pulse hover
══════════════════════════════════════════════════════ */
function Card8({ product, idx }) {
  const [cart, setCart] = useState(false)
  const [ref, vis] = useReveal()
  const nav = useNavigate()
  const url = product.id ? `/product/${product.id}` : null

  return (
    <div ref={ref}
      onClick={() => url && nav(url)}
      className={`c8-card card-reveal ${vis ? `card-in ${ENTRANCE[idx % 8]} ${STAGGER[idx % 8]}` : ''}
        group relative overflow-hidden cursor-pointer rounded-xl`}
    >
      {/* Full-bleed image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#2a0d10]">
        <Slider images={product.images} enterCls="c8-img-enter" exitCls="c8-img-exit" />
        {/* strong bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none z-10"/>
        <Heart style="dark" />
        {product.badge && (
          <span className="absolute top-3 left-3 z-20 bg-white/15 backdrop-blur-md text-white border border-white/25 font-lato text-[8px] tracking-[2px] uppercase px-2.5 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        {/* Info overlay at the bottom — always visible */}
        <div className="c8-info-bar absolute inset-x-0 bottom-0 z-20 px-3 pb-3 pt-6 bg-transparent pointer-events-none group-hover:pointer-events-auto">
          <p className="font-lato text-[8px] tracking-[2.5px] uppercase text-gold/70 mb-0.5">Arulmathi Boutique</p>
          <h3 className="font-cormorant text-[13px] font-medium text-white leading-snug mb-1">{product.name}</h3>
          <div className="flex items-center justify-between">
            <p className="font-lato text-[12px] font-bold text-gold">{product.price}</p>
            <button onClick={e => { e.stopPropagation(); setCart(v => !v) }}
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90 pointer-events-auto
                ${cart ? 'bg-gold text-dark shadow-[0_0_10px_rgba(212,175,55,0.5)]' : 'bg-white/15 text-white hover:bg-gold hover:text-dark hover:scale-110'}`}>
              <BagIcon size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   CARD ROUTER — picks the right card component by index
══════════════════════════════════════════════════════ */
const CARD_COMPONENTS = [Card1, Card2, Card3, Card4, Card5, Card6, Card7, Card8]

function BuyNow({ product }) {
  return <Link to={`/product/${product.id}`} className="collection-buy-now">Buy Now</Link>
}

function ProductCard({ product, cardIndex, showBuyNow = false }) {
  const Component = CARD_COMPONENTS[cardIndex % CARD_COMPONENTS.length]
  return <div className="min-w-0"><Component product={product} idx={cardIndex} />{showBuyNow && product.id && <BuyNow product={product} />}</div>
}

/* ══════════════════════════════════════════════════════
   MAIN CollectionPage
══════════════════════════════════════════════════════ */
export default function CollectionPage({
  title, scriptTitle, heroImage,
  heroBg = 'bg-maroon', eyebrow, breadcrumb,
  filters = [], products = [], variant = 'default', heroDescription = '',
}) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [sortBy, setSortBy]             = useState('featured')
  const isBridal                        = variant === 'bridal'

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
        <div className="max-w-[1280px] mx-auto px-6 py-3 flex items-center gap-2 font-lato text-[11px] text-white/40 flex-wrap">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>›</span>
          <button onClick={() => { window.location.href = '/#collections' }} className="hover:text-gold transition-colors">Collections</button>
          <span>›</span>
          <span className="text-gold/70">{breadcrumb}</span>
        </div>
      </div>

      {/* Hero Banner */}
      <section className={`relative flex items-center overflow-hidden ${isBridal ? 'min-h-[88vh] bg-[#1a0508]' : `h-[50vh] md:h-[60vh] justify-center ${heroBg}`}`}>
        <div className="absolute inset-0">
          <img src={heroImage} alt={title} className="w-full h-full object-cover object-center"/>
          <div className={`absolute inset-0 ${isBridal ? 'bg-gradient-to-r from-[#0a0302]/75 via-[#0a0302]/35 to-[#0a0302]/5' : 'bg-dark/60'}`}/>
        </div>
        <div className={`relative z-10 px-6 ${isBridal ? 'max-w-[560px] md:ml-10 lg:ml-16 text-left' : 'text-center'}`}>
          <p className={`font-lato text-[10px] tracking-[3px] uppercase text-gold mb-4 ${isBridal ? 'flex items-center gap-2.5' : ''}`}>
            <span>✦</span> {eyebrow}
          </p>
          <h1 className={`font-cormorant font-light text-white leading-tight mb-1 ${isBridal ? 'text-[clamp(36px,5vw,68px)]' : 'text-[clamp(36px,5vw,72px)]'}`}>{title}</h1>
          <h2 className={`font-great-vibes leading-none mb-6 ${isBridal ? 'text-[clamp(56px,8vw,100px)] text-gold-lt' : 'text-[clamp(44px,6vw,88px)] text-gold'}`}>{scriptTitle}</h2>
          {isBridal && (
            <p className="font-lato text-[13.5px] font-light text-white/75 leading-[1.75] mb-8 max-w-[520px]">
              {heroDescription || 'Discover timeless pure silk sarees woven for radiant celebrations and heirloom memories.'}
            </p>
          )}
          <a href="#collection-grid"
            onClick={e => { e.preventDefault(); document.getElementById('collection-grid')?.scrollIntoView({ behavior:'smooth' }) }}
            className={`inline-block px-7 py-3 font-lato text-[10px] tracking-[2px] uppercase transition-all ${isBridal ? 'bg-gold text-dark font-bold hover:bg-gold-lt hover:-translate-y-0.5' : 'border border-gold text-gold hover:bg-gold hover:text-dark'}`}>
            EXPLORE COLLECTION →
          </a>
        </div>
      </section>

      {/* Collection Grid */}
      <section id="collection-grid" className={`py-14 md:py-20 ${isBridal ? 'px-4 sm:px-6 bg-[#0f0705]' : 'px-6 bg-offwhite'}`}>
        <div className="max-w-[1280px] mx-auto">

          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <p className="font-lato text-[10px] tracking-[2.5px] uppercase text-gold mb-1">✦ OUR {eyebrow}</p>
              <h2 className={`font-cormorant text-[clamp(22px,2.5vw,34px)] font-normal ${isBridal ? 'text-white' : 'text-dark'}`}>
                {title} {scriptTitle}
                <span className="block mt-1">
                  <svg width="140" height="14" viewBox="0 0 140 14">
                    <path d="M0 7 Q35 1 70 7 Q105 13 140 7" stroke="#D4AF37" strokeWidth="1.2" fill="none"/>
                  </svg>
                </span>
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <label className={`font-lato text-[11px] uppercase tracking-wider ${isBridal ? 'text-white/50' : 'text-text-mid'}`}>Sort By:</label>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                className={`font-lato text-[11px] border px-3 py-2 outline-none ${isBridal ? 'bg-[#1a0a05] border-gold/30 text-white/85' : 'bg-white border-dark/20'}`}>
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Filter Tabs */}
          {filters.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              <button onClick={() => setActiveFilter('all')}
                className={`font-lato text-[10px] tracking-[1.5px] uppercase px-4 py-2 border transition-all ${
                  activeFilter === 'all'
                    ? isBridal ? 'bg-gold text-dark border-gold font-bold' : 'bg-dark text-white border-dark'
                    : isBridal ? 'border-white/15 text-white/60 hover:border-gold hover:text-gold' : 'border-dark/30 text-dark/70 hover:border-dark hover:text-dark'
                }`}>ALL</button>
              {filters.map(f => (
                <button key={f.value} onClick={() => setActiveFilter(f.value)}
                  className={`font-lato text-[10px] tracking-[1.5px] uppercase px-4 py-2 border transition-all ${
                    activeFilter === f.value
                      ? isBridal ? 'bg-gold text-dark border-gold font-bold' : 'bg-dark text-white border-dark'
                      : isBridal ? 'border-white/15 text-white/60 hover:border-gold hover:text-gold' : 'border-dark/30 text-dark/70 hover:border-dark hover:text-dark'
                  }`}>{f.label}</button>
              ))}
            </div>
          )}

          {/* Product Grid */}
          <div className={`grid ${isBridal
            ? 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'}`}>
            {sorted.map((product, i) => (
              <ProductCard key={product.id || i} product={product} cardIndex={i} showBuyNow={isBridal} />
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
