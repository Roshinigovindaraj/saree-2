import CollectionPage from '../components/CollectionPage.jsx'

const filters = [
  { value: 'contemporary', label: 'Contemporary' },
  { value: 'fusion', label: 'Fusion' },
  { value: 'party-wear', label: 'Party Wear' },
  { value: 'indo-western', label: 'Indo-Western' },
]

const products = [
  { name: 'Contemporary Silk Designer Saree', price: '₹ 14,900', category: 'contemporary', badge: 'NEW', images: ['/images/m-saree5.png', '/images/saree-4.png', '/images/m-saree1.png'] },
  { name: 'Fusion Drape Designer Saree', price: '₹ 12,500', category: 'fusion', images: ['/images/saree-4.png', '/images/m-saree3.png', '/images/saree-2.png'] },
  { name: 'Party Wear Georgette Saree', price: '₹ 9,800', category: 'party-wear', images: ['/images/m-saree2.png', '/images/saree-5.png', '/images/m-saree4.png'] },
  { name: 'Indo-Western Silk Saree', price: '₹ 16,500', category: 'indo-western', images: ['/images/m-saree1.png', '/images/sareer-1.png', '/images/saree-6.png'] },
  { name: 'Sequin Party Wear Saree', price: '₹ 11,200', category: 'party-wear', images: ['/images/saree-6.png', '/images/m-saree5.png', '/images/saree-3.png'] },
  { name: 'Modern Fusion Silk Saree', price: '₹ 13,700', category: 'fusion', images: ['/images/m-saree3.png', '/images/saree-2.png', '/images/m-saree2.png'] },
  { name: 'Minimalist Contemporary Saree', price: '₹ 10,900', category: 'contemporary', images: ['/images/saree-2.png', '/images/m-saree4.png', '/images/saree-5.png'] },
  { name: 'Indo-Western Embellished Drape', price: '₹ 18,000', category: 'indo-western', images: ['/images/saree-5.png', '/images/saree-6.png', '/images/m-saree1.png'] },
]

export default function DesignerPage() {
  return (
    <CollectionPage
      title="Designer"
      scriptTitle="Sarees"
      heroImage="/images/designer-hero.png"
      eyebrow="CONTEMPORARY STYLES FOR THE MODERN WOMAN"
      breadcrumb="Designer Sarees"
      variant="bridal"
      filters={filters}
      products={products}
    />
  )
}
