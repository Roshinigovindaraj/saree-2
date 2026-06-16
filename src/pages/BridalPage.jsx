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
    images: ['/images/red-pose1.png', '/images/red-pose2.png', '/images/red-pose3.png'],
  },
  {
    id: 'temple-gold-zari-bridal',
    name: 'Temple Gold Zari Bridal Silk Saree',
    price: '₹ 26,500',
    category: 'wedding-gold-zari',
    images: ['/images/sec-pose1.png', '/images/sec-pose2.png', '/images/sec-pose5.png'],
  },
  {
    id: 'heritage-peacock-bridal',
    name: 'Heritage Peacock Bridal Silk Saree',
    price: '₹ 28,900',
    category: 'heritage-silk',
    images: ['/images/3-pose1.png', '/images/3-pose2.png', '/images/3-pose5.png'],
  },
  {
    id: 'muhurtham-gold-bridal',
    name: 'Muhurtham Gold Bridal Silk Saree',
    price: '₹ 23,700',
    category: 'muhurtham',
    images: ['/images//4-pose2.png', '/images//4-pose1.png', '/images//4-pose4.png'],
  },
  {
    id: 'temple-bridal-silk',
    name: 'Temple Bridal Silk Saree',
    price: '₹ 32,000',
    category: 'temple-bridal',
    images: ['/images/red-pose1.png', '/images/red-pose2.png', '/images/red-pose3.png'],
  },
  {
    id: 'traditional-red-bridal',
    name: 'Traditional Red Bridal Saree',
    price: '₹ 19,500',
    category: 'traditional-red',
    images: ['/images/3-pose1.png', '/images/3-pose2.png', '/images/3-pose5.png'],
  },
  {
    id: 'grand-zari-bridal-silk',
    name: 'Grand Zari Bridal Silk',
    price: '₹ 35,200',
    category: 'wedding-gold-zari',
    images: ['/images/sec-pose1.png', '/images/sec-pose2.png', '/images/sec-pose5.png'],
  },
  {
    id: 'kanjivaram-heritage-bride',
    name: 'Kanjivaram Heritage Bride',
    price: '₹ 27,800',
    category: 'royal-kanchipuram',
    images: ['/images//4-pose2.png', '/images//4-pose1.png', '/images//4-pose4.png'],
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
