import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const KEY = 'tlt-cart-v1'

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(raw) ? raw : []
  } catch {
    return []
  }
}

// Giỏ hàng lưu trong trình duyệt (chưa có backend). Mỗi dòng: { key, name, image, lines[], price, qty }.
export function CartProvider({ children }) {
  const [items, setItems] = useState(load)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items))
  }, [items])

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((s, i) => s + i.qty, 0),
      total: items.reduce((s, i) => s + i.qty * i.price, 0),
      add: (item) =>
        setItems((cur) =>
          cur.some((i) => i.key === item.key)
            ? cur.map((i) => (i.key === item.key ? { ...i, qty: i.qty + 1 } : i))
            : [...cur, { ...item, qty: 1 }],
        ),
      setQty: (key, qty) =>
        setItems((cur) =>
          qty < 1 ? cur.filter((i) => i.key !== key) : cur.map((i) => (i.key === key ? { ...i, qty } : i)),
        ),
      clear: () => setItems([]),
    }),
    [items],
  )
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// oxlint-disable-next-line react/only-export-components
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart phải nằm trong <CartProvider>')
  return ctx
}
