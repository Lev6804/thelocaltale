import { Link, useNavigate, useParams } from 'react-router-dom'
import { useCart } from '../cart.jsx'
import { productToCartItem } from '../cartItem.js'
import { Img, PillButton, ProductCard } from '../components/ui.jsx'
import { Reveal } from '../components/motion.jsx'
import GiftReveal from '../components/GiftReveal.jsx'
import { formatVND, products } from '../data.js'

export default function ProductDetail() {
  const { slug } = useParams()
  const { add } = useCart()
  const navigate = useNavigate()
  const index = products.findIndex((p) => p.slug === slug)
  const product = products[index]

  if (!product) {
    return (
      <section className="px-5 py-24 text-center text-cream">
        <p>Không tìm thấy sản phẩm.</p>
        <Link to="/danh-muc" className="mt-4 inline-block underline">Quay lại danh mục</Link>
      </section>
    )
  }
  const prev = products[(index - 1 + products.length) % products.length]
  const next = products[(index + 1) % products.length]
  const related = products.filter((p) => p.group === product.group && p.slug !== product.slug).slice(0, 3)

  return (
    <>
      <section className="bg-cream">
        <div className="mx-auto max-w-[1280px] px-5 pt-6 md:px-10">
          <nav aria-label="Breadcrumb" className="text-xs tracking-widest uppercase text-wine/70">
            <Link to="/" className="hover:text-gold">Trang chủ</Link> /{' '}
            <Link to="/danh-muc" className="hover:text-gold">Danh mục</Link> /{' '}
            <Link to={`/danh-muc?nhom=${encodeURIComponent(product.group)}`} className="hover:text-gold">{product.group}</Link>
          </nav>
        </div>
        <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-8 md:grid-cols-2 md:px-10">
          <Reveal>
            <Img src={product.image} alt={product.name} tone="cream" className="aspect-square w-full rounded" />
          </Reveal>
          <Reveal delay={150} className="self-center">
            <p className="text-xs tracking-widest uppercase text-gold">{product.group}</p>
            <h1 className="mt-2 text-4xl uppercase">{product.name}</h1>
            <p className="mt-4 text-sm leading-relaxed text-wine/80">
              {product.blurb} Mỗi set quà là sự kết hợp của đặc sản vùng miền và vật phẩm thủ công, được
              đóng gói trong hộp quà mang họa tiết văn hóa Việt Nam.
            </p>
            <p className="mt-6 font-display text-2xl text-gold">Từ {formatVND(product.price)}</p>
            <p className="text-xs text-wine/60">Giá tham khảo, báo giá theo số lượng và nhu cầu thực tế.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <PillButton
                onClick={() => {
                  add(productToCartItem(product))
                  navigate('/gio-hang')
                }}
              >
                Buy now
              </PillButton>
              <Link to="/bao-gia" state={{ product: product.name }} className="rounded-full border border-wine px-6 py-2 text-sm tracking-widest uppercase transition hover:bg-wine hover:text-cream">
                Nhận báo giá
              </Link>
              <Link to="/tuy-chinh" className="rounded-full border border-wine px-6 py-2 text-sm tracking-widest uppercase transition hover:bg-wine hover:text-cream">
                Tùy chỉnh hộp
              </Link>
            </div>
            <div className="mt-8 flex justify-between gap-4 border-t border-wine/20 pt-4 text-xs tracking-wider uppercase">
              <Link to={`/danh-muc/${prev.slug}`} className="hover:text-gold">← {prev.name}</Link>
              <Link to={`/danh-muc/${next.slug}`} className="text-right hover:text-gold">{next.name} →</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-wine">
        <div className="mx-auto max-w-[1280px] px-5 py-12 md:px-10">
          <GiftReveal />
          <Reveal className="mx-auto mt-6 max-w-[1170px] rounded-[2.5rem] border border-gold/60 px-5 py-8 text-center md:px-10">
            <h2 className="champagne-card mx-auto w-fit rounded-full px-6 py-2 font-display text-xl tracking-wide uppercase shadow-lg md:px-10 md:text-4xl">
              Discover your Story Passport
            </h2>
            <p className="mt-3 font-display text-base text-champagne/80 italic md:text-xl">Your Story, Thoughtfully Gifted</p>
            <div className="mt-5 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => {
                  add(productToCartItem(product))
                  navigate('/gio-hang')
                }}
                className="champagne-card min-w-48 rounded-full px-8 py-3 font-body text-lg font-bold tracking-wide uppercase shadow-lg transition hover:brightness-105 md:min-w-72 md:text-2xl"
              >
                Buy now
              </button>
              <Link
                to="/tuy-chinh"
                className="champagne-card min-w-48 rounded-full px-8 py-3 font-body text-lg font-bold tracking-wide uppercase shadow-lg transition hover:brightness-105 md:min-w-72 md:text-2xl"
              >
                Customise your giftset
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-5 py-10 md:px-10">
          <Reveal as="h2" className="mb-6 text-2xl text-cream uppercase">Có thể bạn cũng thích</Reveal>
          <div className="grid gap-6 sm:grid-cols-3">
            {related.map((p, n) => (
              <Reveal key={p.slug} delay={n * 100}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
