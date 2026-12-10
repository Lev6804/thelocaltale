import { Link, useNavigate, useParams } from 'react-router-dom'
import { useCart } from '../cart.jsx'
import { productToCartItem } from '../cartItem.js'
import { ProductCard } from '../components/ui.jsx'
import { Reveal } from '../components/motion.jsx'
import GiftReveal from '../components/GiftReveal.jsx'
import { products } from '../data.js'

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
  const related = products.filter((p) => p.group === product.group && p.slug !== product.slug).slice(0, 3)

  return (
    <>
      <section className="bg-wine">
        <div className="mx-auto max-w-[1280px] px-5 py-12 md:px-10">
          <h1 className="sr-only">{product.name}</h1>
          <GiftReveal />
          <Reveal className="mx-auto mt-6 max-w-[1170px] rounded-[2.5rem] border border-gold/60 px-5 py-8 text-center md:px-10">
            <div className="flex justify-center">
              <Link
                to="/story-passport"
                className="champagne-card block w-fit rounded-full px-6 py-2 text-center font-display text-xl tracking-wide uppercase shadow-lg transition hover:brightness-105 md:px-10 md:text-4xl"
              >
                Discover your Story Passport
              </Link>
            </div>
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
