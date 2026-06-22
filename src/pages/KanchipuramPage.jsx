import CollectionPage from '../components/CollectionPage.jsx'

const filters = [
  { value: 'pure-silk', label: 'Pure Silk' },
  { value: 'zari-border', label: 'Zari Border' },
  { value: 'contrast-border', label: 'Contrast Border' },
  { value: 'temple-design', label: 'Temple Design' },
]

const products = [
  { id: 'classic-kanchipuram-pure-silk', name: 'Classic Kanchipuram Pure Silk', price: '₹ 18,400', category: 'pure-silk', badge: 'NEW', images: ['/images/saree-2.png', '/images/sareer-1.png', '/images/saree-3.png'] },
  { name: 'Peacock Zari Kanchipuram', price: '₹ 22,000', category: 'zari-border', images: ['/images/saree-3.png', '/images/m-saree1.png', '/images/saree-4.png'] },
  { name: 'Temple Design Kanchi Silk', price: '₹ 24,500', category: 'temple-design', images: ['/images/saree-4.png', '/images/saree-2.png', '/images/m-saree2.png'] },
  { name: 'Contrast Border Kanchi Silk', price: '₹ 15,900', category: 'contrast-border', images: ['/images/saree-5.png', '/images/saree-6.png', '/images/sareer-1.png'] },
  { name: 'Grand Zari Kanchipuram Silk', price: '₹ 28,000', category: 'zari-border', images: ['/images/m-saree2.png', '/images/saree-3.png', '/images/saree-5.png'] },
  { name: 'Pure Mulberry Silk Saree', price: '₹ 16,800', category: 'pure-silk', images: ['/images/m-saree3.png', '/images/saree-4.png', '/images/m-saree1.png'] },
  { name: 'Heritage Temple Kanchipuram', price: '₹ 31,000', category: 'temple-design', images: ['/images/saree-6.png', '/images/sareer-1.png', '/images/saree-2.png'] },
  { name: 'Dual-tone Contrast Kanchi', price: '₹ 17,500', category: 'contrast-border', images: ['/images/m-saree1.png', '/images/m-saree2.png', '/images/saree-3.png'] },
]

export default function KanchipuramPage() {
  return (
    <CollectionPage
      title="Kanchipuram"
      scriptTitle="Sarees"
      heroImage="/images/kanji-hero.png"
      eyebrow="PURE SILK WEAVES FROM THE LOOM"
      breadcrumb="Kanchipuram Sarees"
      filters={filters}
      products={products}
      variant="bridal"
    />
  )
}
