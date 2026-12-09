import img_0 from './assets/products/tet-dinh-mui.jpg'
import img_1 from './assets/products/trung-thu.jpg'
import img_2 from './assets/products/tay-bac.jpg'
import img_3 from './assets/products/co-do-hue.jpg'
import img_4 from './assets/products/thanh-lap.jpg'
import img_5 from './assets/products/bac-bo.jpg'
import img_6 from './assets/products/8-3.jpg'
import img_7 from './assets/products/nam-bo.jpg'
import img_8 from './assets/products/20-10.jpg'
import heroSignature from './assets/hero/signature.jpg'
import heroTraces from './assets/hero/traces.jpg'
import heroStories from './assets/hero/stories.jpg'

// Ảnh: đặt file ảnh gốc từ Figma vào src/assets/ rồi điền đường dẫn vào trường `image`.
// Để trống thì giao diện hiển thị khung giữ chỗ.

// Giá và mô tả là dữ liệu mẫu để lọc/sắp xếp. Thay bằng số liệu thật.
export const groups = ['Dịp lễ', 'Vùng miền', 'Doanh nghiệp']

export const products = [
  { slug: 'tet-dinh-mui', name: 'Set quà Tết Đinh Mùi', group: 'Dịp lễ', price: 1250000, image: img_0, blurb: 'Hộp quà Tết với họa tiết dê vàng, trà và mứt truyền thống.' },
  { slug: 'trung-thu', name: 'Set quà Trung Thu', group: 'Dịp lễ', price: 980000, image: img_1, blurb: 'Bánh trung thu thủ công cùng bộ trà thưởng nguyệt.' },
  { slug: 'tay-bac', name: 'Set quà Tây Bắc', group: 'Vùng miền', price: 1100000, image: img_2, blurb: 'Đặc sản núi rừng Tây Bắc: trà shan tuyết, mật ong, thảo quả.' },
  { slug: 'co-do-hue', name: 'Set quà Cố Đô Huế', group: 'Vùng miền', price: 1180000, image: img_3, blurb: 'Mứt gừng, trà sen và nét tinh tế của ẩm thực cung đình Huế.' },
  { slug: 'thanh-lap', name: 'Set quà Thành Lập', group: 'Doanh nghiệp', price: 1420000, image: img_4, blurb: 'Quà tri ân dành cho lễ kỷ niệm thành lập doanh nghiệp.' },
  { slug: 'bac-bo', name: 'Set quà Bắc Bộ', group: 'Vùng miền', price: 1050000, image: img_5, blurb: 'Hương vị đồng bằng Bắc Bộ: trà sen Tây Hồ, kẹo lạc, gốm Bát Tràng.' },
  { slug: '8-3', name: 'Set quà 8/3', group: 'Dịp lễ', price: 890000, image: img_6, blurb: 'Món quà nhẹ nhàng gửi tặng phái đẹp ngày Quốc tế Phụ nữ.' },
  { slug: 'nam-bo', name: 'Set quà Nam Bộ', group: 'Vùng miền', price: 1080000, image: img_7, blurb: 'Kẹo dừa Bến Tre, hạt điều và hương vị miền Tây sông nước.' },
  { slug: '20-10', name: 'Set quà 20/10', group: 'Dịp lễ', price: 920000, image: img_8, blurb: 'Lời tri ân ngày Phụ nữ Việt Nam trong hộp quà tinh tế.' },
]

export const approach = [
  ['01. Làng nghề & thủ công', 'Hợp tác trực tiếp với nghệ nhân và làng nghề địa phương.'],
  ['02. Tuyển chọn đặc sản', 'Chọn lọc nguyên liệu và đặc sản theo vùng miền.'],
  ['03. Cá nhân hóa quà tặng', 'Thiết kế hộp quà theo thương hiệu và nhu cầu riêng.'],
  ['04. Hoàn thiện tinh tế', 'Đóng gói và trao tay trọn vẹn cảm xúc.'],
]

export const featured = ['tet-dinh-mui', 'trung-thu', 'co-do-hue']

export const heroSlides = [
  {
    title: 'Signature Collection',
    text: 'Sự giao thoa giữa nghệ thuật thủ công gốm men rạn cổ truyền, mây tre đan thủ công và họa tiết linh vật Dê ép kim sang trọng. Một tặng phẩm trọn vẹn tâm ý, mang theo lời chúc bình an và thịnh vượng đầu năm.',
    image: heroSignature,
  },
  {
    title: 'Traces of Vietnam',
    text: 'Mỗi vùng đất đi qua là một câu chuyện nghề được lưu giữ, kết tinh thành món quà mang đậm hồn cốt và niềm tự hào Việt.',
    image: heroTraces,
  },
  {
    title: 'Our Stories',
    text: 'Không chỉ là tặng phẩm, mà là câu chuyện văn hóa và tâm ý được trao đi.',
    image: heroStories,
    to: '/ve-chung-toi',
  },
]

export const contact = {
  phone: '(+84) 982071111',
  email: 'nhombonmaidinh.forwork@gmail.com',
  address: '15 đường D5, phường Thạnh Mỹ Tây, Bình Thạnh, TP.HCM',
}

// Dữ liệu mẫu cho trang tùy chỉnh. Thay bằng sản phẩm và giá thật.
export const customLayers = [
  { id: 1, title: 'Choose your first gift' },
  { id: 2, title: 'Choose your second gift' },
  { id: 3, title: 'Choose your third gift' },
]
export const customOptions = {
  1: [
    { id: '1a', name: 'Trà sen Tây Hồ', price: 450000 },
    { id: '1b', name: 'Trà shan tuyết', price: 520000 },
    { id: '1c', name: 'Cà phê rang xay', price: 380000 },
    { id: '1d', name: 'Mật ong rừng', price: 420000 },
  ],
  2: [
    { id: '2a', name: 'Bánh trung thu thủ công', price: 350000 },
    { id: '2b', name: 'Mứt gừng Huế', price: 280000 },
    { id: '2c', name: 'Hạt điều rang muối', price: 300000 },
    { id: '2d', name: 'Kẹo dừa Bến Tre', price: 220000 },
  ],
  3: [
    { id: '3a', name: 'Bộ ấm trà gốm', price: 690000 },
    { id: '3b', name: 'Khay tre đan', price: 320000 },
    { id: '3c', name: 'Nến thơm thủ công', price: 260000 },
    { id: '3d', name: 'Khăn lụa Hà Đông', price: 480000 },
  ],
}

export const formatVND = (n) => n.toLocaleString('vi-VN') + ' VND'
