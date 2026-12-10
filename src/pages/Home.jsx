import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Img, ProductCard } from '../components/ui.jsx'
import { Reveal } from '../components/motion.jsx'
import { approach, artisans, featured, groups, heroSlides, products } from '../data.js'

const groupBlurb = {
  'Dịp lễ': 'Tết, Trung Thu, 8/3, 20/10 và mọi dịp trao gửi yêu thương.',
  'Vùng miền': 'Đặc sản và nghề thủ công từ Bắc, Trung, Nam và Tây Bắc.',
  'Doanh nghiệp': 'Quà tri ân đối tác, khách hàng và nhân sự theo thương hiệu.',
}

function Hero() {
  const [i, setI] = useState(0)
  const slide = heroSlides[i]
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % heroSlides.length), 7000)
    return () => clearInterval(t)
  }, [])
  const go = (n) => setI((n + heroSlides.length) % heroSlides.length)

  return (
    <section className="relative isolate h-[480px] overflow-hidden md:aspect-[1280/956] md:h-auto md:max-h-[88vh] md:min-h-[520px] md:w-full">
      {heroSlides.map((s, n) => (
        <div
          key={s.title}
          aria-hidden={n !== i}
          className={`absolute inset-0 -z-10 transition-opacity duration-1000 ${n === i ? 'opacity-100' : 'opacity-0'}`}
        >
          <Img src={s.image} alt={s.title} className={`h-full w-full object-cover object-center ${n === i ? 'slow-zoom' : ''}`} />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-wine/80 via-wine/30 to-transparent" />
      <div
        key={i}
        className="absolute inset-0 mx-auto flex max-w-[1280px] flex-col justify-center px-5 md:px-10"
      >
        <h1 className="gold-text fade-up max-w-xl text-5xl leading-[0.95] uppercase md:text-7xl">{slide.title}</h1>
        <p className="fade-up mt-5 max-w-sm text-sm leading-relaxed text-cream/90" style={{ animationDelay: '150ms' }}>
          {slide.text}
        </p>
        <Link
          to={slide.to ?? '/danh-muc'}
          style={{ animationDelay: '300ms' }}
          className="fade-up mt-6 w-fit rounded-full border border-gold px-6 py-2 text-xs tracking-widest text-champagne uppercase transition hover:bg-gold hover:text-wine"
        >
          Khám phá
        </Link>
      </div>
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
        {heroSlides.map((s, n) => (
          <button
            key={s.title}
            aria-label={`Slide ${n + 1}`}
            onClick={() => go(n)}
            className={`h-2 rounded-full transition-all ${n === i ? 'w-6 bg-cream' : 'w-2 bg-cream/40'}`}
          />
        ))}
      </div>
      <button
        aria-label="Slide trước"
        onClick={() => go(i - 1)}
        className="absolute left-4 top-1/2 hidden h-9 w-9 -translate-y-1/2 rounded-full bg-cream/80 text-wine transition hover:bg-cream md:block"
      >
        ←
      </button>
      <button
        aria-label="Slide tiếp theo"
        onClick={() => go(i + 1)}
        className="absolute right-4 top-1/2 hidden h-9 w-9 -translate-y-1/2 rounded-full bg-cream/80 text-wine transition hover:bg-cream md:block"
      >
        →
      </button>
    </section>
  )
}

export default function Home() {
  const items = featured.map((s) => products.find((p) => p.slug === s))
  return (
    <>
      <Hero />

      <section className="bg-cream py-8 text-center">
        <Reveal as="h2" className="text-3xl uppercase tracking-wide md:text-4xl">
          Bộ sưu tập nổi bật &amp; đặt mẫu
        </Reveal>
      </section>
      <section className="mx-auto max-w-[1280px] px-5 py-8 md:px-10">
        <div className="grid gap-6 sm:grid-cols-3">
          {items.map((p, n) => (
            <Reveal key={p.slug} delay={n * 120}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>
      <div className="bg-cream py-6 text-center">
        <Link
          to="/danh-muc"
          className="text-xs tracking-widest uppercase underline underline-offset-4 transition hover:text-gold"
        >
          Xem thêm
        </Link>
      </div>

      <section className="bg-wine py-8 text-center">
        <Reveal as="h2" className="gold-text text-3xl uppercase md:text-5xl">Các nghệ nhân ưu tú và làng nghề</Reveal>
      </section>
      <section className="bg-cream py-12">
        <div className="mx-auto grid max-w-[1100px] gap-8 px-5 sm:grid-cols-2 md:px-10 lg:grid-cols-3">
          {artisans.map((a, n) => (
            <Reveal as="figure" key={a.name} delay={(n % 3) * 120} className="m-0 overflow-hidden rounded-sm bg-wine shadow-md">
              <Img src={a.image} alt={`${a.name}, ${a.craft}`} tone="cream" className="aspect-[317/411] w-full" />
              <figcaption className="px-3 py-3 text-center text-cream">
                <p className="font-display text-xl md:text-2xl">{a.name}</p>
                <p className="text-sm opacity-85">{a.craft}</p>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream pt-12 pb-12">
        <div className="mx-auto max-w-[1280px] px-5 md:px-10">
          <Reveal as="h2" className="text-center text-3xl uppercase md:text-4xl">Khám phá theo nhu cầu</Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {groups.map((g, n) => (
              <Reveal key={g} delay={n * 120}>
                <Link
                  to={`/danh-muc?nhom=${encodeURIComponent(g)}`}
                  className="champagne-card group block h-full rounded-2xl p-6 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <p className="text-xs tracking-widest text-gold uppercase">
                    {products.filter((p) => p.group === g).length} set quà
                  </p>
                  <h3 className="mt-2 text-3xl">{g}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-wine/80">{groupBlurb[g]}</p>
                  <span className="mt-4 inline-block text-xs tracking-widest uppercase transition group-hover:translate-x-1">
                    Xem bộ sưu tập →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand/70 py-14">
        <div className="mx-auto max-w-[1280px] px-5 md:px-10">
          <Reveal className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-3xl uppercase md:text-4xl">Cách chúng tôi đồng hành</h2>
            <Link to="/ve-chung-toi" className="text-xs tracking-widest uppercase underline underline-offset-4 hover:text-gold">
              Về chúng tôi
            </Link>
          </Reveal>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map(([t, d], n) => (
              <Reveal as="li" key={t} delay={n * 100} className="border-t border-wine/40 pt-3">
                <h3 className="font-body text-sm font-semibold">{t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-wine/80">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-cream pb-16 pt-14">
        <Reveal className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="text-3xl md:text-4xl">Quà tặng kể câu chuyện của bạn</h2>
          <p className="mt-3 text-sm text-wine/80">
            Thiết kế hộp quà riêng cho doanh nghiệp hoặc nhận báo giá trong thời gian ngắn nhất.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/tuy-chinh" className="rounded-full bg-wine px-6 py-2 text-xs tracking-widest text-cream uppercase transition hover:bg-wine-soft">
              Tùy chỉnh hộp quà
            </Link>
            <Link to="/bao-gia" className="rounded-full border border-wine px-6 py-2 text-xs tracking-widest uppercase transition hover:bg-wine hover:text-cream">
              Nhận báo giá
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
