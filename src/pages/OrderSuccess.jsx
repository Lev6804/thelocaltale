import { Link, useLocation } from 'react-router-dom'

export default function OrderSuccess() {
  const { state } = useLocation()
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-5 py-20 text-center">
      <h1 className="champagne-card fade-up rounded-full px-8 py-3 text-3xl font-bold tracking-wide uppercase md:px-16 md:text-6xl">
        Đặt hàng thành công
      </h1>
      <p className="gold-text fade-up mt-8 font-display text-xl tracking-widest uppercase md:text-3xl" style={{ animationDelay: '200ms' }}>
        {state?.name ? `Cảm ơn ${state.name} vì đã tin chọn The Local Tale` : 'Cảm ơn bạn vì đã tin chọn The Local Tale'}
      </p>
      <Link to="/" className="fade-up mt-10 rounded-full border border-gold px-8 py-2 text-xs tracking-widest text-champagne uppercase transition hover:bg-gold hover:text-wine" style={{ animationDelay: '350ms' }}>
        Về trang chủ
      </Link>
    </section>
  )
}
