import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Logo } from './ui.jsx'

const nav = [
  { to: '/', label: 'Trang chủ' },
  { to: '/danh-muc', label: 'Danh mục sản phẩm' },
  { to: '/ve-chung-toi', label: 'Về chúng tôi' },
]

function Header() {
  const [openAt, setOpenAt] = useState(null)
  const { pathname } = useLocation()
  const open = openAt === pathname
  const setOpen = (v) => setOpenAt(v ? pathname : null)

  const link = ({ isActive }) =>
    `font-display text-lg transition hover:text-gold ${isActive ? 'text-gold' : 'text-wine'}`

  return (
    <header className="bg-cream">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-3 md:px-10">
        <Link to="/" aria-label="The Local Tale" className="text-wine">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>
              {n.label}
            </NavLink>
          ))}
          <Link to="/danh-muc" aria-label="Giỏ hàng" className="text-wine">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 4h2l2.4 11h10.2L20 7H6" />
              <circle cx="9" cy="19.5" r="1.4" />
              <circle cx="17" cy="19.5" r="1.4" />
            </svg>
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
  return (
    <footer className="bg-cocoa text-champagne">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-10">
        <Logo className="text-gold" />
        <address className="space-y-1 text-xs not-italic leading-relaxed opacity-80">
          <p>Contact: [số điện thoại]</p>
          <p>Email: [email liên hệ]</p>
          <p>Địa chỉ: [địa chỉ cửa hàng]</p>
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
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
