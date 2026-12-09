import { Link, useParams } from 'react-router-dom'
import { Img, PillButton } from '../components/ui.jsx'
import { products } from '../data.js'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = products.find((p) => p.slug === slug)

  if (!product) {
    return (
      <section className="px-5 py-24 text-center text-cream">
        <p>Không tìm thấy sản phẩm.</p>
        <Link to="/danh-muc" className="mt-4 inline-block underline">Quay lại danh mục</Link>
      </section>
    )
  }
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-10 md:grid-cols-2 md:px-10">
        <Img src={product.image} alt={product.name} tone="cream" className="aspect-square w-full" />
        <div className="self-center">
          <Link to="/danh-muc" className="text-xs tracking-widest uppercase text-gold">← Danh mục</Link>
          <h1 className="mt-3 text-4xl uppercase">{product.name}</h1>
          <p className="mt-4 text-sm leading-relaxed text-wine/80">
            [Mô tả sản phẩm] Mỗi set quà là sự kết hợp của đặc sản vùng miền và vật phẩm thủ công,
            được đóng gói trong hộp quà mang họa tiết văn hóa Việt Nam.
          </p>
          <p className="mt-6 font-display text-2xl text-gold">Liên hệ báo giá</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <PillButton to="/bao-gia" state={{ product: product.name }}>Nhận báo giá</PillButton>
            <Link to="/tuy-chinh" className="rounded-full border border-wine px-6 py-2 text-sm tracking-widest uppercase hover:bg-wine hover:text-cream">
              Tùy chỉnh hộp
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
