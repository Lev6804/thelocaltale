import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../cart.jsx'
import { productToCartItem } from '../cartItem.js'

// Khung giữ chỗ khi chưa có ảnh. Truyền `src` để hiển thị ảnh thật.
export function Img({ src, alt = '', className = '', tone = 'wine' }) {
  if (src) return <img src={src} alt={alt} className={`object-cover ${className}`} />
  const bg =
    tone === 'cream'
      ? 'bg-gradient-to-br from-champagne/60 to-cream text-gold'
      : 'bg-gradient-to-br from-wine-soft to-wine text-champagne/60'
  return (
    <div role="img" aria-label={alt} className={`flex items-center justify-center ${bg} ${className}`}>
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <rect x="3" y="9" width="18" height="12" rx="1" />
        <path d="M3 13h18M12 9v12M12 9c-2-4-6-4-6-1.5S10 9 12 9zm0 0c2-4 6-4 6-1.5S14 9 12 9z" />
      </svg>
    </div>
  )
}

export function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M24 10c-3-6-10-6-10-2s7 4 10 2zm0 0c3-6 10-6 10-2s-7 4-10 2z" />
        <path d="M14 18h20M24 12v28M16 40V22M32 40V22M12 40h24" />
      </svg>
      <span className="font-display text-xl tracking-wide leading-none">
        THE LOCAL TALE
      </span>
    </span>
  )
}

export function PillButton({ to, children, className = '', ...rest }) {
  const cls = `inline-block rounded-full bg-wine px-6 py-2 text-sm tracking-widest text-cream uppercase transition hover:bg-wine-soft ${className}`
  return to ? (
    <Link to={to} className={cls} {...rest}>
      {children}
    </Link>
  ) : (
    <button className={cls} {...rest}>
      {children}
    </button>
  )
}

export function ProductCard({ product }) {
  const { add } = useCart()
  const navigate = useNavigate()
  const buy = () => {
    add(productToCartItem(product))
    navigate('/gio-hang')
  }
  return (
    <article className="group">
      <Link to={`/danh-muc/${product.slug}`} className="block overflow-hidden">
        <Img
          src={product.image}
          alt={product.name}
          className="aspect-[394/363] w-full transition duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="mt-2 flex items-center justify-between gap-2 text-cream">
        <h3 className="font-body text-xs tracking-wider uppercase md:text-sm">{product.name}</h3>
        <span className="flex shrink-0 items-center gap-2">
          <button
            onClick={buy}
            className="rounded-full bg-cream px-3 py-0.5 text-[10px] tracking-wider text-wine uppercase transition hover:bg-champagne"
          >
            Buy now
          </button>
          <button
            aria-label={`Thêm ${product.name} vào giỏ`}
            onClick={() => add(productToCartItem(product))}
            className="text-lg leading-none transition hover:text-gold"
          >
            +
          </button>
        </span>
      </div>
    </article>
  )
}
