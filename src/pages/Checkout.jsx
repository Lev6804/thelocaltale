import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Img } from '../components/ui.jsx'
import { useCart } from '../cart.jsx'
import { formatVND } from '../data.js'
import napasLogo from '../assets/brand/napas.png'
import visaLogo from '../assets/brand/visa.png'

const methods = ['Napas', 'Visa', 'Mobile Banking']
const logos = { Napas: napasLogo, Visa: visaLogo }
const field =
  'w-full rounded-xl bg-cream px-4 py-3 text-sm text-wine shadow-inner outline-none placeholder:text-wine/40 focus:ring-2 focus:ring-gold'

export default function Checkout() {
  const { items, total, clear } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', address: '', phone: '', invoice: false })
  const [method, setMethod] = useState(methods[0])
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  if (items.length === 0) {
    return (
      <section className="bg-champagne px-5 py-24 text-center">
        <p className="font-display text-2xl">Chưa có sản phẩm để thanh toán.</p>
        <Link to="/danh-muc" className="mt-5 inline-block rounded-full bg-wine px-6 py-2 text-xs tracking-widest text-cream uppercase">
          Xem danh mục
        </Link>
      </section>
    )
  }

  const submit = (e) => {
    e.preventDefault()
    // TODO: gửi đơn hàng và xử lý thanh toán khi có backend/cổng thanh toán.
    clear()
    navigate('/dat-hang-thanh-cong', { replace: true, state: { name: form.name } })
  }

  return (
    <section className="bg-champagne">
      <form onSubmit={submit} className="mx-auto max-w-[1100px] px-5 py-10 md:px-10">
        <h1 className="border-b border-wine/50 pb-3 text-4xl uppercase md:text-5xl">Thanh toán</h1>

        <div className="mt-6 space-y-4 rounded-3xl bg-cream/90 p-5 shadow-md">
          <label className="block">
            <span className="mb-1 block text-xs font-bold tracking-wider uppercase">Tên người nhận</span>
            <input required value={form.name} onChange={set('name')} className={field} />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-bold tracking-wider uppercase">Địa chỉ nhận hàng</span>
            <input required value={form.address} onChange={set('address')} className={field} />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-bold tracking-wider uppercase">Số điện thoại</span>
            <input required type="tel" inputMode="tel" pattern="[0-9+\s().-]{8,}" value={form.phone} onChange={set('phone')} className={field} />
          </label>
          <label className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase">
            <input type="checkbox" checked={form.invoice} onChange={set('invoice')} className="h-4 w-4 accent-wine" />
            Xuất hóa đơn đỏ
          </label>
        </div>

        <ul className="mt-6">
          {items.map((it) => (
            <li key={it.key} className="flex flex-wrap items-center gap-5 border-b border-wine/50 py-5">
              <Img src={it.image} alt={it.name} tone="cream" className="aspect-[394/363] w-32 rounded md:w-40" />
              <div className="min-w-0 flex-1">
                <h2 className="font-body font-bold uppercase">{it.name}</h2>
                <ul className="mt-1 space-y-0.5 text-sm text-wine/80">
                  {it.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <p className="mt-2 text-sm">Số lượng: {it.qty}</p>
              </div>
              <p className="font-body font-bold">{formatVND(it.price * it.qty)}</p>
            </li>
          ))}
        </ul>

        <fieldset className="mt-6 rounded-3xl bg-cream/90 p-5 shadow-md">
          <legend className="sr-only">Phương thức thanh toán</legend>
          <h2 className="text-center font-body text-base font-bold tracking-wide text-wine uppercase">Phương thức thanh toán</h2>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {methods.map((m) => (
              <label
                key={m}
                className={`flex h-28 cursor-pointer items-center justify-center rounded-xl bg-[#f4ece0] px-4 text-center font-display text-xl leading-tight uppercase shadow-md transition md:h-32 ${method === m ? 'ring-2 ring-wine' : 'hover:shadow-lg'}`}
              >
                <input type="radio" name="method" value={m} checked={method === m} onChange={() => setMethod(m)} className="sr-only" />
                {logos[m] ? <img src={logos[m]} alt={m} className="max-h-10 w-auto max-w-[80%] md:max-h-12" /> : m}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-wine/50 pt-5">
          <p className="font-body text-lg font-bold uppercase">
            Thành tiền <span className="ml-4">{formatVND(total)}</span>
          </p>
          <button className="rounded-full bg-wine px-10 py-3 font-bold tracking-wide text-cream uppercase shadow-md transition hover:bg-wine-soft">
            Đặt hàng
          </button>
        </div>
      </form>
    </section>
  )
}
