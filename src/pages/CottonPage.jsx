import CollectionPage from '../components/CollectionPage.jsx'

const filters = [
  { value: 'handloom', label: 'Handloom' },
  { value: 'printed', label: 'Printed' },
  { value: 'plain', label: 'Plain' },
  { value: 'block-print', label: 'Block Print' },
]

const products = [
  { name: 'Chettinad Cotton Handloom Saree', price: '₹ 2,850', category: 'handloom', badge: 'BESTSELLER', images: ['/images/saree-5.png', '/images/saree-6.png', '/images/m-saree3.png'] },
  { name: 'Floral Printed Cotton Saree', price: '₹ 1,950', category: 'printed', images: ['/images/m-saree3.png', '/images/saree-5.png', '/images/m-saree4.png'] },
  { name: 'Classic Plain Cotton Saree', price: '₹ 1,400', category: 'plain', images: ['/images/saree-6.png', '/images/sareer-1.png', '/images/saree-2.png'] },
  { name: 'Indigo Block Print Cotton', price: '₹ 2,200', category: 'block-print', images: ['/images/m-saree4.png', '/images/m-saree5.png', '/images/saree-3.png'] },
  { name: 'Kerala Kasavu Cotton Saree', price: '₹ 3,100', category: 'handloom', images: ['/images/sareer-1.png', '/images/saree-2.png', '/images/m-saree1.png'] },
  { name: 'Jaipuri Block Print Saree', price: '₹ 2,600', category: 'block-print', images: ['/images/saree-2.png', '/images/saree-4.png', '/images/m-saree2.png'] },
  { name: 'Printed Kalamkari Cotton', price: '₹ 2,350', category: 'printed', images: ['/images/saree-3.png', '/images/m-saree3.png', '/images/saree-5.png'] },
  { name: 'Solid Pastel Cotton Saree', price: '₹ 1,650', category: 'plain', images: ['/images/saree-4.png', '/images/m-saree4.png', '/images/saree-6.png'] },
]

export default function CottonPage() {
  return (
    <CollectionPage
      title="Cotton"
      scriptTitle="Sarees"
      heroImage="/images/cotton-hero.png"
      eyebrow="COMFORTABLE, BREATHABLE & EVERYDAY ELEGANCE"
      breadcrumb="Cotton Sarees"
      variant="bridal"
      filters={filters}
      products={products}
    />
  )
}
