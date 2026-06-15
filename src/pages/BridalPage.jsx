import CollectionPage from '../components/CollectionPage.jsx'

const filters = [
  { value: 'royal-kanchipuram', label: 'Royal Kanchipuram' },
  { value: 'wedding-gold-zari', label: 'Wedding Gold Zari' },
  { value: 'temple-bridal', label: 'Temple Bridal' },
  { value: 'heritage-silk', label: 'Heritage Silk' },
  { value: 'muhurtham', label: 'Muhurtham' },
  { value: 'traditional-red', label: 'Traditional Red' },
]

const products = [
  {
    id: 'royal-kanchipuram-bridal-silk',
    name: 'Royal Kanchipuram Bridal Silk Saree',
    price: '₹ 24,800',
    category: 'royal-kanchipuram',
    badge: 'NEW',
    images: ['/images/sareer-1.png', '/images/saree-2.png', '/images/saree-3.png'],
  },
  {
    id: 'temple-gold-zari-bridal',
    name: 'Temple Gold Zari Bridal Silk Saree',
    price: '₹ 26,500',
    category: 'wedding-gold-zari',
    images: ['/images/saree-2.png', '/images/saree-4.png', '/images/m-saree1.png'],
  },
  {
    id: 'heritage-peacock-bridal',
    name: 'Heritage Peacock Bridal Silk Saree',
    price: '₹ 28,900',
    category: 'heritage-silk',
    images: ['/images/saree-3.png', '/images/m-saree2.png', '/images/m-saree3.png'],
  },
  {
    id: 'muhurtham-gold-bridal',
    name: 'Muhurtham Gold Bridal Silk Saree',
    price: '₹ 23,700',
    category: 'muhurtham',
    images: ['/images/saree-4.png', '/images/m-saree4.png', '/images/saree-6.png'],
  },
  {
    id: 'temple-bridal-silk',
    name: 'Temple Bridal Silk Saree',
    price: '₹ 32,000',
    category: 'temple-bridal',
    images: ['/images/saree-5.png', '/images/sareer-1.png', '/images/saree-2.png'],
  },
  {
    id: 'traditional-red-bridal',
    name: 'Traditional Red Bridal Saree',
    price: '₹ 19,500',
    category: 'traditional-red',
    images: ['/images/saree-6.png', '/images/m-saree5.png', '/images/saree-3.png'],
  },
  {
    id: 'grand-zari-bridal-silk',
    name: 'Grand Zari Bridal Silk',
    price: '₹ 35,200',
    category: 'wedding-gold-zari',
    images: ['/images/m-saree1.png', '/images/sareer-1.png', '/images/saree-4.png'],
  },
  {
    id: 'kanjivaram-heritage-bride',
    name: 'Kanjivaram Heritage Bride',
    price: '₹ 27,800',
    category: 'royal-kanchipuram',
    images: ['/images/m-saree2.png', '/images/saree-5.png', '/images/m-saree3.png'],
  },
]

export default function BridalPage() {
  return (
    <CollectionPage
      title="Bridal Silk"
      scriptTitle="Sarees"
      heroImage="/images/bridel-img.png"
      eyebrow="TIMELESS SILKS. ETERNAL BRIDES."
      breadcrumb="Bridal Silk Sarees"
      filters={filters}
      products={products}
      variant="bridal"
    />
  )
}
