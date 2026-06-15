import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import BridalPage from './pages/BridalPage.jsx'
import KanchipuramPage from './pages/KanchipuramPage.jsx'
import SoftSilkPage from './pages/SoftSilkPage.jsx'
import DesignerPage from './pages/DesignerPage.jsx'
import CottonPage from './pages/CottonPage.jsx'
import FestivalPage from './pages/FestivalPage.jsx'
import ProductDetailPage from './pages/ProductDetailPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/bridal" element={<BridalPage />} />
      <Route path="/kanchipuram" element={<KanchipuramPage />} />
      <Route path="/soft-silk" element={<SoftSilkPage />} />
      <Route path="/designer" element={<DesignerPage />} />
      <Route path="/cotton" element={<CottonPage />} />
      <Route path="/festival" element={<FestivalPage />} />
      <Route path="/product/:id" element={<ProductDetailPage />} />
    </Routes>
  )
}
