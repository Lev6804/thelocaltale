import { PillButton } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <section className="px-5 py-28 text-center text-cream">
      <p className="text-sm tracking-widest uppercase opacity-70">404</p>
      <h1 className="gold-text mt-2 text-5xl uppercase md:text-6xl">Không tìm thấy trang</h1>
      <p className="mx-auto mt-4 max-w-md text-sm opacity-85">Đường dẫn này không tồn tại hoặc đã được chuyển đi nơi khác.</p>
      <div className="mt-8 flex justify-center gap-3">
        <PillButton to="/" className="!bg-cream !text-wine">Về trang chủ</PillButton>
        <PillButton to="/danh-muc">Xem danh mục</PillButton>
      </div>
    </section>
  )
}
