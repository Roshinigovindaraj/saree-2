import CollectionPage from '../components/CollectionPage.jsx'

const filters = [
  { value: 'pastel', label: 'Pastel Tones' },
  { value: 'floral', label: 'Floral Prints' },
  { value: 'plain', label: 'Plain Elegant' },
  { value: 'embroidered', label: 'Embroidered' },
]

const products = [
  { name: 'Pastel Rose Soft Silk Saree', price: '₹ 9,800', category: 'pastel', badge: 'BESTSELLER', images: ['/images/m-saree4.png', '/images/saree-3.png', '/images/m-saree2.png'] },
  { name: 'Ivory Floral Soft Silk', price: '₹ 7,500', category: 'floral', images: ['/images/saree-3.png', '/images/m-saree1.png', '/images/saree-5.png'] },
  { name: 'Mint Green Plain Silk', price: '₹ 6,200', category: 'plain', images: ['/images/m-saree5.png', '/images/saree-4.png', '/images/sareer-1.png'] },
  { name: 'Embroidered Soft Silk Saree', price: '₹ 11,400', category: 'embroidered', images: ['/images/saree-4.png', '/images/m-saree4.png', '/images/saree-2.png'] },
  { name: 'Blush Pink Pastel Soft Silk', price: '₹ 8,900', category: 'pastel', images: ['/images/m-saree2.png', '/images/saree-5.png', '/images/m-saree3.png'] },
  { name: 'Lotus Floral Soft Silk', price: '₹ 8,200', category: 'floral', images: ['/images/m-saree3.png', '/images/saree-6.png', '/images/m-saree1.png'] },
  { name: 'Champagne Plain Silk', price: '₹ 5,800', category: 'plain', images: ['/images/saree-6.png', '/images/sareer-1.png', '/images/saree-3.png'] },
  { name: 'Thread Embroidered Silk', price: '₹ 13,500', category: 'embroidered', images: ['/images/saree-5.png', '/images/m-saree2.png', '/images/saree-4.png'] },
]

export default function SoftSilkPage() {
  return (
    <CollectionPage
      title="Soft Silk"
      scriptTitle="Collections"
      heroImage="/images/soft-hero.png"
      eyebrow="LIGHT, ELEGANT & EFFORTLESSLY BEAUTIFUL"
      breadcrumb="Soft Silk Collections"
      variant="bridal"
      filters={filters}
      products={products}
    />
  )
}
