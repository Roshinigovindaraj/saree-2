import { useState, useEffect } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

/* ─── Static product data (bridal collection) ─── */
const allProducts = [
  {
    id: 'royal-kanchipuram-bridal-silk',
    name: 'Royal Kanchipuram Bridal Silk Saree',
    brand: 'Arulmathi Boutique',
    badge: 'NEW',
    price: 24800,
    mrp: 42000,
    category: 'royal-kanchipuram',
    collection: 'bridal',
    rating: 4.8,
    reviewCount: 42,
    bought: '50+ bought in past month',
    inStock: true,
    images: ['/images/red-pose1.png', '/images/red-pose2.png', '/images/red-pose3.png'],
    colors: ['#7B1C1C', '#1C3D7B', '#1C6B3A'],
    description: [
      'Fabric: Pure Kanchipuram Silk; Blouse Fabric: Soft Silk. Work: Zari Woven Jacquard Stylish Sari.',
      'Saree Length: 5.30 Meter, Blouse Piece Length: 0.80 Meter (Unstitched, Attached With Saree).',
      'Soft Finished, Comfortable To Wear and Easy To Take Fleets. Size-Free Size.',
      'Saree is Not Transparent. Package Included: Beautiful traditional saree with blouse piece.',
      'Occasion: Formal Wear, Wedding, Party, Festival.',
    ],
    highlights: {
      'Material composition': 'Pure Silk',
      'Weave type': 'Kanchipuram',
      'Occasion type': 'Wedding / Bridal',
      'Included components': 'With blouse piece',
      'Care instructions': 'Dry Clean Only',
      'Country of Origin': 'India',
    },
    details: {
      'Product Dimensions': '30 x 28 x 2 cm; 450 g',
      'Country of Origin': 'India',
      'Department': 'Womens',
      'Manufacturer': 'Arulmathi Boutique',
    },
    offers: [
      { title: 'Cashback', desc: 'Upto ₹500 cashback on select cards', link: '1 offer >' },
      { title: 'Bank Offer', desc: 'Upto ₹1,500 discount on select Credit Cards', link: '1 offer >' },
      { title: 'Partner Offer', desc: 'Buy more, save more on bulk orders', link: '1 offer >' },
    ],
  },
  {
    id: 'temple-gold-zari-bridal',
    name: 'Temple Gold Zari Bridal Silk Saree',
    brand: 'Arulmathi Boutique',
    price: 26500,
    mrp: 45000,
    category: 'wedding-gold-zari',
    collection: 'bridal',
    rating: 4.7,
    reviewCount: 35,
    bought: '30+ bought in past month',
    inStock: true,
    images: ['/images/sec-pose1.png', '/images/sec-pose2.png', '/images/sec-pose5.png'],
    colors: ['#8B1A1A', '#4A1A5E'],
    description: [
      'Fabric: Pure Silk with heavy gold zari border. Blouse Fabric: Matching silk blouse.',
      'Saree Length: 5.50 Meter, Blouse Piece: 0.80 Meter (Unstitched).',
      'Rich temple motifs woven throughout with intricate pallu design.',
      'Ideal for wedding ceremonies and grand bridal occasions.',
      'Occasion: Wedding, Reception, Festival.',
    ],
    highlights: {
      'Material composition': 'Pure Silk with Gold Zari',
      'Weave type': 'Kanchipuram',
      'Occasion type': 'Wedding',
      'Included components': 'With blouse piece',
      'Care instructions': 'Dry Clean Only',
      'Country of Origin': 'India',
    },
    details: {
      'Product Dimensions': '32 x 30 x 2 cm; 520 g',
      'Country of Origin': 'India',
      'Department': 'Womens',
      'Manufacturer': 'Arulmathi Boutique',
    },
    offers: [
      { title: 'Cashback', desc: 'Upto ₹500 cashback on select cards', link: '1 offer >' },
      { title: 'Bank Offer', desc: 'Upto ₹1,500 discount on select Credit Cards', link: '1 offer >' },
      { title: 'Partner Offer', desc: 'Buy more, save more on bulk orders', link: '1 offer >' },
    ],
  },
  {
    id: 'heritage-peacock-bridal',
    name: 'Heritage Peacock Bridal Silk Saree',
    brand: 'Arulmathi Boutique',
    price: 28900,
    mrp: 48000,
    category: 'heritage-silk',
    collection: 'bridal',
    rating: 4.9,
    reviewCount: 58,
    bought: '20+ bought in past month',
    inStock: true,
    images: ['/images/3-pose1.png', '/images/3-pose2.png', '/images/3-pose4.png'],
    colors: ['#1A5E3A', '#8B1A1A'],
    description: [
      'Fabric: Pure Heritage Silk with peacock motif woven in gold zari.',
      'Saree Length: 5.30 Meter, Blouse Piece Length: 0.80 Meter (Unstitched).',
      'Exquisite peacock motifs on pallu and border — a timeless heirloom piece.',
      'Package Included: Beautiful traditional saree with blouse piece.',
      'Occasion: Bridal, Wedding, Grand Ceremonies.',
    ],
    highlights: {
      'Material composition': 'Pure Heritage Silk',
      'Weave type': 'Kanchipuram Peacock',
      'Occasion type': 'Bridal / Wedding',
      'Included components': 'With blouse piece',
      'Care instructions': 'Dry Clean Only',
      'Country of Origin': 'India',
    },
    details: {
      'Product Dimensions': '30 x 28 x 2 cm; 480 g',
      'Country of Origin': 'India',
      'Department': 'Womens',
      'Manufacturer': 'Arulmathi Boutique',
    },
    offers: [
      { title: 'Cashback', desc: 'Upto ₹500 cashback on select cards', link: '1 offer >' },
      { title: 'Bank Offer', desc: 'Upto ₹1,500 discount on select Credit Cards', link: '1 offer >' },
      { title: 'Partner Offer', desc: 'Buy more, save more on bulk orders', link: '1 offer >' },
    ],
  },
  {
    id: 'muhurtham-gold-bridal',
    name: 'Muhurtham Gold Bridal Silk Saree',
    brand: 'Arulmathi Boutique',
    price: 23700,
    mrp: 39000,
    category: 'muhurtham',
    collection: 'bridal',
    rating: 4.6,
    reviewCount: 29,
    bought: '15+ bought in past month',
    inStock: true,
    images: ['/images/4-pose2.png', '/images/4-pose1.png', '/images/4-pose4.png'],
    colors: ['#C8A200', '#8B1A1A'],
    description: [
      'Fabric: Pure Silk with auspicious muhurtham motifs in gold zari.',
      'Saree Length: 5.30 Meter, Blouse Piece: 0.80 Meter (Unstitched).',
      'Specially designed for muhurtham (wedding ceremony) wear.',
      'Rich gold border with traditional temple motifs throughout.',
      'Occasion: Wedding Ceremony, Reception, Festival.',
    ],
    highlights: {
      'Material composition': 'Pure Silk',
      'Weave type': 'Kanchipuram',
      'Occasion type': 'Muhurtham / Wedding',
      'Included components': 'With blouse piece',
      'Care instructions': 'Dry Clean Only',
      'Country of Origin': 'India',
    },
    details: {
      'Product Dimensions': '30 x 28 x 2 cm; 450 g',
      'Country of Origin': 'India',
      'Department': 'Womens',
      'Manufacturer': 'Arulmathi Boutique',
    },
    offers: [
      { title: 'Cashback', desc: 'Upto ₹500 cashback on select cards', link: '1 offer >' },
      { title: 'Bank Offer', desc: 'Upto ₹1,500 discount on select Credit Cards', link: '1 offer >' },
      { title: 'Partner Offer', desc: 'Buy more, save more on bulk orders', link: '1 offer >' },
    ],
  },
  {
    id: 'temple-bridal-silk',
    name: 'Temple Bridal Silk Saree',
    brand: 'Arulmathi Boutique',
    price: 32000,
    mrp: 55000,
    category: 'temple-bridal',
    collection: 'bridal',
    rating: 5.0,
    reviewCount: 67,
    bought: '40+ bought in past month',
    inStock: true,
    images: ['/images/red-pose1.png', '/images/red-pose2.png', '/images/red-pose3.png'],
    colors: ['#8B1A1A', '#C8A200', '#1A3A5E'],
    description: [
      'Fabric: Premium Kanchipuram Silk with dense temple motifs in pure gold zari.',
      'Saree Length: 5.50 Meter, Blouse Piece: 0.80 Meter (Unstitched).',
      'Each motif tells a story of South Indian temple architecture and divine artistry.',
      'Heirloom quality — a piece to be passed down through generations.',
      'Occasion: Grand Wedding, Bridal, Temple Ceremony.',
    ],
    highlights: {
      'Material composition': 'Premium Kanchipuram Silk',
      'Weave type': 'Temple Kanchipuram',
      'Occasion type': 'Grand Bridal / Temple',
      'Included components': 'With blouse piece',
      'Care instructions': 'Dry Clean Only',
      'Country of Origin': 'India',
    },
    details: {
      'Product Dimensions': '32 x 30 x 2 cm; 550 g',
      'Country of Origin': 'India',
      'Department': 'Womens',
      'Manufacturer': 'Arulmathi Boutique',
    },
    offers: [
      { title: 'Cashback', desc: 'Upto ₹500 cashback on select cards', link: '1 offer >' },
      { title: 'Bank Offer', desc: 'Upto ₹1,500 discount on select Credit Cards', link: '1 offer >' },
      { title: 'Partner Offer', desc: 'Buy more, save more on bulk orders', link: '1 offer >' },
    ],
  },
  {
    id: 'traditional-red-bridal',
    name: 'Traditional Red Bridal Saree',
    brand: 'Arulmathi Boutique',
    price: 19500,
    mrp: 32000,
    category: 'traditional-red',
    collection: 'bridal',
    rating: 4.5,
    reviewCount: 21,
    inStock: true,
    images: ['/images/sec-pose1.png', '/images/sec-pose2.png', '/images/sec-pose5.png'],
    colors: ['#8B0000', '#C8A200'],
    description: [
      'Fabric: Pure Silk in auspicious deep red with gold zari border.',
      'Saree Length: 5.30 Meter, Blouse Piece: 0.80 Meter (Unstitched).',
      'Traditional red — the most auspicious bridal colour in South Indian tradition.',
      'Gold zari pallu with intricate traditional motifs.',
      'Occasion: Wedding, Bridal, Festival.',
    ],
    highlights: {
      'Material composition': 'Pure Silk',
      'Weave type': 'Traditional Kanchipuram',
      'Occasion type': 'Bridal / Wedding',
      'Included components': 'With blouse piece',
      'Care instructions': 'Dry Clean Only',
      'Country of Origin': 'India',
    },
    details: {
      'Product Dimensions': '30 x 28 x 2 cm; 440 g',
      'Country of Origin': 'India',
      'Department': 'Womens',
      'Manufacturer': 'Arulmathi Boutique',
    },
    offers: [
      { title: 'Cashback', desc: 'Upto ₹500 cashback on select cards', link: '1 offer >' },
      { title: 'Bank Offer', desc: 'Upto ₹1,500 discount on select Credit Cards', link: '1 offer >' },
      { title: 'Partner Offer', desc: 'Buy more, save more on bulk orders', link: '1 offer >' },
    ],
  },
  {
    id: 'grand-zari-bridal-silk',
    name: 'Grand Zari Bridal Silk',
    brand: 'Arulmathi Boutique',
    price: 35200,
    mrp: 60000,
    category: 'wedding-gold-zari',
    collection: 'bridal',
    rating: 4.9,
    reviewCount: 73,
    bought: '60+ bought in past month',
    inStock: true,
    images: ['/images/m-saree1.png', '/images/sareer-1.png', '/images/saree-4.png'],
    colors: ['#8B1A1A', '#4A1A5E', '#C8A200'],
    description: [
      'Fabric: Grand pure silk with heavy all-over gold zari work.',
      'Saree Length: 5.50 Meter, Blouse Piece: 0.80 Meter (Unstitched).',
      'Statement bridal piece with dramatic gold zari covering the entire saree body.',
      'Rich heavy weight saree designed for the grandest of occasions.',
      'Occasion: Grand Bridal, Wedding Reception, Sangeet.',
    ],
    highlights: {
      'Material composition': 'Pure Silk + Heavy Gold Zari',
      'Weave type': 'Grand Zari Kanchipuram',
      'Occasion type': 'Grand Bridal',
      'Included components': 'With blouse piece',
      'Care instructions': 'Dry Clean Only',
      'Country of Origin': 'India',
    },
    details: {
      'Product Dimensions': '35 x 30 x 3 cm; 600 g',
      'Country of Origin': 'India',
      'Department': 'Womens',
      'Manufacturer': 'Arulmathi Boutique',
    },
    offers: [
      { title: 'Cashback', desc: 'Upto ₹500 cashback on select cards', link: '1 offer >' },
      { title: 'Bank Offer', desc: 'Upto ₹1,500 discount on select Credit Cards', link: '1 offer >' },
      { title: 'Partner Offer', desc: 'Buy more, save more on bulk orders', link: '1 offer >' },
    ],
  },
  {
    id: 'kanjivaram-heritage-bride',
    name: 'Kanjivaram Heritage Bride',
    brand: 'Arulmathi Boutique',
    price: 27800,
    mrp: 46000,
    category: 'royal-kanchipuram',
    collection: 'bridal',
    rating: 4.8,
    reviewCount: 44,
    bought: '25+ bought in past month',
    inStock: true,
    images: ['/images/m-saree2.png', '/images/saree-5.png', '/images/m-saree3.png'],
    colors: ['#1C3D7B', '#8B1A1A'],
    description: [
      'Fabric: Authentic Kanjivaram (Kanchipuram) pure mulberry silk.',
      'Saree Length: 5.30 Meter, Blouse Piece: 0.80 Meter (Unstitched).',
      'Woven by master weavers with decades of traditional craftsmanship.',
      'Heritage piece with classic checks and temple border design.',
      'Occasion: Bridal, Wedding, Traditional Functions.',
    ],
    highlights: {
      'Material composition': 'Pure Mulberry Silk',
      'Weave type': 'Kanjivaram Heritage',
      'Occasion type': 'Bridal / Traditional',
      'Included components': 'With blouse piece',
      'Care instructions': 'Dry Clean Only',
      'Country of Origin': 'India',
    },
    details: {
      'Product Dimensions': '30 x 28 x 2 cm; 470 g',
      'Country of Origin': 'India',
      'Department': 'Womens',
      'Manufacturer': 'Arulmathi Boutique',
    },
    offers: [
      { title: 'Cashback', desc: 'Upto ₹500 cashback on select cards', link: '1 offer >' },
      { title: 'Bank Offer', desc: 'Upto ₹1,500 discount on select Credit Cards', link: '1 offer >' },
      { title: 'Partner Offer', desc: 'Buy more, save more on bulk orders', link: '1 offer >' },
    ],
  },
]

/* ─── Star Rating ─── */
function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => {
        const filled = rating >= s
        const half = !filled && rating >= s - 0.5
        return (
          <svg key={s} width="14" height="14" viewBox="0 0 24 24">
            {half ? (
              <>
                <defs>
                  <linearGradient id={`half-${s}`}>
                    <stop offset="50%" stopColor="#D4AF37" />
                    <stop offset="50%" stopColor="#D4AF3733" />
                  </linearGradient>
                </defs>
                <path fill={`url(#half-${s})`} d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </>
            ) : (
              <path
                fill={filled ? '#D4AF37' : '#D4AF3733'}
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              />
            )}
          </svg>
        )
      })}
    </div>
  )
}

/* ─── Accordion Section ─── */
function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-gold/15">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between py-4 font-cormorant text-[17px] font-medium text-white/90 text-left hover:text-gold transition-colors"
      >
        {title}
        <svg
          className={`transition-transform duration-200 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
          width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="2"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-[600px] pb-5' : 'max-h-0'}`}>
        {children}
      </div>
    </div>
  )
}

/* ─── Related Product Card ─── */
function RelatedCard({ product }) {
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100)
  return (
    <Link
      to={`/product/${product.id}`}
      className="group block bg-[#1a0a05] border border-gold/15 rounded-xl overflow-hidden hover:border-gold/40 hover:shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1"
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-3">
        <p className="font-cormorant text-[13px] text-white/85 leading-snug mb-1 line-clamp-2">{product.name}</p>
        <div className="flex items-center gap-2">
          <span className="font-lato text-sm font-semibold text-gold">₹{product.price.toLocaleString('en-IN')}</span>
          <span className="font-lato text-[10px] text-white/35 line-through">₹{product.mrp.toLocaleString('en-IN')}</span>
          <span className="font-lato text-[10px] text-green-400">-{discount}%</span>
        </div>
      </div>
    </Link>
  )
}

/* ─── Main ProductDetailPage ─── */
export default function ProductDetailPage() {
  const { id } = useParams()
  const product = allProducts.find(p => p.id === id) || allProducts[0]
  const related = allProducts.filter(p => p.id !== product.id && p.collection === product.collection).slice(0, 4)

  // Scroll to top when product changes
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  const [activeImg, setActiveImg] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)
  const [isHoverZooming, setIsHoverZooming] = useState(false)
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 18 })
  const [qty, setQty] = useState(1)
  const [inCart, setInCart] = useState(false)
  const [inWishlist, setInWishlist] = useState(false)
  const [selectedColor, setSelectedColor] = useState(0)
  const [pincode, setPincode] = useState('')
  const [pincodeChecked, setPincodeChecked] = useState(false)

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100)

  const selectImage = (index, keepZoomOpen = false) => {
    setActiveImg(index)
    setIsHoverZooming(false)
    if (!keepZoomOpen) setIsZoomed(false)
  }

  const showPrevImage = (keepZoomOpen = false) => {
    selectImage((activeImg - 1 + product.images.length) % product.images.length, keepZoomOpen)
  }

  const showNextImage = (keepZoomOpen = false) => {
    selectImage((activeImg + 1) % product.images.length, keepZoomOpen)
  }

  const handleImageZoomMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width) * 100
    const y = ((event.clientY - bounds.top) / bounds.height) * 100

    setZoomPosition({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    })
    setIsHoverZooming(true)
  }

  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div className="pt-[68px] bg-dark border-b border-gold/15">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 font-lato text-[11px] text-white/40 flex-wrap">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>›</span>
          <Link to="/bridal" className="hover:text-gold transition-colors">Bridal Silk Sarees</Link>
          <span>›</span>
          <span className="text-gold/70 truncate max-w-[200px]">{product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="bg-[#0f0705] min-h-screen">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 lg:py-12">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">

            {/* ── Left: Image Gallery ── */}
            <div className="lg:w-[420px] xl:w-[460px] flex-shrink-0">
              <div className="flex gap-3">
                {/* Thumbnails */}
                <div className="flex flex-col gap-2 flex-shrink-0">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => selectImage(i)}
                      className={`w-[52px] h-[64px] rounded overflow-hidden border-2 transition-all ${
                        i === activeImg ? 'border-gold' : 'border-gold/20 hover:border-gold/50'
                      }`}
                    >
                      <img src={img} alt={`thumb-${i}`} className="w-full h-full object-cover object-top" />
                    </button>
                  ))}
                </div>

                {/* Main Image */}
                <div
                  className="group relative flex-1 aspect-[3/4] rounded-xl overflow-hidden bg-[#1a0a05] border border-gold/15 cursor-zoom-in"
                  onMouseMove={handleImageZoomMove}
                  onMouseEnter={handleImageZoomMove}
                  onMouseLeave={() => setIsHoverZooming(false)}
                  onClick={() => setIsZoomed(true)}
                >
                  {product.badge && (
                    <span className="absolute top-3 left-3 z-20 bg-gold text-dark font-lato text-[9px] tracking-[2px] uppercase px-2.5 py-1 font-bold">
                      {product.badge}
                    </span>
                  )}
                  <img
                    src={product.images[activeImg]}
                    alt={product.name}
                    className={`w-full h-full object-cover object-top transition-transform duration-300 ${
                      isHoverZooming ? 'scale-[1.015]' : 'group-hover:scale-[1.02]'
                    }`}
                  />
                  <div
                    className={`absolute inset-0 z-10 hidden lg:block pointer-events-none bg-no-repeat transition-opacity duration-150 ${
                      isHoverZooming ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{
                      backgroundImage: `url(${product.images[activeImg]})`,
                      backgroundSize: '245%',
                      backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                    }}
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      setIsZoomed(true)
                    }}
                    className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full border border-white/15 bg-dark/80 text-white flex items-center justify-center hover:bg-gold hover:text-dark hover:border-gold transition-colors shadow-[0_6px_18px_rgba(0,0,0,0.35)]"
                    aria-label="Zoom in product image"
                    title="Zoom in"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="7" />
                      <path d="m20 20-3.5-3.5" />
                      <path d="M8 11h6" />
                      <path d="M11 8v6" />
                    </svg>
                  </button>
                  {/* Nav arrows */}
                  <button
                    onClick={(event) => {
                      event.stopPropagation()
                      showPrevImage()
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-dark/70 rounded-full flex items-center justify-center hover:bg-dark transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                  </button>
                  <button
                    onClick={(event) => {
                      event.stopPropagation()
                      showNextImage()
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-dark/70 rounded-full flex items-center justify-center hover:bg-dark transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="mt-5 grid grid-cols-4 gap-2 border border-gold/15 rounded-xl px-3 py-4 bg-[#1a0a05]">
                {[
                  { icon: '↩', label: '10 DAYS RETURN', sub: '& Exchange' },
                  { icon: '🚚', label: 'FREE DELIVERY', sub: '' },
                  { icon: '🛡', label: 'SECURE PAY', sub: '' },
                  { icon: '🎧', label: '24/7 SUPPORT', sub: '' },
                ].map((b, i) => (
                  <div key={i} className="flex flex-col items-center text-center gap-1">
                    <span className="text-gold text-lg">{b.icon}</span>
                    <span className="font-lato text-[8.5px] tracking-[1px] text-white/70 uppercase leading-tight">{b.label}</span>
                    {b.sub && <span className="font-lato text-[8px] text-white/40">{b.sub}</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* ── Middle: Product Info + Accordions ── */}
            <div className="flex-1 min-w-0">
              {/* Brand */}
              <p className="font-lato text-[11px] tracking-[2px] text-gold uppercase mb-2">
                Brand: {product.brand}
              </p>

              {/* Title */}
              <h1 className="font-cormorant text-[clamp(22px,3vw,32px)] font-normal text-white leading-tight mb-3">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-2">
                <Stars rating={product.rating} />
                <button className="font-lato text-[12px] text-gold underline underline-offset-2 hover:text-gold-lt transition-colors">
                  {product.reviewCount} ratings
                </button>
              </div>
              {product.bought && (
                <p className="font-lato text-[12px] text-gold/70 mb-5">{product.bought}</p>
              )}

              {/* Divider */}
              <div className="border-t border-gold/10 mb-5" />

              {/* Price Block */}
              <div className="mb-5">
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="bg-[#3D1515] text-[#FF6B6B] font-lato text-sm font-bold px-2 py-0.5 rounded">
                    -{discount}%
                  </span>
                  <span className="font-cormorant text-[clamp(28px,4vw,40px)] font-semibold text-white">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="font-lato text-[12px] text-white/40">
                  M.R.P.: <span className="line-through">₹{product.mrp.toLocaleString('en-IN')}</span>
                </p>
                <p className="font-lato text-[11px] text-white/35 mt-0.5">Inclusive of all taxes</p>
              </div>

              {/* Color Selector */}
              {product.colors && (
                <div className="mb-5">
                  <p className="font-lato text-[11px] tracking-[1.5px] uppercase text-white/50 mb-2">Colour</p>
                  <div className="flex gap-2">
                    {product.colors.map((c, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedColor(i)}
                        style={{ backgroundColor: c }}
                        className={`w-8 h-8 rounded-full border-2 transition-all ${
                          selectedColor === i ? 'border-gold scale-110' : 'border-transparent hover:border-gold/50'
                        }`}
                        aria-label={`Color ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Offers */}
              <div className="mb-6 border border-gold/15 rounded-xl overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2.5 bg-[#1a0a05] border-b border-gold/10">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="2">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                  <span className="font-lato text-[12px] font-semibold text-white/80">Offers</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gold/10 bg-[#150805]">
                  {product.offers.map((o, i) => (
                    <div key={i} className="px-4 py-3">
                      <p className="font-lato text-[11px] font-semibold text-white/75 mb-1">{o.title}</p>
                      <p className="font-lato text-[10.5px] text-white/45 leading-relaxed mb-1">{o.desc}</p>
                      <button className="font-lato text-[10px] text-gold hover:text-gold-lt transition-colors">{o.link}</button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Accordions */}
              <div className="space-y-0">
                <Accordion title="Top highlights" defaultOpen={true}>
                  <table className="w-full">
                    <tbody>
                      {Object.entries(product.highlights).map(([key, val]) => (
                        <tr key={key} className="border-b border-gold/8">
                          <td className="font-lato text-[12px] text-white/50 py-2 pr-4 w-1/2">{key}</td>
                          <td className="font-lato text-[12px] text-white/80 py-2">{val}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Accordion>

                <Accordion title="About this item">
                  <ul className="space-y-2">
                    {product.description.map((d, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="text-gold mt-1 flex-shrink-0">•</span>
                        <span className="font-lato text-[12.5px] text-white/70 leading-relaxed">{d}</span>
                      </li>
                    ))}
                  </ul>
                </Accordion>

                <Accordion title="Additional Information">
                  <div className="font-lato text-[12px] text-white/50">
                    <p className="mb-2">Ships from and sold by Arulmathi Boutique. Secure transaction guaranteed.</p>
                    <p>All sarees are handwoven by skilled artisans. Minor variations in colour/pattern are natural characteristics of handwoven silk.</p>
                  </div>
                </Accordion>

                <Accordion title="Style">
                  <div className="font-lato text-[12px] text-white/60 space-y-1.5">
                    <p>Traditional South Indian draping style (Madisar / Nivi drape)</p>
                    <p>Can be styled with matching blouse piece (unstitched, included)</p>
                    <p>Pairs beautifully with temple jewellery, gold bangles, and floral hair accessories</p>
                  </div>
                </Accordion>

                <Accordion title="Item details">
                  <div className="mb-3">
                    <p className="font-lato text-[11px] tracking-[1px] uppercase text-white/40 mb-3">Product details</p>
                    <table className="w-full">
                      <tbody>
                        {Object.entries(product.details).map(([key, val]) => (
                          <tr key={key} className="border-b border-gold/8">
                            <td className="font-lato text-[12px] text-white/50 py-2 pr-4 w-1/2">{key}</td>
                            <td className="font-lato text-[12px] text-white/80 py-2">{val}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Accordion>
              </div>
            </div>

            {/* ── Right: Buy Box (sticky) ── */}
            <div className="lg:w-[280px] xl:w-[300px] flex-shrink-0">
              <div className="sticky top-[88px] bg-[#1a0a05] border border-gold/20 rounded-xl p-5">
                {/* Price */}
                <p className="font-cormorant text-[32px] font-semibold text-white mb-0.5">
                  ₹{product.price.toLocaleString('en-IN')}
                </p>
                <p className="font-lato text-[11px] text-white/35 mb-1">
                  M.R.P.: <span className="line-through">₹{product.mrp.toLocaleString('en-IN')}</span>
                </p>
                <p className="font-lato text-[11px] text-white/50 mb-4">
                  FREE delivery within 5–7 business days.
                </p>

                {/* Pincode */}
                <div className="flex items-center gap-2 mb-4">
                  <input
                    type="text"
                    placeholder="Enter pincode"
                    value={pincode}
                    onChange={e => { setPincode(e.target.value); setPincodeChecked(false) }}
                    maxLength={6}
                    className="flex-1 bg-[#0f0705] border border-gold/20 text-white/80 font-lato text-[12px] px-3 py-2 outline-none focus:border-gold/50 placeholder:text-white/25 rounded"
                  />
                  <button
                    onClick={() => pincode.length === 6 && setPincodeChecked(true)}
                    className="font-lato text-[11px] text-gold hover:text-gold-lt transition-colors font-semibold"
                  >
                    Check
                  </button>
                </div>
                {pincodeChecked && (
                  <p className="font-lato text-[11px] text-green-400 mb-3 -mt-2">
                    ✓ Free delivery available to {pincode}
                  </p>
                )}

                {/* Stock */}
                <p className={`font-lato text-[13px] font-semibold mb-4 ${product.inStock ? 'text-green-400' : 'text-red-400'}`}>
                  {product.inStock ? 'In stock' : 'Out of stock'}
                </p>

                {/* Quantity */}
                <div className="flex items-center gap-3 mb-5">
                  <label className="font-lato text-[11px] text-white/50">Quantity:</label>
                  <div className="flex items-center border border-gold/20 rounded overflow-hidden">
                    <button
                      onClick={() => setQty(q => Math.max(1, q - 1))}
                      className="w-8 h-8 flex items-center justify-center text-white/60 hover:bg-gold/10 hover:text-gold transition-colors"
                    >−</button>
                    <span className="w-8 text-center font-lato text-[13px] text-white/85">{qty}</span>
                    <button
                      onClick={() => setQty(q => q + 1)}
                      className="w-8 h-8 flex items-center justify-center text-white/60 hover:bg-gold/10 hover:text-gold transition-colors"
                    >+</button>
                  </div>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={() => setInCart(v => !v)}
                  className={`w-full py-3 font-lato text-[12px] tracking-[1.5px] uppercase font-semibold rounded transition-all duration-200 flex items-center justify-center gap-2 mb-3 ${
                    inCart
                      ? 'bg-gold/80 text-dark'
                      : 'bg-gold text-dark hover:bg-gold-lt hover:-translate-y-0.5'
                  }`}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                  {inCart ? 'Added to Cart' : 'Add to Cart'}
                </button>

                {/* Buy Now */}
                <button className="w-full py-3 bg-maroon hover:bg-[#5a1018] text-white font-lato text-[12px] tracking-[1.5px] uppercase font-semibold rounded transition-all duration-200 hover:-translate-y-0.5 mb-3">
                  Buy Now
                </button>

                {/* Wishlist */}
                <button
                  onClick={() => setInWishlist(v => !v)}
                  className="w-full flex items-center justify-center gap-2 py-2 font-lato text-[11px] text-white/50 hover:text-gold transition-colors"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill={inWishlist ? 'red' : 'none'} stroke={inWishlist ? 'red' : 'currentColor'} strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  {inWishlist ? 'Saved to Wish List' : 'Add to Wish List'}
                </button>

                {/* Divider */}
                <div className="border-t border-gold/10 my-4" />

                {/* Meta Info */}
                <div className="space-y-2">
                  {[
                    { label: 'Ships from', value: 'Arulmathi Boutique' },
                    { label: 'Sold by', value: 'Arulmathi Boutique' },
                    { label: 'Payment', value: 'Secure transaction' },
                    { label: 'Gift options', value: 'Available at checkout' },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between">
                      <span className="font-lato text-[11px] text-white/35">{item.label}</span>
                      <span className="font-lato text-[11px] text-white/65 text-right">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ── Related Products ── */}
        {related.length > 0 && (
          <section className="border-t border-gold/10 bg-[#0f0705]">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10">
              <p className="font-lato text-[10px] tracking-[2.5px] uppercase text-gold mb-1">✦ YOU MAY ALSO LIKE</p>
              <h2 className="font-cormorant text-[clamp(20px,2.5vw,28px)] text-white font-normal mb-6">
                More from Bridal Collection
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {related.map((p, i) => (
                  <RelatedCard key={i} product={p} />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>

      {isZoomed && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed product image"
          onClick={() => setIsZoomed(false)}
        >
          <button
            type="button"
            onClick={() => setIsZoomed(false)}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 text-white border border-white/20 flex items-center justify-center hover:bg-gold hover:text-dark hover:border-gold transition-colors"
            aria-label="Close zoomed image"
            title="Close"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              showPrevImage(true)
            }}
            className="absolute left-4 top-1/2 z-10 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 text-white border border-white/20 flex items-center justify-center hover:bg-gold hover:text-dark hover:border-gold transition-colors"
            aria-label="Previous product image"
            title="Previous"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div
            className="w-full h-full px-16 py-14 flex items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={product.images[activeImg]}
              alt={`${product.name} zoomed view`}
              className="max-w-full max-h-full object-contain rounded-lg shadow-[0_18px_60px_rgba(0,0,0,0.55)]"
            />
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              showNextImage(true)
            }}
            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 text-white border border-white/20 flex items-center justify-center hover:bg-gold hover:text-dark hover:border-gold transition-colors"
            aria-label="Next product image"
            title="Next"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          <div
            className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 rounded-full bg-black/45 border border-white/15 px-3 py-2"
            onClick={(event) => event.stopPropagation()}
          >
            {product.images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => selectImage(i, true)}
                className={`w-12 h-14 rounded overflow-hidden border-2 transition-colors ${
                  i === activeImg ? 'border-gold' : 'border-white/25 hover:border-gold/70'
                }`}
                aria-label={`Show zoomed product image ${i + 1}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover object-top" />
              </button>
            ))}
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}

/* ─── Export product data for use in CollectionPage ─── */
export { allProducts }




