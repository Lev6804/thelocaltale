import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Customizer from './pages/Customizer.jsx'
import Quote from './pages/Quote.jsx'
import Stories from './pages/Stories.jsx'
import StoryPassport from './pages/StoryPassport.jsx'
import NotFound from './pages/NotFound.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import OrderSuccess from './pages/OrderSuccess.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/danh-muc" element={<Products />} />
        <Route path="/danh-muc/:slug" element={<ProductDetail />} />
        <Route path="/tuy-chinh" element={<Customizer />} />
        <Route path="/bao-gia" element={<Quote />} />
        <Route path="/story-passport" element={<StoryPassport />} />
        <Route path="/ve-chung-toi" element={<Stories />} />
        <Route path="/gio-hang" element={<Cart />} />
        <Route path="/thanh-toan" element={<Checkout />} />
        <Route path="/dat-hang-thanh-cong" element={<OrderSuccess />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
