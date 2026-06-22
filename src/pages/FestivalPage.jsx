import CollectionPage from '../components/CollectionPage.jsx'

const filters = [
  { value: 'diwali', label: 'Diwali Special' },
  { value: 'pongal', label: 'Pongal' },
  { value: 'navratri', label: 'Navratri' },
  { value: 'onam', label: 'Onam' },
]

const products = [
  { name: 'Diwali Gold Silk Saree', price: '₹ 14,200', category: 'diwali', badge: 'FESTIVE', images: ['/images/saree-6.png', '/images/sareer-1.png', '/images/m-saree1.png'] },
  { name: 'Pongal Yellow Cotton Silk', price: '₹ 8,500', category: 'pongal', images: ['/images/m-saree1.png', '/images/saree-2.png', '/images/m-saree4.png'] },
  { name: 'Navratri Bandhani Saree', price: '₹ 6,800', category: 'navratri', images: ['/images/saree-2.png', '/images/m-saree5.png', '/images/saree-3.png'] },
  { name: 'Onam Kasavu Festival Saree', price: '₹ 5,200', category: 'onam', images: ['/images/m-saree5.png', '/images/saree-4.png', '/images/m-saree2.png'] },
  { name: 'Festive Zari Rich Silk', price: '₹ 18,900', category: 'diwali', images: ['/images/saree-3.png', '/images/m-saree3.png', '/images/sareer-1.png'] },
  { name: 'Pongal Kolam Print Saree', price: '₹ 4,800', category: 'pongal', images: ['/images/saree-4.png', '/images/saree-6.png', '/images/m-saree1.png'] },
  { name: 'Navratri Nine Colors Saree', price: '₹ 7,200', category: 'navratri', images: ['/images/m-saree2.png', '/images/sareer-1.png', '/images/saree-5.png'] },
  { name: 'Onam White & Gold Saree', price: '₹ 6,100', category: 'onam', images: ['/images/saree-5.png', '/images/m-saree2.png', '/images/saree-2.png'] },
]

export default function FestivalPage() {
  return (
    <CollectionPage
      title="Festival"
      scriptTitle="Collections"
      heroImage="/images/fest-hero.png"
      eyebrow="CELEBRATORY WEAVES FOR EVERY OCCASION"
      breadcrumb="Festival Collections"
      variant="bridal"
      filters={filters}
      products={products}
    />
  )
}
