import img_tn from './assets/products/tay-nguyen.jpg'
import art_1 from './assets/artisans/tran-nam-tuoc.jpg'
import art_2 from './assets/artisans/ha-thi-vinh.jpg'
import art_3 from './assets/artisans/nguyen-van-trung.jpg'
import art_4 from './assets/artisans/ha-ba-dinh.jpg'
import art_5 from './assets/artisans/nguyen-van-chung.jpg'
import art_6 from './assets/artisans/nguyen-van-loi.jpg'
import opt_tranh_dong_ho from './assets/custom/tranh-dong-ho.jpg'
import opt_tuong_dong_bac_ninh from './assets/custom/tuong-dong-bac-ninh.jpg'
import opt_lua_bao_loc from './assets/custom/lua-bao-loc.jpg'
import opt_tra_suoi_giang from './assets/custom/tra-suoi-giang.jpg'
import opt_banh_pia_soc_trang from './assets/custom/banh-pia-soc-trang.jpg'
import opt_hat_ca_phe_cau_dat from './assets/custom/hat-ca-phe-cau-dat.jpg'
import opt_tranh_son_mai_ha_thai from './assets/custom/tranh-son-mai-ha-thai.jpg'
import opt_den_long_hoi_an from './assets/custom/den-long-hoi-an.jpg'
import opt_roi_nuoc_thai_binh from './assets/custom/roi-nuoc-thai-binh.jpg'
import opt_preview_1 from './assets/custom/preview-1.jpg'
import opt_preview_2 from './assets/custom/preview-2.jpg'
import opt_preview_3 from './assets/custom/preview-3.jpg'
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
  { slug: 'tet-dinh-mui', name: 'Set quà Tết Đinh Mùi', tiers: ['Lụa tơ tằm Vạn Phúc', 'Hạt điều rang Lộ Bình Phước', 'Tượng linh vật con giáp'], group: 'Dịp lễ', price: 600000, image: img_0, blurb: 'Hộp quà Tết với họa tiết dê vàng, trà và mứt truyền thống.' },
  { slug: 'trung-thu', name: 'Set quà Trung Thu', group: 'Dịp lễ', price: 550000, image: img_1, blurb: 'Bánh trung thu thủ công cùng bộ trà thưởng nguyệt.' },
  { slug: 'tay-nguyen', name: 'Set quà Tây Nguyên', group: 'Vùng miền', price: 540000, image: img_tn, blurb: 'Cà phê Tây Nguyên, phin gốm và nét hoang sơ của đại ngàn cao nguyên.' },
  { slug: 'tay-bac', name: 'Set quà Tây Bắc', group: 'Vùng miền', price: 520000, image: img_2, blurb: 'Đặc sản núi rừng Tây Bắc: trà shan tuyết, mật ong, thảo quả.' },
  { slug: 'co-do-hue', name: 'Set quà Cố Đô Huế', tiers: ['Gốm sứ Bát Tràng', 'Bánh đậu xanh Hải Dương', 'Tranh Đông Hồ'], group: 'Vùng miền', price: 450000, image: img_3, blurb: 'Mứt gừng, trà sen và nét tinh tế của ẩm thực cung đình Huế.' },
  { slug: 'thanh-lap', name: 'Set quà Thành Lập', group: 'Doanh nghiệp', price: 650000, image: img_4, blurb: 'Quà tri ân dành cho lễ kỷ niệm thành lập doanh nghiệp.' },
  { slug: 'bac-bo', name: 'Set quà Bắc Bộ', group: 'Vùng miền', price: 480000, image: img_5, blurb: 'Hương vị đồng bằng Bắc Bộ: trà sen Tây Hồ, kẹo lạc, gốm Bát Tràng.' },
  { slug: '8-3', name: 'Set quà 8/3', group: 'Dịp lễ', price: 420000, image: img_6, blurb: 'Món quà nhẹ nhàng gửi tặng phái đẹp ngày Quốc tế Phụ nữ.' },
  { slug: 'nam-bo', name: 'Set quà Nam Bộ', group: 'Vùng miền', price: 500000, image: img_7, blurb: 'Kẹo dừa Bến Tre, hạt điều và hương vị miền Tây sông nước.' },
  { slug: '20-10', name: 'Set quà 20/10', group: 'Dịp lễ', price: 430000, image: img_8, blurb: 'Lời tri ân ngày Phụ nữ Việt Nam trong hộp quà tinh tế.' },
]

export const approach = [
  ['01. Lắng nghe và thấu hiểu', 'Bắt đầu từ dịp tặng quà, người nhận, ngân sách và thông điệp bạn muốn gửi gắm.'],
  ['02. Tuyển chọn tinh tế', 'Khám phá những đặc sản vùng miền và sản phẩm thủ công phù hợp với nhu cầu của bạn.'],
  ['03. Cá nhân hoá quà tặng', 'Kết hợp sản phẩm, bao bì và câu chuyện thương hiệu để tạo nên món quà mang dấu ấn riêng.'],
  ['04. Hoàn thiện và kết nối', 'Phối hợp hoàn thiện đơn hàng, đảm bảo từng chi tiết đáp ứng nhu cầu doanh nghiệp.'],
]

export const artisans = [
  { name: 'Ông TRẦN NAM TƯỚC', craft: 'Nghệ nhân gốm sứ', image: art_1 },
  { name: 'Bà HÀ THỊ VỊNH', craft: 'Nghệ nhân gốm sứ', image: art_2 },
  { name: 'Ông NGUYỄN VĂN TRUNG', craft: 'Nghệ nhân đan mây tre', image: art_3 },
  { name: 'Ông HÀ BÁ ĐỊNH', craft: 'Nghệ nhân gốm cổ Chu Đậu', image: art_4 },
  { name: 'Ông NGUYỄN VĂN CHUNG', craft: 'Nghệ nhân đan mây tre', image: art_5 },
  { name: 'Ông NGUYỄN VĂN LỢI', craft: 'Nghệ nhân gốm men Raku', image: art_6 },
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

// Tên lựa chọn theo thiết kế Figma. Giá chưa có trong thiết kế nên là giá mẫu, thay bằng giá thật.
export const customLayers = [
  { id: 1, title: 'Sản phẩm 1' },
  { id: 2, title: 'Sản phẩm 2' },
  { id: 3, title: 'Sản phẩm 3' },
]
export const customOptions = {
  1: [
    { id: '1a', name: 'Tranh Đông Hồ', price: 180000, image: opt_tranh_dong_ho },
    { id: '1b', name: 'Tượng đồng Bắc Ninh', price: 260000, image: opt_tuong_dong_bac_ninh },
    { id: '1c', name: 'Lụa Bảo Lộc', price: 220000, image: opt_lua_bao_loc },
  ],
  2: [
    { id: '2a', name: 'Trà Suối Giàng', price: 150000, image: opt_tra_suoi_giang },
    { id: '2b', name: 'Bánh pía Sóc Trăng', price: 120000, image: opt_banh_pia_soc_trang },
    { id: '2c', name: 'Hạt cà phê Cầu Đất', price: 130000, image: opt_hat_ca_phe_cau_dat },
  ],
  3: [
    { id: '3a', name: 'Tranh sơn mài Hạ Thái', price: 280000, image: opt_tranh_son_mai_ha_thai },
    { id: '3b', name: 'Đèn lồng Hội An', price: 140000, image: opt_den_long_hoi_an },
    { id: '3c', name: 'Rối nước Thái Bình', price: 160000, image: opt_roi_nuoc_thai_binh },
  ],
}
export const customPreview = [opt_preview_1, opt_preview_2, opt_preview_3]

export const formatVND = (n) => n.toLocaleString('vi-VN') + ' VND'
