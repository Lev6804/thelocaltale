// Ảnh: đặt file ảnh gốc từ Figma vào src/assets/ rồi điền đường dẫn vào trường `image`.
// Để trống thì giao diện hiển thị khung giữ chỗ.

export const products = [
  { slug: 'tet-dinh-mui', name: 'Set quà Tết Đinh Mùi', image: null },
  { slug: 'trung-thu', name: 'Set quà Trung Thu', image: null },
  { slug: 'tay-bac', name: 'Set quà Tây Bắc', image: null },
  { slug: 'co-do-hue', name: 'Set quà Cố Đô Huế', image: null },
  { slug: 'thanh-lap', name: 'Set quà Thành Lập', image: null },
  { slug: 'bac-bo', name: 'Set quà Bắc Bộ', image: null },
  { slug: '8-3', name: 'Set quà 8/3', image: null },
  { slug: 'nam-bo', name: 'Set quà Nam Bộ', image: null },
  { slug: '20-10', name: 'Set quà 20/10', image: null },
]

export const featured = ['tet-dinh-mui', 'trung-thu', 'co-do-hue']

export const heroSlides = [
  {
    title: 'Signature Collection',
    text: 'Sự giao thoa giữa nghệ thuật thủ công và tinh hoa vùng miền. Mỗi hộp quà là một câu chuyện về văn hóa Việt Nam, được trao tay trọn vẹn.',
    image: null,
  },
  {
    title: 'Traces of Vietnam',
    text: 'Hành trình qua những vùng đất, nơi mỗi món quà mang theo hương vị và nghề thủ công địa phương.',
    image: null,
  },
  {
    title: 'The Local Tale',
    text: 'Quà tặng doanh nghiệp mang dấu ấn riêng, kể câu chuyện của người trao và người nhận.',
    image: null,
  },
]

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
