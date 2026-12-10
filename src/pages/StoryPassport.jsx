import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const pageUrls = Object.entries(import.meta.glob('../assets/passport/p*.jpg', { eager: true, import: 'default' }))
  .sort((a, b) => Number(a[0].match(/p(\d+)\./)[1]) - Number(b[0].match(/p(\d+)\./)[1]))
  .map(([, url]) => url)

const RATIO = 249.6 / 379.2

// Sách lật 3D: kéo, vuốt, bấm hoặc dùng phím mũi tên để lật trang.
export default function StoryPassport() {
  const stageRef = useRef(null)
  const bookRef = useRef(null)
  const prevRef = useRef(null)
  const nextRef = useRef(null)
  const infoRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    const book = bookRef.current
    const N = pageUrls.length
    const L = Math.ceil(N / 2)
    const leaves = []
    book.textContent = ''
    for (let i = 0; i < L; i++) {
      const el = document.createElement('div')
      el.className = 'sp-leaf'
      const mk = (cls, n) => {
        const f = document.createElement('div')
        f.className = `sp-face ${cls}`
        if (pageUrls[n]) {
          const im = document.createElement('img')
          im.alt = `Trang ${n + 1}`
          im.src = pageUrls[n]
          im.draggable = false
          f.appendChild(im)
        }
        return f
      }
      el.append(mk('sp-front', 2 * i), mk('sp-back', 2 * i + 1))
      book.appendChild(el)
      leaves.push({ el, a: 0, t: 0 })
    }

    let single = false
    let view = 0
    let pw = 0
    let raf = 0
    let last = 0
    let drag = null
    const flippedCount = () => (single ? Math.floor((view + 1) / 2) : view)
    const maxView = () => (single ? N - 1 : L)

    function draw(l, i) {
      l.el.style.transform = `rotateY(${-l.a}deg)`
      const moving = l.a > 0 && l.a < 180
      l.el.style.zIndex = (moving ? 100 : 0) + (l.a < 90 ? L - i : i + 1)
      l.el.style.setProperty('--s', (Math.sin((l.a * Math.PI) / 180) * 0.45).toFixed(3))
    }
    function tick(now) {
      const step = Math.max(0, now - last) * 0.27
      last = now
      let busy = false
      leaves.forEach((l, i) => {
        if (!(drag && drag.leaf === l) && l.a !== l.t) {
          l.a = l.t > l.a ? Math.min(l.t, l.a + step) : Math.max(l.t, l.a - step)
          if (l.a !== l.t) busy = true
        }
        draw(l, i)
      })
      raf = busy ? requestAnimationFrame(tick) : 0
    }
    function kick() {
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }
    function update() {
      const f = flippedCount()
      leaves.forEach((l, i) => { l.t = i < f ? 180 : 0 })
      let x = 0
      if (single) x = (view % 2 ? 1 : -1) * (pw / 2)
      else if (view === 0) x = -pw / 2
      else if (view === L) x = pw / 2
      book.style.transform = `translateX(${x}px)`
      prevRef.current.disabled = view === 0
      nextRef.current.disabled = view === maxView()
      let label
      if (single) label = `${view + 1} / ${N}`
      else if (view === 0) label = `1 / ${N}`
      else if (view === L) label = `${N} / ${N}`
      else label = `${2 * view}–${2 * view + 1} / ${N}`
      infoRef.current.textContent = label
      kick()
    }
    function go(d) {
      const v = Math.min(maxView(), Math.max(0, view + d))
      if (v !== view) { view = v; update() }
    }
    function resize() {
      const W = stage.clientWidth - 24
      const H = stage.clientHeight - 24
      const nowSingle = W < H * 0.95
      if (nowSingle !== single) {
        view = nowSingle ? Math.max(0, Math.min(N - 1, view * 2 - 1)) : Math.floor((view + 1) / 2)
        single = nowSingle
      }
      pw = Math.min(single ? W : W / 2, H * RATIO)
      book.style.width = `${pw * 2}px`
      book.style.height = `${pw / RATIO}px`
      update()
    }
    function down(e) {
      if (e.button) return
      const r = stage.getBoundingClientRect()
      drag = { x: e.clientX, dir: e.clientX > r.left + r.width / 2 ? 1 : -1, leaf: null, moved: 0, t: performance.now() }
      stage.setPointerCapture(e.pointerId)
    }
    function move(e) {
      if (!drag) return
      const dx = e.clientX - drag.x
      drag.moved = Math.max(drag.moved, Math.abs(dx))
      if (single || drag.moved < 6) return
      if (!drag.leaf) {
        drag.dir = dx < 0 ? 1 : -1
        drag.leaf = leaves[drag.dir > 0 ? view : view - 1] || null
        if (!drag.leaf) return
      }
      const p = Math.min(1, Math.max(0, (-dx * drag.dir) / (pw * 1.4)))
      drag.leaf.a = drag.dir > 0 ? p * 180 : 180 - p * 180
      draw(drag.leaf, leaves.indexOf(drag.leaf))
    }
    function end(e) {
      if (!drag) return
      const d = drag
      drag = null
      const dx = e.clientX - d.x
      const quick = performance.now() - d.t < 300 && Math.abs(dx) > 30
      if (e.type === 'pointercancel') return update()
      if (d.moved < 6) return go(d.dir)
      if (single) return Math.abs(dx) > 40 ? go(dx < 0 ? 1 : -1) : update()
      const prog = d.leaf ? (d.dir > 0 ? d.leaf.a : 180 - d.leaf.a) / 180 : 0
      if (d.leaf && (prog > 0.35 || (quick && -dx * d.dir > 0))) go(d.dir)
      else update()
    }
    function key(e) {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') go(1)
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(-1)
    }
    const prevBtn = prevRef.current
    const nextBtn = nextRef.current
    const onPrev = () => go(-1)
    const onNext = () => go(1)
    prevBtn.addEventListener('click', onPrev)
    nextBtn.addEventListener('click', onNext)
    stage.addEventListener('pointerdown', down)
    stage.addEventListener('pointermove', move)
    stage.addEventListener('pointerup', end)
    stage.addEventListener('pointercancel', end)
    window.addEventListener('keydown', key)
    window.addEventListener('resize', resize)
    resize()
    return () => {
      cancelAnimationFrame(raf)
      prevBtn.removeEventListener('click', onPrev)
      nextBtn.removeEventListener('click', onNext)
      stage.removeEventListener('pointerdown', down)
      stage.removeEventListener('pointermove', move)
      stage.removeEventListener('pointerup', end)
      stage.removeEventListener('pointercancel', end)
      window.removeEventListener('keydown', key)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section className="sp-wrap">
      <div ref={stageRef} className="sp-stage">
        <div ref={bookRef} className="sp-book" aria-label="Story Passport" />
      </div>
      <nav className="sp-nav">
        <button ref={prevRef} aria-label="Trang trước">‹</button>
        <span ref={infoRef} className="sp-info" />
        <button ref={nextRef} aria-label="Trang sau">›</button>
        <Link to="/danh-muc" className="sp-back-link">Quay lại danh mục</Link>
      </nav>
    </section>
  )
}
