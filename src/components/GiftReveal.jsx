import { useInView } from '../useInView.js'
import lid from '../assets/exploded/lid.webp'
import base from '../assets/exploded/base.webp'
import pot from '../assets/exploded/pot.webp'
import cake from '../assets/exploded/cake.webp'
import scroll from '../assets/exploded/scroll.webp'

// Sân khấu 1052 x 1131 (px gốc trong Figma). Mọi vị trí tính theo % nên co giãn theo chiều rộng.
const W = 1052
const H = 1131
const box = (x, y, w, h) => ({
  left: `${(x / W) * 100}%`,
  top: `${(y / H) * 100}%`,
  width: `${(w / W) * 100}%`,
  height: h ? `${(h / H) * 100}%` : undefined,
})

const labelsDefault = {
  tranh: 'Tranh\nĐông Hồ',
  banh: 'Bánh đậu\nxanh Hải Dương',
  gom: 'Gốm sứ\nBát Tràng',
}

export default function GiftReveal({ labels = labelsDefault }) {
  const [ref, inView] = useInView(0.3)
  return (
    <div
      ref={ref}
      className={`gr ${inView ? 'is-in' : ''}`}
      role="img"
      aria-label="Hộp quà mở ra: ấm trà gốm sứ Bát Tràng, hộp bánh đậu xanh Hải Dương và tranh Đông Hồ"
    >
      <img src={base} alt="" className="gr-item gr-base" style={box(265, 563, 608, 568)} />
      <img src={pot} alt="" className="gr-item gr-pot" style={box(468, 586, 333, 333)} />
      <img src={cake} alt="" className="gr-item gr-cake" style={box(286, 424, 329, 329)} />
      <img src={scroll} alt="" className="gr-item gr-scroll" style={box(451, 250, 441, 441)} />
      <img src={lid} alt="" className="gr-item gr-lid" style={box(207, 0, 716, 529)} />

      <div className="gr-label gr-right" style={{ ...box(735, 450, 317), '--d': '2300ms' }}>
        <span className="gr-line" />
        <p className="gold-text">{labels.tranh}</p>
      </div>
      <div className="gr-label gr-left" style={{ ...box(15, 575, 340), '--d': '2000ms' }}>
        <span className="gr-line" />
        <p className="gold-text">{labels.banh}</p>
      </div>
      <div className="gr-label gr-right" style={{ ...box(760, 730, 292), '--d': '2600ms' }}>
        <span className="gr-line" />
        <p className="gold-text">{labels.gom}</p>
      </div>
    </div>
  )
}
