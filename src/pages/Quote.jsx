import { useState } from 'react'
import { useLocation } from 'react-router-dom'

const steps = [
  ['Như cầu của bạn', 'Mô tả chi tiết yêu cầu của bạn để chúng tôi hiểu chính xác điều bạn đang tìm kiếm. Càng cụ thể, chúng tôi càng có thể gợi ý phù hợp.'],
  ['Nhận tư vấn và báo giá', 'Sau khi gửi yêu cầu, bạn sẽ nhận được báo giá từ doanh nghiệp. Hãy so sánh các đề xuất và chọn phương án phù hợp nhất với nhu cầu của bạn.'],
  ['Chốt thỏa thuận', 'Khi đã tìm được báo giá ưng ý, hãy hoàn tất thỏa thuận và đặt đơn hàng.'],
]

const field =
  'w-full rounded-full bg-cream px-5 py-3 text-sm text-wine shadow-inner outline-none placeholder:italic placeholder:text-wine/50 focus:ring-2 focus:ring-gold'

export default function Quote() {
  const { state } = useLocation()
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ email: '', product: state?.product ?? '', note: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    // TODO: gửi `form` tới API/email khi có backend.
    setSent(true)
  }

  return (
    <section className="px-5 py-12 md:px-10">
      <div className="mx-auto max-w-[1100px] text-center text-cream">
        <p className="text-lg opacity-80">Mô tả yêu cầu của bạn</p>
        <h1 className="mt-1 text-3xl uppercase tracking-wide md:text-4xl">Nhận ngay báo giá tốt nhất</h1>

        <div className="mt-10 grid gap-10 text-left md:grid-cols-[1fr_1.05fr]">
          <ul className="space-y-6">
            {steps.map(([t, d]) => (
              <li key={t} className="border-l border-champagne/40 pl-4">
                <h2 className="text-xl uppercase">{t}</h2>
                <p className="mt-1 text-sm leading-relaxed opacity-85">{d}</p>
              </li>
            ))}
          </ul>

          <form onSubmit={submit} className="champagne-card space-y-4 rounded-2xl p-5 text-wine shadow-xl">
            {sent ? (
              <p role="status" className="py-16 text-center font-display text-2xl">
                Cảm ơn bạn! Chúng tôi sẽ phản hồi báo giá sớm nhất.
              </p>
            ) : (
              <>
                <label className="block">
                  <span className="mb-1 block text-sm font-semibold">Địa chỉ email</span>
                  <input required type="email" value={form.email} onChange={set('email')} placeholder="Email" className={field} />
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-semibold">Tôi muốn nhận báo giá cho</span>
                  <input required value={form.product} onChange={set('product')} placeholder="Nhập tên sản phẩm" className={field} />
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-semibold">Mô tả yêu cầu</span>
                  <textarea rows={6} value={form.note} onChange={set('note')} placeholder="Chi tiết bổ sung cho yêu cầu của bạn…" className={`${field} rounded-3xl`} />
                </label>
                <button className="gold-btn w-full rounded-full py-3 font-semibold tracking-wide text-wine uppercase transition hover:brightness-110">
                  Gửi yêu cầu
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
