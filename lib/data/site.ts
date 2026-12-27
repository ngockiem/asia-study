export interface NavItem {
  label: string;
  href: string;
  num: string;
}

export const SITE_INFO = {
  name: "AsiaEdu",
  tagline: "Tư vấn Du học Châu Á",
  hotline: "1800 1234",
  email: "tuvan@asiaedu.vn",
  hours: "08:30 – 20:30 hằng ngày",
  address: "Tầng 9, 142 Nguyễn Đình Chiểu, P. Võ Thị Sáu, Quận 3, TP. Hồ Chí Minh",
  addressShort: "142 Nguyễn Đình Chiểu, P. Võ Thị Sáu",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Trang chủ", href: "/", num: "01" },
  { label: "Quốc gia du học", href: "/quoc-gia-du-hoc", num: "02" },
  { label: "Danh sách trường", href: "/danh-sach-truong", num: "03" },
  { label: "Học bổng du học", href: "/hoc-bong-du-hoc", num: "04" },
  { label: "Thông tin", href: "/thong-tin", num: "05" },
];

export interface HeroSlide {
  id: string;
  label: string;
  pill: string;
  bgColor: string;
  lineArt: string;
  photo: string;
  photoAlt: string;
  petals: [string, string, string];
}

export const HOME_HERO_SLIDES: HeroSlide[] = [
  {
    id: "japan",
    label: "Nhật Bản",
    pill: "NHẬT BẢN",
    bgColor: "#78251F",
    lineArt: "/images/hero_2d_japan_sakura_line_art_3x.webp",
    photo: "/images/destination_japan_3x.webp",
    photoAlt: "Cảnh quan du học Nhật Bản",
    petals: ["#FFE6EC", "#F9B8C8", "#FFF2F5"],
  },
  {
    id: "korea",
    label: "Hàn Quốc",
    pill: "HÀN QUỐC",
    bgColor: "#4E1E29",
    lineArt: "/images/hero_2d_korea_palace_line_art_3x.webp",
    photo: "/images/destination_south_korea_3x.webp",
    photoAlt: "Cảnh quan du học Hàn Quốc",
    petals: ["#F7E3E8", "#E8B8C8", "#FAF0F3"],
  },
  {
    id: "china",
    label: "Trung Quốc",
    pill: "TRUNG QUỐC",
    bgColor: "#8C2D22",
    lineArt: "/images/hero_2d_east_asian_architecture_line_art_3x.webp",
    photo: "/images/destination_china_3x.webp",
    photoAlt: "Cảnh quan du học Trung Quốc",
    petals: ["#FBE5D8", "#F2C4B0", "#FDF1EA"],
  },
];

export const DESTINATIONS = [
  {
    id: "japan",
    name: "Nhật Bản",
    subtitle: "Chất lượng giáo dục hàng đầu",
    image: "/images/destination_japan_3x.webp",
    alt: "Chùa tháp Nhật Bản cùng hoa anh đào mùa xuân",
    href: "/quoc-gia-du-hoc?country=japan",
  },
  {
    id: "korea",
    name: "Hàn Quốc",
    subtitle: "Cơ hội nghề nghiệp rộng mở",
    image: "/images/destination_south_korea_3x.webp",
    alt: "Toàn cảnh Seoul và tháp Namsan trong nắng chiều",
    href: "/quoc-gia-du-hoc?country=korea",
  },
  {
    id: "china",
    name: "Trung Quốc",
    subtitle: "Nền giáo dục đa dạng",
    image: "/images/destination_china_3x.webp",
    alt: "Kiến trúc đại học cổ điển Trung Quốc",
    href: "/quoc-gia-du-hoc?country=china",
  },
  {
    id: "taiwan",
    name: "Đài Loan",
    subtitle: "Chi phí hợp lý",
    image: "/images/destination_taiwan_3x.webp",
    alt: "Đường chân trời Đài Bắc và tháp Taipei 101",
    href: "/quoc-gia-du-hoc?country=taiwan",
  },
];

export const STUDENT_STORIES = [
  {
    id: "01",
    tabLabel: "01 · Thảo Vy (Tokyo)",
    location: "✦ TOKYO · NHẬT BẢN",
    counter: "CÂU CHUYỆN 01 / 03",
    quote:
      "Nhờ AsiaEdu, mình đã hiện thực hóa giấc mơ du học Nhật Bản và có những trải nghiệm tuyệt vời từ những ngày đầu đặt chân đến Tokyo.",
    author: "Nguyễn Thảo Vy",
    program: "Cử nhân Kinh tế Quốc tế · ĐH Waseda",
    badge: "Học bổng 50%",
    image: "/images/story_tokyo_campus_life_3x.webp",
    alt: "Du học sinh Nguyễn Thảo Vy tại khuôn viên đại học Tokyo",
  },
  {
    id: "02",
    tabLabel: "02 · Minh Quân (Seoul)",
    location: "✦ SEOUL · HÀN QUỐC",
    counter: "CÂU CHUYỆN 02 / 03",
    quote:
      "Hồ sơ visa D2 và bài luận học bổng của mình được cố vấn chỉnh sửa tỉ mỉ từng chi tiết, giúp mình trúng tuyển ngay từ kỳ đầu tiên.",
    author: "Trần Minh Quân",
    program: "Cử nhân Truyền thông · ĐH Yonsei",
    badge: "Visa D2 · 2025",
    image: "/images/story_seoul_campus_life_3x.webp",
    alt: "Du học sinh Trần Minh Quân tại khuôn viên đại học Yonsei, Seoul",
  },
  {
    id: "03",
    tabLabel: "03 · Hoàng Anh (Đài Bắc)",
    location: "✦ ĐÀI BẮC · ĐÀI LOAN",
    counter: "CÂU CHUYỆN 03 / 03",
    quote:
      "Mọi khoản chi phí đều minh bạch ngay từ đầu. Khi vừa hạ cánh xuống Đài Bắc, mình đã được hỗ trợ ổn định ký túc xá rất chu đáo.",
    author: "Lê Hoàng Anh",
    program: "Thạc sĩ Quản trị · ĐH Quốc lập Đài Loan",
    badge: "Học bổng MOE",
    image: "/images/story_taipei_campus_life_3x.webp",
    alt: "Du học sinh Lê Hoàng Anh tại khuôn viên đại học Quốc lập Đài Loan",
  },
];

export const JOURNEY_STEPS = [
  {
    num: "01",
    title: "Tư vấn & định hướng",
    desc: "Đánh giá năng lực, sở thích và ngân sách gia đình để phác thảo lộ trình phù hợp.",
  },
  {
    num: "02",
    title: "Lựa chọn trường & ngành",
    desc: "Đề xuất danh sách trường đối tác top đầu cùng cơ hội học bổng tối ưu.",
  },
  {
    num: "03",
    title: "Chuẩn bị hồ sơ",
    desc: "Dịch thuật, công chứng và hoàn thiện bài luận cá nhân ấn tượng.",
  },
  {
    num: "04",
    title: "Nộp hồ sơ & xin visa",
    desc: "Luyện phỏng vấn 1:1 cùng chuyên gia và theo dõi sát sao kết quả visa.",
  },
  {
    num: "05",
    title: "Chuẩn bị trước khi bay",
    desc: "Hướng dẫn hành trang, đặt vé máy bay và kết nối cộng đồng du học sinh.",
  },
  {
    num: "06",
    title: "Hỗ trợ sau nhập học",
    desc: "Đón sân bay, ổn định chỗ ở và đồng hành suốt quá trình học tập tại bản xứ.",
    highlight: true,
  },
];

export const WHY_US_PILLARS = [
  {
    num: "01",
    title: "Tư vấn cá nhân hóa",
    desc: "Đánh giá học lực, sở thích và ngân sách để chọn đúng trường, đúng ngành.",
  },
  {
    num: "02",
    title: "Minh bạch về chi phí",
    desc: "Công khai toàn bộ học phí, sinh hoạt phí và lộ trình tài chính ngay từ đầu.",
  },
  {
    num: "03",
    title: "Hỗ trợ từ A đến Z",
    desc: "Hoàn thiện hồ sơ học bổng, luyện phỏng vấn và xử lý thủ tục visa trọn gói.",
  },
  {
    num: "04",
    title: "Đồng hành lâu dài",
    desc: "Đón sân bay, sắp xếp ký túc xá và hỗ trợ hòa nhập suốt thời gian học tập.",
  },
];

export type CountryKey = "japan" | "korea" | "china" | "taiwan";

export interface CountryProfile {
  id: CountryKey;
  label: string;
  title: string;
  livingBudgetSummary: string;
  description: string;
  featuredBorder: boolean;
  citiesTag: string;
  citiesTagTone: "light" | "sand";
  lifeTag: string;
  imageTop: string;
  imageTopAlt: string;
  imageBottom: string;
  imageBottomAlt: string;
  metrics: {
    eyebrow: string;
    value: string;
    note: string;
  }[];
  visaHighlightTitle: string;
  visaHighlightBody: string;
  ctaLabel: string;
}

export const COUNTRY_PROFILES: CountryProfile[] = [
  {
    id: "japan",
    label: "Nhật Bản",
    title: "Du học Nhật Bản",
    livingBudgetSummary: "Sinh hoạt phí: ~15–20 triệu/tháng",
    description:
      "Môi trường sống an toàn hàng đầu thế giới, hệ thống giao thông công cộng chuẩn xác và chính sách cho phép sinh viên quốc tế làm thêm hợp pháp ngay sau khi nhập cảnh.",
    featuredBorder: true,
    citiesTag: "Tokyo · Osaka · Kyoto",
    citiesTagTone: "light",
    lifeTag: "Ký túc xá & Đời sống",
    imageTop: "/images/country_guide_japan_tokyo_street_3x.webp",
    imageTopAlt: "Khu phố đại học tại Tokyo Nhật Bản",
    imageBottom: "/images/country_guide_japan_student_life_3x.webp",
    imageBottomAlt: "Phòng ký túc xá sinh viên tại Nhật Bản",
    metrics: [
      {
        eyebrow: "Chi phí sinh hoạt",
        value: "90.000–120.000 Yên/tháng",
        note: "Bao gồm KTX/nhà thuê, ăn uống và đi lại",
      },
      {
        eyebrow: "Làm thêm hợp pháp",
        value: "28 giờ/tuần · ~1.150 Yên/giờ",
        note: "Đủ trang trải 80%–100% chi phí sinh hoạt",
      },
      {
        eyebrow: "Cơ hội sau tốt nghiệp",
        value: "Chuyển visa lao động 100%",
        note: "Thiếu nhân lực chất lượng cao ngành IT, kỹ thuật",
      },
    ],
    visaHighlightTitle: "Visa & Chứng minh tài chính:",
    visaHighlightBody: "COE trước kỳ nhập học 3–4 tháng, sổ tiết kiệm từ 500 triệu.",
    ctaLabel: "Xem trường tại Nhật Bản",
  },
  {
    id: "korea",
    label: "Hàn Quốc",
    title: "Du học Hàn Quốc",
    livingBudgetSummary: "Sinh hoạt phí: ~12–16 triệu/tháng",
    description:
      "Nhịp sống trẻ trung, công nghệ hiện đại và hệ thống học bổng đầu vào hào phóng theo chứng chỉ TOPIK/IELTS tại cả trường công lập lẫn tư thục.",
    featuredBorder: false,
    citiesTag: "Seoul · Busan · Incheon",
    citiesTagTone: "sand",
    lifeTag: "Đời sống sinh viên Seoul",
    imageTop: "/images/country_guide_korea_seoul_boulevard_3x.webp",
    imageTopAlt: "Đại lộ mùa thu tại Seoul Hàn Quốc",
    imageBottom: "/images/country_guide_korea_student_life_3x.webp",
    imageBottomAlt: "Không gian cafe học tập tại Seoul",
    metrics: [
      {
        eyebrow: "Chi phí sinh hoạt",
        value: "700.000–950.000 Won/tháng",
        note: "KTX trường giá mềm, ẩm thực đa dạng",
      },
      {
        eyebrow: "Làm thêm hợp pháp",
        value: "20–25 giờ/tuần · ~10.000 Won/giờ",
        note: "Toàn thời gian vào các kỳ nghỉ hè & đông",
      },
      {
        eyebrow: "Cơ hội sau tốt nghiệp",
        value: "Visa D-10 tìm việc 2 năm",
        note: "Dễ chuyển sang visa E-7 tại tập đoàn Hàn",
      },
    ],
    visaHighlightTitle: "Visa thẳng & Top 1%:",
    visaHighlightBody: "Miễn phỏng vấn Đại sứ quán với các trường chứng nhận ưu tú.",
    ctaLabel: "Xem trường tại Hàn Quốc",
  },
  {
    id: "china",
    label: "Trung Quốc",
    title: "Du học Trung Quốc",
    livingBudgetSummary: "Sinh hoạt phí: ~7–11 triệu/tháng",
    description:
      "Chi phí học tập và sinh hoạt dễ chịu nhất trong nhóm 4 quốc gia, nổi bật với học bổng Chính phủ CSC và Khổng Tử CIS tài trợ cả học phí, ký túc xá và sinh hoạt phí hằng tháng.",
    featuredBorder: true,
    citiesTag: "Bắc Kinh · Thượng Hải · Hàng Châu",
    citiesTagTone: "light",
    lifeTag: "Hạ tầng khu học xá hiện đại",
    imageTop: "/images/country_guide_china_shanghai_campus_3x.webp",
    imageTopAlt: "Đại lộ đại học tại Thượng Hải Trung Quốc",
    imageBottom: "/images/country_guide_china_student_life_3x.webp",
    imageBottomAlt: "Khuôn viên sinh hoạt sinh viên quốc tế tại Trung Quốc",
    metrics: [
      {
        eyebrow: "Chi phí sinh hoạt",
        value: "2.000–3.200 NDT/tháng",
        note: "Căng-tin trường phong phú, giá rất hợp lý",
      },
      {
        eyebrow: "Học bổng hỗ trợ",
        value: "Bao KTX + 2.500–3.500 NDT/tháng",
        note: "Giảm tối đa gánh nặng tài chính cho gia đình",
      },
      {
        eyebrow: "Cơ hội nghề nghiệp",
        value: "Thương mại & Chuỗi cung ứng",
        note: "Lợi thế lớn khi thông thạo tiếng Trung tại VN",
      },
    ],
    visaHighlightTitle: "Visa X1 / X2:",
    visaHighlightBody: "Thủ tục tinh gọn với giấy báo trúng tuyển JW201/JW202 từ trường.",
    ctaLabel: "Xem trường tại Trung Quốc",
  },
  {
    id: "taiwan",
    label: "Đài Loan",
    title: "Du học Đài Loan",
    livingBudgetSummary: "Sinh hoạt phí: ~9–13 triệu/tháng",
    description:
      "Điểm đến lý tưởng cho khối ngành công nghệ bán dẫn, điện tử và quản trị với môi trường sống thân thiện, nhiều lộ trình học bằng tiếng Anh hoặc Hệ 1+4 linh hoạt.",
    featuredBorder: false,
    citiesTag: "Đài Bắc · Đài Nam · Tân Trúc",
    citiesTagTone: "sand",
    lifeTag: "Văn hóa thân thiện & gần gũi",
    imageTop: "/images/country_guide_taiwan_taipei_avenue_3x.webp",
    imageTopAlt: "Đại lộ hàng cọ hướng tháp Taipei 101 tại Đài Loan",
    imageBottom: "/images/country_guide_taiwan_student_life_3x.webp",
    imageBottomAlt: "Góc phố cafe và hiệu sách tại Đài Bắc",
    metrics: [
      {
        eyebrow: "Chi phí sinh hoạt",
        value: "11.000–16.000 Đài tệ/tháng",
        note: "Hợp lý hơn đáng kể tại Đài Trung & Đài Nam",
      },
      {
        eyebrow: "Làm thêm & Thực tập",
        value: "20 giờ/tuần · ~190 Đài tệ/giờ",
        note: "Nhiều kỳ thực tập có lương tại khu công nghệ",
      },
      {
        eyebrow: "Cơ hội sau tốt nghiệp",
        value: "Ở lại làm việc theo thang điểm",
        note: "Nhu cầu cao kỹ sư bán dẫn và quản lý sản xuất",
      },
    ],
    visaHighlightTitle: "Hệ 1+4 & Song ngữ:",
    visaHighlightBody: "Học sinh chưa có TOCFL vẫn có thể nộp hồ sơ từ năm dự bị tiếng.",
    ctaLabel: "Xem trường tại Đài Loan",
  },
];

export const VISA_ROADMAP_STEPS = [
  {
    step: "Bước đầu · Trước 8–9 tháng",
    title: "Định hướng quốc gia & ngành học",
    desc: "Đánh giá học bạ, ngân sách gia đình và sở thích nghề nghiệp để khoanh vùng 2–3 trường mục tiêu phù hợp nhất.",
    badge: "✦ Tư vấn chọn trường 1:1",
    icon: "explore" as const,
  },
  {
    step: "Tích lũy · Trước 5–7 tháng",
    title: "Hoàn thiện chứng chỉ ngoại ngữ",
    desc: "Luyện thi JLPT/EJU, TOPIK, HSK, TOCFL hoặc IELTS theo chuẩn đầu vào từng hệ đào tạo để tăng cơ hội miễn giảm học phí.",
    badge: "✦ Nâng mức học bổng đầu vào",
    icon: "book" as const,
  },
  {
    step: "Nộp đơn · Trước 3–4 tháng",
    title: "Dịch thuật hồ sơ & phỏng vấn",
    desc: "Biên tập bài luận Study Plan, thư giới thiệu, công chứng học bạ và luyện phỏng vấn trực tiếp cùng hội đồng tuyển sinh.",
    badge: "✦ Nhận thư mời nhập học",
    icon: "file" as const,
  },
  {
    step: "Xuất cảnh · Trước 1–2 tháng",
    title: "Xin Visa & sắp xếp ký túc xá",
    desc: "Hoàn tất hồ sơ tài chính, nộp xin visa tại Đại sứ quán, đặt vé máy bay và đăng ký đón sân bay cùng cộng đồng du học sinh.",
    badge: "✦ Đồng hành đến khi nhập học",
    icon: "plane" as const,
  },
];

export interface UniversityItem {
  id: string;
  country: CountryKey;
  featuredBorder: boolean;
  name: string;
  tuition: string;
  badgeTop: string;
  badgeTopTone: "light" | "sand";
  badgeBottom: string;
  cover: string;
  coverAlt: string;
  gallery: { src: string; alt: string }[];
  description: string;
  strengths: string;
  requirements: string;
  scholarships: { name: string; benefit: string }[];
}

export const UNIVERSITIES: UniversityItem[] = [
  {
    id: "utokyo",
    country: "japan",
    featuredBorder: true,
    name: "Đại học Tokyo (University of Tokyo)",
    tuition: "~535.800 Yên/năm · Kỳ tháng 4 & 9",
    badgeTop: "Nhật Bản · Top 1",
    badgeTopTone: "light",
    badgeBottom: "Tokyo · QS #32",
    cover: "/images/university_cover_university_of_tokyo_3x.webp",
    coverAlt: "Khuôn viên Đại học Tokyo Nhật Bản",
    gallery: [
      { src: "/images/university_gallery_university_of_tokyo_1_3x.webp", alt: "Cổng chính Akamon Đại học Tokyo" },
      { src: "/images/university_gallery_university_of_tokyo_2_3x.webp", alt: "Thư viện trung tâm Đại học Tokyo" },
      { src: "/images/university_gallery_university_of_tokyo_3_3x.webp", alt: "Phòng thí nghiệm AI và Robotics" },
      { src: "/images/university_gallery_university_of_tokyo_4_3x.webp", alt: "Sân trường đầy nắng tại Hongo" },
      { src: "/images/university_gallery_university_of_tokyo_5_3x.webp", alt: "Giảng đường gạch đỏ cổ điển" },
      { src: "/images/university_gallery_university_of_tokyo_6_3x.webp", alt: "Không gian cafe và tự học sinh viên" },
    ],
    description:
      "Trường đại học nghiên cứu số 1 Nhật Bản với các chương trình Cử nhân & Thạc sĩ giảng dạy hoàn toàn bằng tiếng Anh (PEAK) và tiếng Nhật.",
    strengths: "Kỹ thuật, Trí tuệ nhân tạo, Kinh tế & Khoa học tự nhiên.",
    requirements: "GPA từ 8.5/10, IELTS 7.0+ hoặc JLPT N1, SAT/EJU.",
    scholarships: [
      { name: "Học bổng Chính phủ MEXT", benefit: "100% học phí + 117.000–144.000 Yên/tháng" },
      { name: "UTokyo PEAK Scholarship", benefit: "Miễn 100% học phí + 126.000 Yên/tháng" },
      { name: "Miễn giảm học phí UTokyo", benefit: "Giảm 50%–100% học phí theo kết quả học tập" },
    ],
  },
  {
    id: "waseda",
    country: "japan",
    featuredBorder: false,
    name: "Đại học Waseda (Waseda University)",
    tuition: "1.200.000–1.500.000 Yên/năm · Kỳ tháng 4 & 9",
    badgeTop: "Nhật Bản · Tư thục",
    badgeTopTone: "sand",
    badgeBottom: "Tokyo · 13 Khoa",
    cover: "/images/university_cover_waseda_university_3x.webp",
    coverAlt: "Khuôn viên Đại học Waseda tại Tokyo",
    gallery: [
      { src: "/images/university_gallery_waseda_university_1_3x.webp", alt: "Vườn Okuma xanh mát tại Waseda" },
      { src: "/images/university_gallery_waseda_university_2_3x.webp", alt: "Không gian giao lưu sinh viên quốc tế" },
      { src: "/images/university_gallery_waseda_university_3_3x.webp", alt: "Phòng studio truyền thông báo chí" },
      { src: "/images/university_gallery_waseda_university_4_3x.webp", alt: "Phòng đọc sách gỗ cổ điển" },
      { src: "/images/university_gallery_waseda_university_5_3x.webp", alt: "Đường hoa anh đào mùa xuân trong trường" },
      { src: "/images/university_gallery_waseda_university_6_3x.webp", alt: "Lớp học thảo luận chuyên đề hiện đại" },
    ],
    description:
      "Nổi tiếng với môi trường quốc tế năng động ngay trung tâm Tokyo và mạng lưới cựu sinh viên doanh nghiệp rộng khắp châu Á.",
    strengths: "Quản trị kinh doanh, Quan hệ quốc tế, Truyền thông.",
    requirements: "GPA từ 7.8/10, IELTS 6.5 hoặc JLPT N2 trở lên.",
    scholarships: [
      { name: "Partial Tuition Waiver", benefit: "Giảm 30%–50% học phí cho sinh viên quốc tế" },
      { name: "Azusa Ono Memorial", benefit: "Hỗ trợ 400.000 Yên/năm khi trúng tuyển sớm" },
      { name: "JASSO Honors Scholarship", benefit: "Trợ cấp sinh hoạt 48.000 Yên/tháng trong năm đầu" },
    ],
  },
  {
    id: "snu",
    country: "korea",
    featuredBorder: true,
    name: "Đại học Quốc gia Seoul (SNU)",
    tuition: "~5.800.000–6.600.000 Won/năm · Kỳ tháng 3 & 9",
    badgeTop: "Hàn Quốc · Top 1",
    badgeTopTone: "light",
    badgeBottom: "Seoul · Nhóm SKY",
    cover: "/images/university_cover_seoul_national_university_3x.webp",
    coverAlt: "Khuôn viên Đại học Quốc gia Seoul",
    gallery: [
      { src: "/images/university_gallery_seoul_national_university_1_3x.webp", alt: "Thư viện kính Kwanjeong Đại học Quốc gia Seoul" },
      { src: "/images/university_gallery_seoul_national_university_2_3x.webp", alt: "Phòng thí nghiệm bán dẫn SNU" },
      { src: "/images/university_gallery_seoul_national_university_3_3x.webp", alt: "Đường lá phong mùa thu tại Gwanak" },
      { src: "/images/university_gallery_seoul_national_university_4_3x.webp", alt: "Không gian cafe học tập sinh viên Seoul" },
      { src: "/images/university_gallery_seoul_national_university_5_3x.webp", alt: "Giảng đường lớn hiện đại tại SNU" },
      { src: "/images/university_gallery_seoul_national_university_6_3x.webp", alt: "Hồ nước và quảng trường khuôn viên SNU" },
    ],
    description:
      "Ngôi trường số 1 Hàn Quốc với mức học phí công lập hợp lý và nhiều suất tài trợ toàn phần dành cho sinh viên quốc tế xuất sắc.",
    strengths: "Công nghệ bán dẫn, Kinh doanh quốc tế, Khoa học dữ liệu.",
    requirements: "GPA 8.3/10+, TOPIK cấp 4–5 hoặc IELTS 6.5+.",
    scholarships: [
      { name: "Học bổng Chính phủ GKS", benefit: "100% học phí + vé máy bay + 1.000.000 Won/tháng" },
      { name: "SNU Global Scholarship", benefit: "Miễn 100% học phí + 1.200.000 Won/tháng" },
      { name: "Glo-Harmony Scholarship", benefit: "Miễn toàn bộ học phí + trợ cấp 600.000 Won/tháng" },
    ],
  },
  {
    id: "yonsei",
    country: "korea",
    featuredBorder: false,
    name: "Đại học Yonsei (Yonsei University)",
    tuition: "~8.500.000 Won/năm · Kỳ tháng 3 & 9",
    badgeTop: "Hàn Quốc · SKY",
    badgeTopTone: "sand",
    badgeBottom: "Seoul · Hệ UIC",
    cover: "/images/university_cover_yonsei_university_3x.webp",
    coverAlt: "Khuôn viên Đại học Yonsei Hàn Quốc",
    gallery: [
      { src: "/images/university_gallery_yonsei_university_1_3x.webp", alt: "Đại lộ Baekyang-ro Đại học Yonsei" },
      { src: "/images/university_gallery_yonsei_university_2_3x.webp", alt: "Lớp học thảo luận hệ quốc tế UIC" },
      { src: "/images/university_gallery_yonsei_university_3_3x.webp", alt: "Khu học xá hiện đại tại Songdo" },
      { src: "/images/university_gallery_yonsei_university_4_3x.webp", alt: "Sân đá cổ kính phủ dây leo xanh" },
      { src: "/images/university_gallery_yonsei_university_5_3x.webp", alt: "Studio truyền thông số và thiết kế" },
      { src: "/images/university_gallery_yonsei_university_6_3x.webp", alt: "Thư viện trung tâm hướng đồi xanh" },
    ],
    description:
      "Sở hữu học viện quốc tế Underwood (UIC) đào tạo 100% bằng tiếng Anh cùng khu học xá Songdo hiện đại bậc nhất châu Á.",
    strengths: "Kinh tế, Truyền thông số, Thiết kế & Y khoa.",
    requirements: "GPA 7.8/10+, TOPIK 4 hoặc IELTS 6.5 (UIC).",
    scholarships: [
      { name: "UIC Admissions Scholarship", benefit: "Miễn 100% học phí kỳ đầu hoặc toàn khóa 4 năm" },
      { name: "Merit-Based Tuition Waiver", benefit: "Giảm 40%–70% học phí theo GPA từng học kỳ" },
      { name: "Songdo Dormitory Grant", benefit: "Hỗ trợ chi phí ký túc xá quốc tế năm nhất" },
    ],
  },
  {
    id: "tsinghua",
    country: "china",
    featuredBorder: true,
    name: "Đại học Thanh Hoa (Tsinghua University)",
    tuition: "26.000–40.000 NDT/năm · Tháng 9",
    badgeTop: "Trung Quốc · C9",
    badgeTopTone: "light",
    badgeBottom: "Bắc Kinh · QS #20",
    cover: "/images/university_cover_tsinghua_university_3x.webp",
    coverAlt: "Khuôn viên Đại học Thanh Hoa Bắc Kinh",
    gallery: [
      { src: "/images/university_gallery_tsinghua_university_1_3x.webp", alt: "Giảng đường lớn Thanh Hoa" },
      { src: "/images/university_gallery_tsinghua_university_2_3x.webp", alt: "Hồ sen và đình cổ trong khuôn viên" },
      { src: "/images/university_gallery_tsinghua_university_3_3x.webp", alt: "Xưởng sáng tạo kiến trúc và AI" },
      { src: "/images/university_gallery_tsinghua_university_4_3x.webp", alt: "Thư viện khoa học kỹ thuật Thanh Hoa" },
      { src: "/images/university_gallery_tsinghua_university_5_3x.webp", alt: "Đường rợp bóng cây trong khu học xá" },
      { src: "/images/university_gallery_tsinghua_university_6_3x.webp", alt: "Sân ký túc xá sau đại học quốc tế" },
    ],
    description:
      "Đứng đầu khối kỹ thuật và công nghệ tại Trung Quốc với hệ thống phòng thí nghiệm trọng điểm quốc gia và ký túc xá quốc tế.",
    strengths: "Khoa học máy tính, Kiến trúc, Quản trị & Tài chính.",
    requirements: "GPA 8.5/10+, HSK 5–6 hoặc IELTS 6.5 (hệ tiếng Anh).",
    scholarships: [
      { name: "Học bổng Chính phủ CSC", benefit: "100% học phí + ký túc xá + 2.500–3.500 NDT/tháng" },
      { name: "Beijing Gov. Scholarship", benefit: "Miễn 50%–100% học phí năm học đầu tiên" },
      { name: "Tsinghua Excellence Award", benefit: "Tài trợ học phí & sinh hoạt phí cho Thạc sĩ/Tiến sĩ" },
    ],
  },
  {
    id: "fudan",
    country: "china",
    featuredBorder: false,
    name: "Đại học Phúc Đán (Fudan University)",
    tuition: "23.000–35.000 NDT/năm · Tháng 9",
    badgeTop: "Trung Quốc · C9",
    badgeTopTone: "sand",
    badgeBottom: "Thượng Hải · QS #39",
    cover: "/images/university_cover_fudan_university_3x.webp",
    coverAlt: "Khuôn viên Đại học Phúc Đán Thượng Hải",
    gallery: [
      { src: "/images/university_gallery_fudan_university_1_3x.webp", alt: "Khuôn viên Handan cổ kính tại Thượng Hải" },
      { src: "/images/university_gallery_fudan_university_2_3x.webp", alt: "Phòng mô phỏng tài chính định lượng" },
      { src: "/images/university_gallery_fudan_university_3_3x.webp", alt: "Hoa anh đào trước tòa nhà nhân văn" },
      { src: "/images/university_gallery_fudan_university_4_3x.webp", alt: "Studio báo chí và truyền thông đa phương tiện" },
      { src: "/images/university_gallery_fudan_university_5_3x.webp", alt: "Thư viện văn hiến Phúc Đán" },
      { src: "/images/university_gallery_fudan_university_6_3x.webp", alt: "Sinh viên thảo luận trên thảm cỏ khu học xá" },
    ],
    description:
      "Tọa lạc tại trung tâm tài chính Thượng Hải, nổi bật về Kinh tế, Báo chí – Truyền thông, Ngôn ngữ Trung và Y khoa.",
    strengths: "Tài chính quốc tế, Ngôn ngữ Trung, Thương mại.",
    requirements: "GPA 8.0/10+, HSK 5 trở lên (hoặc hệ dự bị tiếng).",
    scholarships: [
      { name: "Shanghai Gov. Scholarship", benefit: "Loại A toàn phần hoặc Loại B miễn 100% học phí" },
      { name: "Học bổng Khổng Tử (CIS)", benefit: "100% học phí + KTX + 2.500 NDT/tháng ngành Hán ngữ" },
      { name: "Fudan Dean's Scholarship", benefit: "Hỗ trợ 50%–100% học phí cho sinh viên xuất sắc" },
    ],
  },
  {
    id: "ntu",
    country: "taiwan",
    featuredBorder: true,
    name: "Đại học Quốc gia Đài Loan (NTU)",
    tuition: "100.000–120.000 Đài tệ/năm · Tháng 2 & 9",
    badgeTop: "Đài Loan · Top 1",
    badgeTopTone: "light",
    badgeBottom: "Đài Bắc · QS #68",
    cover: "/images/university_cover_national_taiwan_university_3x.webp",
    coverAlt: "Đại lộ hàng cọ Đại học Quốc gia Đài Loan",
    gallery: [
      { src: "/images/university_gallery_national_taiwan_university_1_3x.webp", alt: "Thư viện trung tâm Đại học Quốc gia Đài Loan" },
      { src: "/images/university_gallery_national_taiwan_university_2_3x.webp", alt: "Phòng thí nghiệm bán dẫn và điện tử NTU" },
      { src: "/images/university_gallery_national_taiwan_university_3_3x.webp", alt: "Hồ Túy Nguyệt xanh mát trong trường" },
      { src: "/images/university_gallery_national_taiwan_university_4_3x.webp", alt: "Bàn tự học ngoài trời dưới tán cây" },
      { src: "/images/university_gallery_national_taiwan_university_5_3x.webp", alt: "Phòng đọc sách mở cửa 24/7 tại Đài Bắc" },
      { src: "/images/university_gallery_national_taiwan_university_6_3x.webp", alt: "Lớp học song ngữ Hoa Anh hiện đại" },
    ],
    description:
      "Trường công lập danh tiếng nhất Đài Loan với chương trình đào tạo song ngữ Hoa – Anh và cơ hội thực tập tại các tập đoàn công nghệ lớn.",
    strengths: "Công nghệ bán dẫn, Điện tử, Quản trị kinh doanh.",
    requirements: "GPA 7.8/10+, TOCFL cấp 3–4 hoặc IELTS 6.0+.",
    scholarships: [
      { name: "Học bổng Bộ Giáo dục MOE", benefit: "40.000 Đài tệ/kỳ + 15.000–20.000 Đài tệ/tháng" },
      { name: "NTU Outstanding Student", benefit: "Miễn 100% học phí + trợ cấp 6.000–8.000 Đài tệ/tháng" },
      { name: "NTU Graduate Scholarship", benefit: "Miễn học phí & tín chỉ cho bậc Thạc sĩ/Tiến sĩ" },
    ],
  },
  {
    id: "ncku",
    country: "taiwan",
    featuredBorder: false,
    name: "ĐH Quốc gia Thành Công (NCKU)",
    tuition: "95.000–110.000 Đài tệ/năm · Tháng 2 & 9",
    badgeTop: "Đài Loan · Trọng điểm",
    badgeTopTone: "sand",
    badgeBottom: "Đài Nam · Kỹ thuật",
    cover: "/images/university_cover_national_cheng_kung_university_3x.webp",
    coverAlt: "Khuôn viên Đại học Quốc gia Thành Công Đài Loan",
    gallery: [
      { src: "/images/university_gallery_national_cheng_kung_university_1_3x.webp", alt: "Vườn cây đa cổ thụ Banyan Garden NCKU" },
      { src: "/images/university_gallery_national_cheng_kung_university_2_3x.webp", alt: "Xưởng thiết kế công nghiệp và in 3D" },
      { src: "/images/university_gallery_national_cheng_kung_university_3_3x.webp", alt: "Thư viện kính hiện đại tại Đài Nam" },
      { src: "/images/university_gallery_national_cheng_kung_university_4_3x.webp", alt: "Sân gạch đỏ và hàng cọ đầy nắng" },
      { src: "/images/university_gallery_national_cheng_kung_university_5_3x.webp", alt: "Phòng thí nghiệm cơ khí và robotics" },
      { src: "/images/university_gallery_national_cheng_kung_university_6_3x.webp", alt: "Trung tâm giao lưu sinh viên quốc tế" },
    ],
    description:
      "Liên kết chặt chẽ với khu công nghệ cao Tainan Science Park, chi phí sinh hoạt dễ chịu và tỷ lệ có việc làm sau tốt nghiệp rất cao.",
    strengths: "Cơ khí, Thiết kế công nghiệp, Bán dẫn & Y tế.",
    requirements: "GPA 7.2/10+, có lộ trình Hệ 1+4 cho học sinh mới.",
    scholarships: [
      { name: "NCKU Distinguished Award", benefit: "Miễn 50%–100% học phí + 10.000 Đài tệ/tháng" },
      { name: "Tainan Tech Talent", benefit: "Tài trợ học phí + cam kết thực tập có lương" },
      { name: "Hệ 1+4 Dự bị Tiếng", benefit: "Miễn chứng chỉ đầu vào + học bổng năm chuyên ngành" },
    ],
  },
];

export interface ScholarshipItem {
  id: string;
  country: CountryKey;
  featured: boolean;
  tag: string;
  deadline: string;
  title: string;
  value: string;
  description: string;
  bullets: string[];
  level: string;
  image: string;
  imageAlt: string;
}

export const SCHOLARSHIPS: ScholarshipItem[] = [
  {
    id: "mext",
    country: "japan",
    featured: true,
    tag: "✦ Nhật Bản · Chính phủ",
    deadline: "Hạn nộp: 15/04/2026",
    title: "Học bổng Chính phủ Nhật Bản (MEXT)",
    value: "100% Học phí + 117.000–144.000 Yên/tháng",
    description:
      "Tài trợ toàn phần vé máy bay khứ hồi, học phí và sinh hoạt phí hàng tháng cho bậc Đại học, Thạc sĩ và Tiến sĩ.",
    bullets: [
      "GPA từ 8.0/10 trở lên, ưu tiên có JLPT N2 hoặc IELTS 6.5.",
      "Kế hoạch nghiên cứu rõ ràng & vượt qua vòng phỏng vấn Đại sứ quán.",
    ],
    level: "Bậc: Đại học · Sau đại học",
    image: "/images/scholarship_card_japan_mext_3x.webp",
    imageAlt: "Khuôn viên đại học tại Nhật Bản",
  },
  {
    id: "waseda-jasso",
    country: "japan",
    featured: false,
    tag: "✦ Nhật Bản · Trường đối tác",
    deadline: "Hạn nộp: 30/05/2026",
    title: "Học bổng Miễn giảm Học phí ĐH Waseda & JASSO",
    value: "30%–50% Học phí + Trợ cấp 48.000 Yên/tháng",
    description:
      "Áp dụng cho sinh viên quốc tế trúng tuyển các ngành Kinh tế, Kỹ thuật và Quốc tế học tại Tokyo & Osaka.",
    bullets: [
      "GPA từ 7.5/10, đạt EJU hoặc IELTS 6.0 với hệ tiếng Anh.",
      "Xét duyệt trực tiếp cùng hồ sơ nhập học kỳ tháng 9.",
    ],
    level: "Bậc: Cử nhân · Dự bị tiếng",
    image: "/images/scholarship_card_japan_waseda_3x.webp",
    imageAlt: "Sinh viên du học tại Tokyo Nhật Bản",
  },
  {
    id: "gks",
    country: "korea",
    featured: true,
    tag: "✦ Hàn Quốc · Chính phủ",
    deadline: "Hạn nộp: 20/03/2026",
    title: "Học bổng Chính phủ Hàn Quốc (GKS)",
    value: "100% Học phí + 1.000.000 Won/tháng",
    description:
      "Bao gồm 1 năm học tiếng Hàn miễn phí, bảo hiểm y tế, vé máy bay và toàn bộ học phí chuyên ngành tại hơn 60 trường.",
    bullets: [
      "GPA từ 8.0/10, ưu tiên có TOPIK cấp 3+ hoặc IELTS 6.0+.",
      "Có 2 thư giới thiệu và bài luận định hướng nghề nghiệp.",
    ],
    level: "Bậc: Đại học · Thạc sĩ",
    image: "/images/scholarship_card_korea_gks_3x.webp",
    imageAlt: "Khuôn viên đại học tại Hàn Quốc",
  },
  {
    id: "yonsei-kyunghee",
    country: "korea",
    featured: false,
    tag: "✦ Hàn Quốc · Trường đối tác",
    deadline: "Hạn nộp: 10/05/2026",
    title: "Học bổng Nhập học ĐH Yonsei & Kyung Hee",
    value: "40%–100% Học phí kỳ đầu tiên",
    description:
      "Xét cấp tự động theo điểm TOPIK / IELTS và thành tích học tập THPT, có thể gia hạn theo GPA từng học kỳ.",
    bullets: [
      "TOPIK cấp 4 giảm 50%, TOPIK cấp 5–6 giảm đến 100% học phí.",
      "Hỗ trợ hồ sơ visa D2 thẳng không cần qua trung gian.",
    ],
    level: "Bậc: Cử nhân · Cao học",
    image: "/images/scholarship_card_korea_yonsei_3x.webp",
    imageAlt: "Sinh viên du học tại Seoul Hàn Quốc",
  },
  {
    id: "csc",
    country: "china",
    featured: true,
    tag: "✦ Trung Quốc · Chính phủ",
    deadline: "Hạn nộp: 31/03/2026",
    title: "Học bổng Chính phủ Trung Quốc (CSC)",
    value: "100% Học phí + Ký túc xá + 2.500–3.500 NDT/tháng",
    description:
      "Chương trình tài trợ toàn phần tại hơn 280 trường đại học trọng điểm ở Bắc Kinh, Thượng Hải, Hàng Châu và Quảng Châu.",
    bullets: [
      "GPA từ 7.5/10, có HSK 4–5 hoặc IELTS 6.0 (hệ tiếng Anh).",
      "Miễn 100% phí ký túc xá & bảo hiểm y tế toàn diện.",
    ],
    level: "Bậc: Đại học · Thạc sĩ · Tiến sĩ",
    image: "/images/scholarship_card_china_csc_3x.webp",
    imageAlt: "Khuôn viên đại học tại Trung Quốc",
  },
  {
    id: "cis",
    country: "china",
    featured: false,
    tag: "✦ Trung Quốc · Ngôn ngữ",
    deadline: "Hạn nộp: 15/05/2026",
    title: "Học bổng Giáo viên Tiếng Trung Quốc tế (CIS)",
    value: "100% Học phí + Ký túc xá + 2.500 NDT/tháng",
    description:
      "Dành cho học viên yêu thích Hán ngữ, Sư phạm tiếng Trung hoặc chương trình bồi dưỡng ngôn ngữ 1 học kỳ đến 1 năm.",
    bullets: [
      "Yêu cầu HSK 3 (hệ 1 năm tiếng) hoặc HSK 4–5 (hệ Đại học).",
      "Tỷ lệ đậu cao khi có chứng chỉ HSKK kèm thư giới thiệu chuẩn.",
    ],
    level: "Bậc: Hệ tiếng · Cử nhân",
    image: "/images/scholarship_card_china_cis_3x.webp",
    imageAlt: "Sinh viên học tập tại Trung Quốc",
  },
  {
    id: "moe",
    country: "taiwan",
    featured: true,
    tag: "✦ Đài Loan · Bộ Giáo dục",
    deadline: "Hạn nộp: 31/03/2026",
    title: "Học bổng Bộ Giáo dục Đài Loan (MOE)",
    value: "40.000 Đài tệ/kỳ + 15.000–20.000 Đài tệ/tháng",
    description:
      "Hỗ trợ xuyên suốt 4 năm Đại học hoặc 2 năm Thạc sĩ tại các trường đại học công lập và tư thục hàng đầu Đài Loan.",
    bullets: [
      "GPA từ 7.5/10 trở lên, có TOCFL cấp 3 hoặc IELTS 5.5+.",
      "Phù hợp nhiều ngành: Bán dẫn, Quản trị, Công nghệ thông tin.",
    ],
    level: "Bậc: Đại học · Thạc sĩ",
    image: "/images/scholarship_card_taiwan_moe_3x.webp",
    imageAlt: "Khuôn viên đại học tại Đài Loan",
  },
  {
    id: "ntu-14",
    country: "taiwan",
    featured: false,
    tag: "✦ Đài Loan · Trường đối tác",
    deadline: "Hạn nộp: 25/04/2026",
    title: "Học bổng ĐH Quốc lập Đài Loan (NTU) & Hệ 1+4",
    value: "50%–100% Học phí năm đầu",
    description:
      "Lộ trình linh hoạt cho học sinh tốt nghiệp THPT chưa có chứng chỉ tiếng Hoa cao vẫn có thể vừa học tiếng vừa nhận học bổng.",
    bullets: [
      "GPA từ 7.0/10, xét tuyển học bạ và phỏng vấn trực tuyến.",
      "Được phép làm thêm 20 giờ/tuần sau khi ổn định nhập học.",
    ],
    level: "Bậc: Hệ 1+4 · Cử nhân",
    image: "/images/scholarship_card_taiwan_ntu_3x.webp",
    imageAlt: "Sinh viên du học tại Đài Bắc Đài Loan",
  },
];

export const COST_COMPARISON_ROWS = [
  {
    country: "Nhật Bản",
    tuition: "120–160 triệu VNĐ",
    scholarship: "30%–100% học phí",
    living: "130–170 triệu VNĐ",
    partTime: "Tối đa 28 giờ/tuần",
  },
  {
    country: "Hàn Quốc",
    tuition: "110–150 triệu VNĐ",
    scholarship: "40%–100% học phí",
    living: "120–150 triệu VNĐ",
    partTime: "20–25 giờ/tuần",
  },
  {
    country: "Trung Quốc",
    tuition: "65–95 triệu VNĐ",
    scholarship: "50%–100% + KTX",
    living: "60–85 triệu VNĐ",
    partTime: "Thực tập theo quy định",
  },
  {
    country: "Đài Loan",
    tuition: "75–105 triệu VNĐ",
    scholarship: "50%–100% + Trợ cấp",
    living: "80–100 triệu VNĐ",
    partTime: "Tối đa 20 giờ/tuần",
  },
];

export const SCHOLARSHIP_FACTORS = [
  {
    num: "01",
    timing: "Trước 6–9 tháng",
    title: "Học bạ & Chứng chỉ ngoại ngữ",
    desc: "Điểm trung bình 3 năm từ 7.5 trở lên giúp mở rộng lựa chọn. Chứng chỉ JLPT, TOPIK, HSK hoặc IELTS là lợi thế trực tiếp quyết định mức phần trăm học bổng.",
    tags: ["GPA ≥ 7.5/10", "JLPT / TOPIK / HSK", "IELTS ≥ 6.0"],
  },
  {
    num: "02",
    timing: "Trước 4–5 tháng",
    title: "Bài luận & Thư giới thiệu",
    desc: "Cố vấn AsiaEdu đồng hành biên tập kế hoạch học tập (Study Plan) thể hiện rõ động lực ngành học và định hướng đóng góp sau tốt nghiệp.",
    tags: ["Study Plan 1:1", "02 Thư giới thiệu"],
  },
  {
    num: "03",
    timing: "Trước 2–3 tháng",
    title: "Nộp sớm & Phỏng vấn 1:1",
    desc: "Hồ sơ học bổng cần chuẩn bị sớm để giữ suất xét duyệt đợt đầu và luyện tập phỏng vấn trực tiếp bằng tiếng bản xứ hoặc tiếng Anh cùng chuyên gia.",
    tags: ["Ưu tiên đợt 1", "Mock Interview 1:1"],
  },
];

export const SCHOLARSHIP_FAQS = [
  {
    num: "01",
    eyebrow: "Ngoại ngữ đầu vào",
    question: "Chưa có chứng chỉ ngoại ngữ có xin được học bổng không?",
    answer:
      "Có. Với hệ dự bị tiếng hoặc hệ 1+4 tại Đài Loan và một số trường Nhật Bản, bạn vẫn có thể xin học bổng đầu vào dựa trên điểm GPA học bạ và phỏng vấn, sau đó học bổ sung tiếng trong năm đầu tiên.",
  },
  {
    num: "02",
    eyebrow: "Chứng minh tài chính",
    question: "Đạt học bổng 100% có cần chứng minh tài chính gia đình không?",
    answer:
      "Với học bổng Chính phủ toàn phần (như MEXT, GKS, CSC), giấy xác nhận học bổng thường thay thế phần lớn hồ sơ tài chính. Với học bổng trường 30%–50%, gia đình vẫn cần sổ tiết kiệm đảm bảo chi phí sinh hoạt theo quy định Đại sứ quán.",
  },
  {
    num: "03",
    eyebrow: "Thời điểm nộp hồ sơ",
    question: "Nên bắt đầu chuẩn bị hồ sơ học bổng từ thời điểm nào?",
    answer:
      "Thời điểm lý tưởng là trước kỳ nhập học từ 6 đến 9 tháng để kịp luyện thi chứng chỉ ngoại ngữ, hoàn thiện bài luận cá nhân và nộp hồ sơ đúng đợt xét duyệt đầu tiên (thường có nhiều suất học bổng nhất).",
  },
  {
    num: "04",
    eyebrow: "Điều kiện duy trì",
    question: "Học bổng có được duy trì cho các năm học tiếp theo không?",
    answer:
      "Học bổng Chính phủ (MEXT, GKS, CSC, MOE) duy trì xuyên suốt khóa học nếu bạn đảm bảo điểm chuyên cần và GPA tối thiểu của trường (thường từ 2.5–3.0/4.0). Học bổng trường sẽ xét gia hạn theo kết quả từng năm.",
  },
];

export const ADVISORS = [
  {
    name: "ThS. Minh Thư",
    badge: "Chuyên trách Nhật Bản",
    badgeTone: "light" as const,
    credential: "Cựu học giả MEXT · ĐH Tokyo",
    bio: "8 năm cố vấn hồ sơ MEXT, PEAK và EJU cho học sinh Việt Nam trúng tuyển UTokyo, Waseda, Kyoto.",
    stat: "✦ 140+ suất học bổng Nhật Bản",
    image: "/images/advisor_japan_specialist_minh_thu_3x.webp",
    alt: "Cố vấn Nhật Bản Minh Thư tại AsiaEdu",
  },
  {
    name: "ThS. Hoàng Nam",
    badge: "Chuyên trách Hàn Quốc",
    badgeTone: "sand" as const,
    credential: "Tốt nghiệp ĐH Yonsei (UIC)",
    bio: "Chuyên sâu học bổng GKS, hệ tiếng Anh UIC và chiến lược luyện phỏng vấn nhóm trường SKY tại Seoul.",
    stat: "✦ 115+ hồ sơ GKS & SKY thành công",
    image: "/images/advisor_korea_specialist_hoang_nam_3x.webp",
    alt: "Cố vấn Hàn Quốc Hoàng Nam tại AsiaEdu",
  },
  {
    name: "ThS. Lan Phương",
    badge: "Chuyên trách Trung Quốc",
    badgeTone: "light" as const,
    credential: "Học bổng CSC · ĐH Phúc Đán",
    bio: "Am hiểu quy trình nộp học bổng Chính phủ CSC, CIS và xin thư giới thiệu giáo sư khối C9.",
    stat: "✦ 160+ suất CSC & Khổng Tử",
    image: "/images/advisor_china_specialist_lan_phuong_3x.webp",
    alt: "Cố vấn Trung Quốc Lan Phương tại AsiaEdu",
  },
  {
    name: "ThS. Quốc Bảo",
    badge: "Chuyên trách Đài Loan",
    badgeTone: "sand" as const,
    credential: "Thạc sĩ Kỹ thuật · ĐH Quốc gia Đài Loan",
    bio: "Định hướng ngành bán dẫn, học bổng Bộ Giáo dục MOE và lộ trình Hệ 1+4 dành cho học sinh THPT.",
    stat: "✦ 95+ học bổng MOE & NTU",
    image: "/images/advisor_taiwan_specialist_quoc_bao_3x.webp",
    alt: "Cố vấn Đài Loan Quốc Bảo tại AsiaEdu",
  },
];

export const BOOKING_FAQS = [
  {
    question: "Buổi tư vấn và đánh giá hồ sơ 1:1 có mất phí không?",
    answer:
      "Hoàn toàn miễn phí. Bạn được trao đổi 45 phút cùng chuyên gia quốc gia để nhận danh sách trường gợi ý, mức học bổng khả thi và bảng dự trù chi phí trước khi quyết định đồng hành làm hồ sơ.",
  },
  {
    question: "Chưa có chứng chỉ ngoại ngữ (JLPT/TOPIK/HSK) có đặt lịch được không?",
    answer:
      "Hoàn toàn được. Cố vấn sẽ thiết kế lộ trình học ngoại ngữ song song với thời gian chuẩn bị hồ sơ, hoặc gợi ý các chương trình hệ tiếng Anh và hệ dự bị 1+4 không yêu cầu chứng chỉ đầu vào ngay.",
  },
  {
    question: "Phụ huynh ở tỉnh xa có thể tham gia tư vấn cùng con qua hình thức nào?",
    answer:
      "AsiaEdu tổ chức các buổi họp trực tuyến 3 bên (Phụ huynh – Học viên – Cố vấn) qua Google Meet hoặc Zoom vào khung giờ linh hoạt buổi tối và cuối tuần, kèm bản tóm tắt lộ trình gửi qua Zalo/Email.",
  },
  {
    question: "Sau khi đặt lịch bao lâu thì trung tâm liên hệ xác nhận?",
    answer:
      "Trong giờ làm việc (08:30 – 20:30), chuyên viên phụ trách quốc gia sẽ liên hệ qua điện thoại hoặc Zalo trong vòng 30 phút để chốt khung giờ phù hợp nhất với bạn.",
  },
];
