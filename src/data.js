// Ảnh: đặt file ảnh gốc từ Figma vào src/assets/ rồi điền đường dẫn vào trường `image`.
// Để trống thì giao diện hiển thị khung giữ chỗ.

// Giá và mô tả là dữ liệu mẫu để lọc/sắp xếp. Thay bằng số liệu thật.
export const groups = ['Dịp lễ', 'Vùng miền', 'Doanh nghiệp']

export const products = [
  { slug: 'tet-dinh-mui', name: 'Set quà Tết Đinh Mùi', group: 'Dịp lễ', price: 1250000, image: null, blurb: 'Hộp quà Tết với họa tiết dê vàng, trà và mứt truyền thống.' },
  { slug: 'trung-thu', name: 'Set quà Trung Thu', group: 'Dịp lễ', price: 980000, image: null, blurb: 'Bánh trung thu thủ công cùng bộ trà thưởng nguyệt.' },
  { slug: 'tay-bac', name: 'Set quà Tây Bắc', group: 'Vùng miền', price: 1100000, image: null, blurb: 'Đặc sản núi rừng Tây Bắc: trà shan tuyết, mật ong, thảo quả.' },
  { slug: 'co-do-hue', name: 'Set quà Cố Đô Huế', group: 'Vùng miền', price: 1180000, image: null, blurb: 'Mứt gừng, trà sen và nét tinh tế của ẩm thực cung đình Huế.' },
  { slug: 'thanh-lap', name: 'Set quà Thành Lập', group: 'Doanh nghiệp', price: 1420000, image: null, blurb: 'Quà tri ân dành cho lễ kỷ niệm thành lập doanh nghiệp.' },
  { slug: 'bac-bo', name: 'Set quà Bắc Bộ', group: 'Vùng miền', price: 1050000, image: null, blurb: 'Hương vị đồng bằng Bắc Bộ: trà sen Tây Hồ, kẹo lạc, gốm Bát Tràng.' },
  { slug: '8-3', name: 'Set quà 8/3', group: 'Dịp lễ', price: 890000, image: null, blurb: 'Món quà nhẹ nhàng gửi tặng phái đẹp ngày Quốc tế Phụ nữ.' },
  { slug: 'nam-bo', name: 'Set quà Nam Bộ', group: 'Vùng miền', price: 1080000, image: null, blurb: 'Kẹo dừa Bến Tre, hạt điều và hương vị miền Tây sông nước.' },
  { slug: '20-10', name: 'Set quà 20/10', group: 'Dịp lễ', price: 920000, image: null, blurb: 'Lời tri ân ngày Phụ nữ Việt Nam trong hộp quà tinh tế.' },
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
