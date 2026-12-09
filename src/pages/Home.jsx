import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Img, ProductCard } from '../components/ui.jsx'
import { featured, heroSlides, products } from '../data.js'

function Hero() {
  const [i, setI] = useState(0)
  const slide = heroSlides[i]
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % heroSlides.length), 7000)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="relative isolate min-h-[420px] overflow-hidden md:min-h-[560px]">
      <Img src={slide.image} alt={slide.title} className="absolute inset-0 -z-10 h-full w-full" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-wine/80 via-wine/30 to-transparent" />
      <div className="mx-auto flex max-w-[1280px] flex-col justify-center px-5 py-16 md:min-h-[560px] md:px-10">
        <h1 className="gold-text max-w-xl text-5xl leading-[0.95] uppercase md:text-7xl">{slide.title}</h1>
        <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/90">{slide.text}</p>
        <Link
          to="/danh-muc"
          className="mt-6 w-fit rounded-full border border-gold px-6 py-2 text-xs tracking-widest text-champagne uppercase hover:bg-gold hover:text-wine"
        >
          Khám phá
        </Link>
      </div>
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
        {heroSlides.map((s, n) => (
          <button
            key={s.title}
            aria-label={`Slide ${n + 1}`}
            onClick={() => setI(n)}
            className={`h-2 w-2 rounded-full ${n === i ? 'bg-cream' : 'bg-cream/40'}`}
          />
        ))}
      </div>
      <button
        aria-label="Slide tiếp theo"
        onClick={() => setI((i + 1) % heroSlides.length)}
        className="absolute right-4 top-1/2 hidden h-9 w-9 -translate-y-1/2 rounded-full bg-cream/80 text-wine md:block"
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
        <h2 className="text-3xl uppercase tracking-wide md:text-4xl">Bộ sưu tập nổi bật &amp; đặt mẫu</h2>
      </section>
      <section className="mx-auto max-w-[1280px] px-5 py-8 md:px-10">
        <div className="grid gap-6 sm:grid-cols-3">
          {items.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
      <div className="bg-cream py-6 text-center">
        <Link to="/danh-muc" className="text-xs tracking-widest uppercase underline underline-offset-4">
          Xem thêm
        </Link>
      </div>
      <section className="bg-cream pb-16 pt-4">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="text-3xl md:text-4xl">Quà tặng kể câu chuyện của bạn</h2>
          <p className="mt-3 text-sm text-wine/80">
            Thiết kế hộp quà riêng cho doanh nghiệp hoặc nhận báo giá trong thời gian ngắn nhất.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/tuy-chinh" className="rounded-full bg-wine px-6 py-2 text-xs tracking-widest text-cream uppercase hover:bg-wine-soft">
              Tùy chỉnh hộp quà
            </Link>
            <Link to="/bao-gia" className="rounded-full border border-wine px-6 py-2 text-xs tracking-widest uppercase hover:bg-wine hover:text-cream">
              Nhận báo giá
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
