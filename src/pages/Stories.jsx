import { Img, Logo, PillButton } from '../components/ui.jsx'
import { Reveal } from '../components/motion.jsx'
import { approach } from '../data.js'

const beliefs = [
  ['Our mission', 'Biến mỗi món quà thành một câu chuyện văn hóa, kết nối người tặng và người nhận qua tinh hoa thủ công Việt Nam.'],
  ['Our vision', 'Trở thành thương hiệu quà tặng doanh nghiệp được tin chọn, gìn giữ và lan tỏa giá trị địa phương.'],
  ['Our promise', 'Chất lượng tuyển chọn, thiết kế tinh tế và sự đồng hành tận tâm trong từng đơn hàng.'],
]
export default function Stories() {
  return (
    <>
      <section className="bg-wine-soft">
        <div className="mx-auto grid max-w-[1280px] items-center gap-6 px-5 py-14 md:grid-cols-2 md:px-10">
          <div>
            <h1 className="gold-text text-5xl uppercase leading-[0.95] md:text-7xl">More than a gift</h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/85">
              Mỗi món quà là một lời kể về vùng đất, con người và nghề thủ công Việt Nam.
            </p>
          </div>
          <Img alt="The Local Tale" className="aspect-[4/3] w-full rounded" />
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-[1280px] md:grid-cols-[1fr_1.1fr]">
          <div className="flex items-center justify-center p-10 text-gold">
            <Logo className="scale-150" />
          </div>
          <div className="bg-champagne/60 p-8 md:p-12">
            <Reveal as="h2" className="text-4xl uppercase">Our stories</Reveal>
            <p className="mt-4 text-sm leading-relaxed">
              The Local Tale bắt nguồn từ niềm tin rằng một món quà ý nghĩa không chỉ để trao đi, mà còn để
              kể câu chuyện đáng nhớ.
            </p>
            <p className="mt-3 text-sm leading-relaxed">
              Chúng tôi kết nối những sản vật miền quê và nghề thủ công truyền thống Việt Nam thành những
              hộp quà tinh tế dành cho doanh nghiệp.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream pb-10">
        <div className="mx-auto max-w-[1280px] px-5 md:px-10">
          <h2 className="gold-text py-6 text-4xl uppercase md:text-5xl">What we believe in</h2>
          <div className="grid gap-px bg-wine/20 md:grid-cols-3">
            {beliefs.map(([t, d]) => (
              <Reveal key={t} delay={0} className="bg-cream p-5">
                <h3 className="inline-block bg-champagne px-3 py-0.5 text-xl">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand/70">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-12 md:grid-cols-2 md:px-10">
          <div>
            <h2 className="text-4xl uppercase md:text-5xl">Our approach</h2>
            <p className="mt-4 text-sm leading-relaxed">
              Quy trình của chúng tôi đi từ làng nghề đến hộp quà hoàn chỉnh, giữ trọn câu chuyện ở mỗi bước.
            </p>
            <Img alt="Quy trình" tone="cream" className="mt-6 aspect-[3/2] w-full rounded" />
          </div>
          <ol className="space-y-4">
            {approach.map(([t, d]) => (
              <Reveal as="li" key={t}>
                <h3 className="inline-block rounded-full bg-wine px-4 py-1 font-body text-sm text-cream">{t}</h3>
                <p className="mt-1 text-sm">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-cream py-16 text-center">
        <Reveal as="h2" className="text-3xl text-wine-soft md:text-4xl">Let your next gift tell a story</Reveal>
        <p className="mx-auto mt-3 max-w-md text-sm">
          Do duyên lớn lao hay đơn giản, hãy để mỗi món quà trở thành một lời nhắn.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <PillButton to="/danh-muc">Xem danh mục</PillButton>
          <PillButton to="/bao-gia" className="!bg-transparent !text-wine border border-wine hover:!bg-wine hover:!text-cream">Nhận báo giá</PillButton>
        </div>
      </section>
    </>
  )
}
