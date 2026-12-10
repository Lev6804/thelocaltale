import { Img, Logo, PillButton } from '../components/ui.jsx'
import { Reveal } from '../components/motion.jsx'
import { approach } from '../data.js'
import heroGift from '../assets/hero/stories-gift.jpg'

const beliefs = [
  ['Our mission', 'Kết nối doanh nghiệp với những giá trị phong phú của Việt Nam thông qua các giải pháp quà tặng doanh nghiệp được tuyển chọn chỉn chu, tôn vinh đặc sản vùng miền, nghệ thuật thủ công truyền thống và những câu chuyện văn hóa đằng sau mỗi sản phẩm.'],
  ['Our vision', 'Trở thành điểm đến đáng tin cậy cho những lựa chọn quà tặng doanh nghiệp khác biệt - nơi giá trị bản địa hòa quyện cùng tư duy thiết kế đương đại, để mỗi món quà trở thành cầu nối cho những mối quan hệ ý nghĩa hơn.'],
  ['Our promise', 'Biến việc lựa chọn quà tặng trở thành một trải nghiệm dễ dàng và mang đậm dấu ấn cá nhân, thông qua sản phẩm tuyển chọn tinh tế, cùng không gian sáng tạo để mỗi doanh nghiệp tự tạo nên dấu ấn riêng cho món quà của mình.'],
]

export default function Stories() {
  return (
    <>
      <section className="bg-[#3d1018]">
        <div className="mx-auto grid max-w-[1280px] items-center gap-8 px-5 py-14 md:grid-cols-[1.15fr_1fr] md:px-10 md:py-20">
          <div>
            <h1 className="gold-text fade-up text-5xl leading-[0.95] uppercase md:text-8xl">More than<br />a gift</h1>
            <p className="fade-up mt-8 max-w-lg text-base leading-relaxed text-champagne md:text-lg" style={{ animationDelay: '150ms' }}>
              Trong mỗi món quà đầy tâm ý là câu chuyện về một vùng đất, một con người và những giá trị đáng được gìn giữ.
            </p>
          </div>
          <Img src={heroGift} alt="Bộ quà The Local Tale cùng ấm trà mây tre và chén gốm" className="fade-up aspect-[487/457] w-full" />
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-[1280px] md:grid-cols-[1fr_1.05fr]">
          <div className="flex items-center justify-center p-10 text-gold">
            <Logo className="scale-150" />
          </div>
          <div className="champagne-card p-8 md:p-14">
            <Reveal as="h2" className="text-4xl text-wine-soft uppercase md:text-6xl">Our stories</Reveal>
            <Reveal delay={100}>
              <p className="mt-6 text-justify text-base leading-relaxed">
                Chúng tôi tin rằng một món quà ý nghĩa không chỉ đơn thuần đánh dấu một dịp đặc biệt, mà còn là cách kể nên một câu chuyện đáng nhớ.
              </p>
              <p className="mt-5 text-justify text-base leading-relaxed">
                The Local Tale kết nối những đặc sản vùng miền và sản phẩm thủ công truyền thống Việt Nam, gửi gắm những câu chuyện bản địa vào từng món quà doanh nghiệp đầy tâm ý - được tuyển chọn, kết hợp và cá nhân hóa dành riêng cho những đối tác, khách hàng cho doanh nghiệp của bạn.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-cream pb-12">
        <div className="mx-auto max-w-[1280px] px-5 md:px-10">
          <Reveal as="h2" className="gold-text py-8 text-4xl uppercase md:text-7xl">What we believe in</Reveal>
          <div className="grid border-t border-wine/70 md:grid-cols-3">
            {beliefs.map(([t, d], n) => (
              <Reveal key={t} delay={n * 120} className={`py-4 md:px-4 ${n > 0 ? 'md:border-l md:border-wine/70' : 'md:pl-0'}`}>
                <h3 className="inline-block bg-champagne px-3 py-1 text-3xl md:text-4xl">{t}</h3>
                <p className="mt-4 text-justify text-base leading-relaxed">{d}</p>
              </Reveal>
            ))}
          </div>
          <div className="border-b border-wine/70" />
        </div>
      </section>

      <section className="bg-champagne">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-14 md:grid-cols-2 md:px-10 md:py-20">
          <Reveal className="self-center">
            <h2 className="text-5xl text-wine-soft uppercase md:text-7xl">Our approach</h2>
            <p className="mt-8 max-w-lg text-lg leading-relaxed">
              Quà tặng doanh nghiệp nên mang dấu ấn cá nhân mà không khiến quá trình lựa chọn trở nên phức tạp.
              <br />
              The Local Tale đồng hành cùng bạn để kết nối mọi yếu tố, từ mục đích trao tặng, người nhận đến từng dịp đặc biệt.
            </p>
          </Reveal>
          <ol className="space-y-5 border-l border-wine/70 pl-4">
            {approach.map(([t, d], n) => (
              <Reveal as="li" key={t} delay={n * 100}>
                <h3 className={`inline-block rounded-full px-5 py-1 font-display text-xl md:text-2xl ${n % 2 ? 'bg-wine text-cream' : 'bg-wine-soft text-cream'}`}>{t}</h3>
                <p className="mt-2 text-base leading-relaxed">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-cream py-20 text-center">
        <Reveal className="mx-auto max-w-3xl px-5">
          <h2 className="text-4xl text-wine-soft md:text-7xl">Let your next gift tell a story</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed md:text-lg">
            Dù là gửi lời tri ân, trao lời chào đón hay đánh dấu một cột mốc ý nghĩa, hãy để câu chuyện bạn muốn kể dẫn lối cho món quà.
          </p>
          <PillButton to="/danh-muc" className="mt-8 px-12 py-3 text-xl">Buy now</PillButton>
        </Reveal>
      </section>
    </>
  )
}
