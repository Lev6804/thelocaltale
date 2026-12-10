import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Logo } from './ui.jsx'
import { contact } from '../data.js'
import { useCart } from '../cart.jsx'

const nav = [
  { to: '/', label: 'Trang chủ' },
  { to: '/danh-muc', label: 'Danh mục sản phẩm' },
  { to: '/ve-chung-toi', label: 'Về chúng tôi' },
]

function Header() {
  const { count } = useCart()
  const [openAt, setOpenAt] = useState(null)
  const { pathname } = useLocation()
  const open = openAt === pathname
  const setOpen = (v) => setOpenAt(v ? pathname : null)

  const link = ({ isActive }) =>
    `font-display text-lg transition hover:text-gold ${isActive ? 'text-gold' : 'text-wine'}`

  return (
    <header className="sticky top-0 z-40 bg-cream/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-3 md:px-10">
        <Link to="/" aria-label="The Local Tale" className="text-wine">
          <Logo dark />
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>
              {n.label}
            </NavLink>
          ))}
          <Link to="/gio-hang" aria-label={`Giỏ hàng, ${count} sản phẩm`} className="relative text-wine">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 4h2l2.4 11h10.2L20 7H6" />
              <circle cx="9" cy="19.5" r="1.4" />
              <circle cx="17" cy="19.5" r="1.4" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-wine px-1 text-[10px] text-cream">
                {count}
              </span>
            )}
          </Link>
          <Link
            to="/tuy-chinh"
            className="rounded-full bg-wine px-5 py-1.5 font-display text-sm tracking-widest text-cream uppercase hover:bg-wine-soft"
          >
            Customize
          </Link>
        </nav>

        <button
          className="text-wine md:hidden"
          aria-label="Mở menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d={open ? 'M5 5l14 14M19 5L5 19' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 border-t border-champagne px-5 pb-5 pt-4 md:hidden">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>
              {n.label}
            </NavLink>
          ))}
          <Link to="/tuy-chinh" className="w-fit rounded-full bg-wine px-5 py-1.5 text-sm tracking-widest text-cream uppercase">
            Customize
          </Link>
        </nav>
      )}
    </header>
  )
}

function Footer() {
  const col = 'text-xs tracking-widest uppercase opacity-80 transition hover:text-gold hover:opacity-100'
  return (
    <footer className="bg-cocoa text-champagne">
      <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-10 md:grid-cols-[1.2fr_1fr_1.2fr] md:px-10">
        <div>
          <Link to="/" aria-label="The Local Tale">
            <Logo className="text-gold" />
          </Link>
          <p className="mt-3 max-w-xs text-xs leading-relaxed opacity-70">
            Quà tặng doanh nghiệp kể câu chuyện văn hóa và nghề thủ công Việt Nam.
          </p>
        </div>
        <nav aria-label="Liên kết" className="flex flex-col gap-2">
          <Link to="/danh-muc" className={col}>Danh mục sản phẩm</Link>
          <Link to="/tuy-chinh" className={col}>Tùy chỉnh hộp quà</Link>
          <Link to="/bao-gia" className={col}>Nhận báo giá</Link>
          <Link to="/ve-chung-toi" className={col}>Về chúng tôi</Link>
        </nav>
        <address className="space-y-1 text-xs not-italic leading-relaxed opacity-80">
          <p>Contact: <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`} className="hover:text-gold">{contact.phone}</a></p>
          <p>Email: <a href={`mailto:${contact.email}`} className="hover:text-gold">{contact.email}</a></p>
          <p>Địa chỉ: {contact.address}</p>
        </address>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <div className="flex min-h-screen flex-col bg-wine">
      <Header />
      <main className="flex-1">
        <div key={pathname} className="page-in">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}
