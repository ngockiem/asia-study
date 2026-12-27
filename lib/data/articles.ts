export type ArticleFilterCategory = "scholarship" | "visa" | "life" | "university";

export interface ArticleSection {
  id: string;
  heading: string;
  tocLabel: string;
  paragraphs?: string[];
  bullets?: { lead?: string; text: string }[];
  ordered?: { lead?: string; text: string }[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  callout?: {
    label: string;
    text: string;
  };
}

export interface Article {
  slug: string;
  categoryLabel: string;
  badgeShort: string;
  filterCategory: ArticleFilterCategory;
  date: string;
  shortDate: string;
  title: string;
  excerpt: string;
  cover: string;
  coverAlt: string;
  searchKeywords: string;
  featured?: boolean;
  lead: string;
  sections: ArticleSection[];
}

export const ARTICLES: Article[] = [
  {
    slug: "hoc-bong-du-hoc-nhat-han-ky-thu-2026",
    categoryLabel: "✦ NHẬT BẢN & HÀN QUỐC · HỌC BỔNG",
    badgeShort: "Tiêu điểm 2026",
    filterCategory: "scholarship",
    date: "24.12.2026",
    shortDate: "24.12",
    title:
      "Toàn cảnh học bổng du học Nhật Bản & Hàn Quốc kỳ Thu 2026: Điều kiện & lộ trình chuẩn bị",
    excerpt:
      "Tổng hợp các gói học bổng toàn phần và bán phần từ Chính phủ MEXT, GKS đến học bổng trường đại học top đầu tại Tokyo và Seoul cho kỳ nhập học tháng 9/2026.",
    cover: "/images/post_cover_01_japan_korea_scholarships_2026_3x.webp",
    coverAlt: "Chùa cổ Nhật Bản mùa thu trong khuôn viên đại học",
    searchKeywords: "nhật bản hàn quốc học bổng mext gks waseda yonsei kaist 2026",
    featured: true,
    lead: "Kỳ nhập học mùa Thu (tháng 9–10/2026) là thời điểm vàng dành cho học sinh, sinh viên Việt Nam muốn săn học bổng bậc Đại học và Sau đại học tại Nhật Bản và Hàn Quốc. Khác với kỳ Xuân vốn cạnh tranh khốc liệt ở khối ngành kỹ thuật bản địa, kỳ Thu mở rộng rất nhiều chỉ tiêu cho các chương trình giảng dạy bằng tiếng Anh (EMI / G30 / Global Track) kèm mức hỗ trợ từ 50% đến 100% học phí.",
    sections: [
      {
        id: "phan-1",
        heading: "1. Bức tranh học bổng Chính phủ: MEXT & GKS 2026",
        tocLabel: "1. Bức tranh học bổng Chính phủ: MEXT & GKS",
        paragraphs: [
          "Hai học bổng danh giá nhất khu vực Đông Á vẫn duy trì quyền lợi toàn phần gồm vé máy bay khứ hồi, miễn 100% học phí và sinh hoạt phí hàng tháng:",
        ],
        bullets: [
          {
            lead: "MEXT (Nhật Bản):",
            text: "Trợ cấp 117.000 JPY/tháng (bậc Đại học) và 143.000–145.000 JPY/tháng (Thạc sĩ/Tiến sĩ). Có hai đường nộp chính: vòng Đại sứ quán (mở tháng 4–5) và vòng Tiến cử từ trường Đại học (University Recommendation, thường chốt hồ sơ từ tháng 11 đến tháng 2 cho kỳ Thu).",
          },
          {
            lead: "GKS (Global Korea Scholarship — Hàn Quốc):",
            text: "Trợ cấp 1.000.000 KRW/tháng (Đại học) và 1.210.000 KRW/tháng (Sau đại học), kèm 1 năm học tiếng Hàn miễn phí trước khi vào chuyên ngành.",
          },
        ],
      },
      {
        id: "phan-2",
        heading: "2. Học bổng từ các trường Đại học Top đầu (University Track)",
        tocLabel: "2. Học bổng từ các trường Đại học Top đầu",
        paragraphs: [
          "Nếu không kịp hoặc không muốn chờ kết quả học bổng Chính phủ, ứng viên hoàn toàn có thể nhắm tới học bổng trực tiếp từ trường:",
        ],
        table: {
          headers: [
            "Quốc gia",
            "Trường tiêu biểu",
            "Tên học bổng",
            "Giá trị hỗ trợ",
            "Yêu cầu tối thiểu",
          ],
          rows: [
            [
              "Nhật Bản",
              "Waseda University",
              "Waseda Partial Tuition Waiver",
              "50% – 100% học phí năm 1–4",
              "GPA ≥ 8.0, IELTS ≥ 6.5 hoặc JLPT N2",
            ],
            [
              "Nhật Bản",
              "Ritsumeikan APU",
              "APU Tuition Reduction",
              "30%, 50%, 80%, 100% học phí",
              "GPA ≥ 7.8, phỏng vấn năng lực & bài luận",
            ],
            [
              "Hàn Quốc",
              "Yonsei University (UIC)",
              "Underwood Admissions Scholarship",
              "50% – 100% học phí 4 năm",
              "GPA ≥ 8.5, IELTS ≥ 7.0 / SAT ≥ 1350",
            ],
            [
              "Hàn Quốc",
              "KAIST",
              "KAIST International Scholarship",
              "100% học phí + 350.000 KRW/tháng",
              "GPA ≥ 8.5, thành tích Toán/Lý/Tin nổi bật",
            ],
          ],
        },
      },
      {
        id: "phan-3",
        heading: "3. Lộ trình chuẩn bị 6 tháng trước hạn nộp",
        tocLabel: "3. Lộ trình chuẩn bị 6 tháng trước hạn nộp",
        ordered: [
          {
            lead: "Tháng 1–2:",
            text: "Chốt danh sách 3–5 trường mục tiêu, kiểm tra chứng chỉ ngoại ngữ (IELTS 6.5+ hoặc TOPIK 4 / JLPT N2).",
          },
          {
            lead: "Tháng 3–4:",
            text: "Hoàn thiện Personal Statement / Study Plan và xin 2 thư giới thiệu (Recommendation Letter) từ giảng viên hoặc giáo viên chủ nhiệm.",
          },
          {
            lead: "Tháng 5–6:",
            text: "Nộp hồ sơ online, luyện phỏng vấn 1:1 cùng cố vấn chuyên môn để tối ưu khả năng nhận học bổng đầu vào.",
          },
        ],
        callout: {
          label: "Lời khuyên từ AsiaEdu",
          text: "Với các hồ sơ có GPA từ 8.0 trở lên nhưng chưa có chứng chỉ tiếng Nhật/Hàn, hãy ưu tiên lộ trình chương trình tiếng Anh tại các trường công lập/tư thục top đầu kết hợp học tiếng bản địa song song trong năm nhất để không lỡ kỳ nhập học tháng 9/2026.",
        },
      },
    ],
  },
  {
    slug: "hoc-bong-mext-nhat-ban-2026",
    categoryLabel: "✦ NHẬT BẢN · HỌC BỔNG",
    badgeShort: "Học bổng",
    filterCategory: "scholarship",
    date: "20.12.2026",
    shortDate: "20.12",
    title: "Học bổng du học Nhật Bản 2026: Điều kiện & hạn nộp MEXT",
    excerpt:
      "Lộ trình xét tuyển vòng Đại sứ quán và vòng tiến cử từ trường đại học tại Nhật Bản.",
    cover: "/images/post_cover_02_japan_mext_scholarship_2026_3x.webp",
    coverAlt: "Khuôn viên đại học tại Nhật Bản",
    searchKeywords: "nhật bản học bổng mext điều kiện hạn nộp 2026 đại sứ quán tiến cử",
    lead: "Học bổng Chính phủ Nhật Bản (MEXT — Monbukagakusho) là mục tiêu mơ ước của hàng nghìn sinh viên Việt Nam mỗi năm nhờ chế độ đài thọ toàn phần và giá trị bằng cấp được công nhận toàn cầu. Để không bỏ lỡ cơ hội trong năm 2026, bạn cần nắm rõ sự khác biệt giữa hai con đường ứng tuyển.",
    sections: [
      {
        id: "phan-1",
        heading: "1. So sánh vòng Đại sứ quán (Embassy Track) và vòng Trường Tiến cử (University Track)",
        tocLabel: "1. Vòng Đại sứ quán và vòng Trường Tiến cử",
        bullets: [
          {
            lead: "Vòng Đại sứ quán:",
            text: "Nộp hồ sơ trực tiếp tại Đại sứ quán Nhật Bản tại Hà Nội hoặc Tổng Lãnh sự quán tại TP.HCM. Ứng viên phải vượt qua kỳ thi viết (Toán, Tiếng Anh, Tiếng Nhật tùy khối ngành) vào tháng 6 và vòng phỏng vấn vào tháng 7.",
          },
          {
            lead: "Vòng Trường Tiến cử:",
            text: "Liên hệ trực tiếp Giáo sư hướng dẫn (bậc Sau đại học) hoặc nộp qua cổng tuyển sinh của các trường đối tác (bậc Đại học). Không phải thi viết tập trung của Đại sứ quán, xét duyệt dựa trên GPA, đề cương nghiên cứu và phỏng vấn trực tuyến với hội đồng khoa.",
          },
        ],
      },
      {
        id: "phan-2",
        heading: "2. Điều kiện cơ bản năm 2026",
        tocLabel: "2. Điều kiện cơ bản năm 2026",
        bullets: [
          {
            lead: "Quốc tịch & độ tuổi:",
            text: "Công dân Việt Nam; ứng viên Đại học sinh từ 02/04/2002 trở về sau; ứng viên Sau đại học dưới 35 tuổi.",
          },
          {
            lead: "Học lực:",
            text: "GPA tối thiểu từ 7.5–8.0/10 (trên thực tế, mức cạnh tranh an toàn thường từ 8.5/10 trở lên).",
          },
          {
            lead: "Ngoại ngữ:",
            text: "Có JLPT N2 trở lên (hệ tiếng Nhật) hoặc IELTS ≥ 6.5 / TOEFL iBT ≥ 80 (hệ tiếng Anh).",
          },
        ],
      },
      {
        id: "phan-3",
        heading: "3. Mốc thời gian quan trọng cần ghi nhớ",
        tocLabel: "3. Mốc thời gian quan trọng cần ghi nhớ",
        bullets: [
          {
            lead: "Tháng 4 – 5/2026:",
            text: "Mở cổng nhận hồ sơ vòng Đại sứ quán.",
          },
          {
            lead: "Tháng 6 – 7/2026:",
            text: "Thi viết & phỏng vấn vòng sơ loại tại Việt Nam.",
          },
          {
            lead: "Tháng 10/2026 – 02/2027:",
            text: "Thời điểm các trường Đại học mở vòng University Track cho kỳ nhập học tháng 9/2027.",
          },
        ],
      },
    ],
  },
  {
    slug: "kinh-nghiem-visa-han-quoc-d4-d2",
    categoryLabel: "✦ HÀN QUỐC · VISA",
    badgeShort: "Visa",
    filterCategory: "visa",
    date: "18.12.2026",
    shortDate: "18.12",
    title: "Kinh nghiệm xin visa du học Hàn Quốc D4-1 & D2",
    excerpt:
      "Phân biệt trường Top 1%, Top 2% và Top 3%, chuẩn bị sổ đóng băng K-Study đúng chuẩn.",
    cover: "/images/post_cover_03_korea_d4_1_d2_visa_guide_3x.webp",
    coverAlt: "Đại lộ tại Seoul Hàn Quốc",
    searchKeywords: "hàn quốc visa d4-1 d2 kvac sổ đóng băng k-study top 1% 2% 3% seoul",
    lead: "Từ năm 2025–2026, Cục Quản lý Xuất nhập cảnh Hàn Quốc và Trung tâm KVAC tiếp tục siết chặt việc phân loại trường đại học theo tỷ lệ sinh viên bỏ trốn. Việc chọn đúng nhóm trường quyết định trực tiếp đến hồ sơ tài chính và tỷ lệ đậu visa của bạn.",
    sections: [
      {
        id: "phan-1",
        heading: "1. Phân biệt Visa D4-1 và Visa D2",
        tocLabel: "1. Phân biệt Visa D4-1 và Visa D2",
        bullets: [
          {
            lead: "Visa D4-1 (Học tiếng Hàn):",
            text: "Dành cho học viên sang học khóa tiếng 6 tháng – 2 năm trước khi lên chuyên ngành. Không bắt buộc có TOPIK đầu vào.",
          },
          {
            lead: "Visa D2 (Chuyên ngành Đại học / Cao đẳng / Cao học):",
            text: "Dành cho sinh viên đã có TOPIK 3–4 (hệ tiếng Hàn) hoặc IELTS 5.5–6.0 (hệ tiếng Anh), vào thẳng năm nhất đại học hoặc thạc sĩ.",
          },
        ],
      },
      {
        id: "phan-2",
        heading: "2. Ảnh hưởng của bảng xếp hạng Trường Top 1%, Top 2%, Top 3%",
        tocLabel: "2. Bảng xếp hạng Trường Top 1%, 2%, 3%",
        bullets: [
          {
            lead: "Trường Top 1% (Ưu tiên):",
            text: "Được miễn giảm nhiều giấy tờ chứng minh tài chính tại KVAC, xét duyệt nhanh và gần như không phải phỏng vấn Đại sứ quán.",
          },
          {
            lead: "Trường Top 2% (Chứng nhận):",
            text: "Cần chứng minh thu nhập của người bảo lãnh rõ ràng (tối thiểu 1.500–2.000 USD/tháng) và sổ tiết kiệm đúng hạn 6 tháng.",
          },
          {
            lead: "Trường Top 3% (Hạn chế):",
            text: "Bắt buộc mở sổ đóng băng K-Study trị giá 10.000 USD tại ngân hàng Hàn Quốc có chi nhánh ở Việt Nam (Woori, Shinhan, Hana), chỉ được rút 50% sau 6 tháng và 50% còn lại sau 1 năm.",
          },
        ],
      },
      {
        id: "phan-3",
        heading: "3. Checklist hồ sơ KVAC không được sai sót",
        tocLabel: "3. Checklist hồ sơ KVAC",
        bullets: [
          {
            text: "Bằng cấp và học bạ đã được hợp pháp hóa lãnh sự (tem tím của Bộ Ngoại giao và xác nhận của Đại sứ quán/Lãnh sự quán Hàn Quốc).",
          },
          {
            text: "Giấy khám lao phổi tại bệnh viện được chỉ định (Bệnh viện Phổi Trung ương, Chợ Rẫy hoặc Phước An).",
          },
          {
            text: "Kế hoạch học tập (Study Plan) viết logic, giải trình rõ mục đích quay về hoặc lộ trình nghề nghiệp sau tốt nghiệp.",
          },
        ],
      },
    ],
  },
  {
    slug: "chi-phi-cuoc-song-du-hoc-dai-loan",
    categoryLabel: "✦ ĐÀI LOAN · ĐỜI SỐNG",
    badgeShort: "Đời sống",
    filterCategory: "life",
    date: "15.12.2026",
    shortDate: "15.12",
    title: "Chi phí & cuộc sống du học tại Đài Loan thực tế",
    excerpt:
      "Bảng dự toán chi phí ký túc xá, ăn uống, bảo hiểm y tế và cơ hội làm thêm 20 giờ/tuần.",
    cover: "/images/post_cover_04_taiwan_living_cost_campus_life_3x.webp",
    coverAlt: "Sinh viên học tập tại Đài Loan",
    searchKeywords: "đài loan chi phí đời sống ký túc xá đài bắc đài trung cao hùng nhi làm thêm",
    lead: "Đài Loan đang trở thành điểm đến có tỷ suất đầu tư hợp lý nhất châu Á nhờ chất lượng đào tạo top đầu về Bán dẫn, CNTT, Kinh tế và mức sinh hoạt phí chỉ bằng 50–60% so với Nhật Bản hay Hàn Quốc.",
    sections: [
      {
        id: "phan-1",
        heading: "1. Bảng dự toán chi phí sinh hoạt hàng tháng (tham khảo 2026)",
        tocLabel: "1. Bảng dự toán chi phí sinh hoạt hàng tháng",
        table: {
          headers: ["Hạng mục chi tiêu", "Đài Bắc (Taipei)", "Đài Trung / Cao Hùng", "Ghi chú"],
          rows: [
            ["Ký túc xá trong trường", "2.500 – 4.500 NTD", "2.000 – 3.500 NTD", "Đóng theo học kỳ (5 tháng)"],
            ["Thuê trọ ngoài", "7.000 – 11.000 NTD", "4.500 – 7.500 NTD", "Phòng đơn gần ga MRT/xe buýt"],
            ["Ăn uống hàng ngày", "7.000 – 9.000 NTD", "5.500 – 7.500 NTD", "Ăn căng-tin trường chỉ 60–90 NTD/bữa"],
            ["Di chuyển & Sim 4G", "1.200 – 1.800 NTD", "1.000 – 1.500 NTD", "Thẻ TPASS đi MRT/Bus không giới hạn"],
            [
              "Tổng cộng / tháng",
              "~12.000 – 16.000 NTD (~9,5–12,5 triệu VNĐ)",
              "~9.000 – 12.500 NTD (~7–9,8 triệu VNĐ)",
              "Chưa trừ thu nhập làm thêm",
            ],
          ],
        },
      },
      {
        id: "phan-2",
        heading: "2. Bảo hiểm y tế quốc dân (NHI) & quyền lợi sinh viên",
        tocLabel: "2. Bảo hiểm y tế quốc dân (NHI)",
        paragraphs: [
          "Sau 6 tháng cư trú liên tục với thẻ ARC, sinh viên quốc tế được tham gia Bảo hiểm Y tế Quốc dân Đài Loan (NHI) với mức phí khoảng 826 NTD/tháng, giúp chi phí khám chữa bệnh giảm tới 70–80%.",
        ],
      },
      {
        id: "phan-3",
        heading: "3. Cơ hội làm thêm hợp pháp 20 giờ/tuần",
        tocLabel: "3. Cơ hội làm thêm hợp pháp 20 giờ/tuần",
        paragraphs: [
          "Sinh viên có giấy phép lao động (Work Permit) do Bộ Lao động Đài Loan cấp được phép làm thêm tối đa 20 giờ/tuần trong học kỳ và toàn thời gian trong kỳ nghỉ Đông/Hè. Với mức lương tối thiểu 2026 từ 190 NTD/giờ, bạn có thể tự trang trải từ 70% đến 100% chi phí ăn ở hàng tháng.",
        ],
      },
    ],
  },
  {
    slug: "huong-dan-study-plan-hoc-bong-csc",
    categoryLabel: "✦ TRUNG QUỐC · HỌC BỔNG",
    badgeShort: "Học bổng",
    filterCategory: "scholarship",
    date: "12.12.2026",
    shortDate: "12.12",
    title: "Hướng dẫn viết Study Plan chinh phục học bổng CSC",
    excerpt:
      "Cấu trúc bài luận 800 chữ thuyết phục hội đồng xét tuyển Đại học Thanh Hoa và Phúc Đán.",
    cover: "/images/post_cover_05_china_csc_study_plan_guide_3x.webp",
    coverAlt: "Khuôn viên đại học tại Thượng Hải Trung Quốc",
    searchKeywords: "trung quốc study plan học bổng csc thanh hoa phúc đán bắc đại bài luận",
    lead: "Trong bộ hồ sơ học bổng Chính phủ Trung Quốc (CSC — Type A & Type B), Study Plan / Research Proposal (tối thiểu 800 chữ cho bậc Đại học/Thạc sĩ và 1.500 chữ cho bậc Tiến sĩ) là tài liệu duy nhất phản ánh trực tiếp tư duy học thuật và động lực cá nhân của ứng viên.",
    sections: [
      {
        id: "phan-1",
        heading: "1. Cấu trúc 4 phần chuẩn mực được hội đồng đánh giá cao",
        tocLabel: "1. Cấu trúc 4 phần chuẩn mực",
        ordered: [
          {
            lead: "Nền tảng học thuật & lý do chọn ngành (20%):",
            text: "Nêu bật thành tích nổi bật, dự án hoặc môn học nền tảng liên quan trực tiếp đến chuyên ngành ứng tuyển. Tránh kể lể lan man từ thời tiểu học.",
          },
          {
            lead: "Vì sao là Trung Quốc và ngôi trường này? (25%):",
            text: "Chỉ rõ phòng thí nghiệm, giáo sư hướng dẫn, hoặc môn học đặc thù tại Thanh Hoa, Bắc Đại, Phúc Đán hay Giao thông Thượng Hải mà bạn muốn theo học.",
          },
          {
            lead: "Kế hoạch học tập theo từng năm (35%):",
            text: "Chia rõ mục tiêu Năm 1 (hoàn thành tín chỉ nền tảng, đạt HSK 5–6), Năm 2 (tham gia nghiên cứu / thực tập doanh nghiệp), Năm 3–4 (luận văn tốt nghiệp).",
          },
          {
            lead: "Định hướng nghề nghiệp & đóng góp sau tốt nghiệp (20%):",
            text: "Nêu rõ bạn sẽ ứng dụng kiến thức vào thị trường Việt Nam hoặc cầu nối hợp tác Việt – Trung như thế nào.",
          },
        ],
      },
      {
        id: "phan-2",
        heading: "2. 3 lỗi phổ biến khiến bài luận bị loại sớm",
        tocLabel: "2. 3 lỗi phổ biến khiến bài luận bị loại sớm",
        bullets: [
          { text: "Dùng mẫu chung chung trên mạng và chỉ thay tên trường." },
          { text: "Đề tài nghiên cứu quá rộng, không có phương pháp tiếp cận cụ thể." },
          { text: "Lỗi dịch thuật giữa bản tiếng Anh và bản tiếng Trung khiến thông tin không đồng nhất." },
        ],
      },
    ],
  },
  {
    slug: "so-sanh-dai-hoc-cong-lap-tu-thuc-tokyo-seoul",
    categoryLabel: "✦ CHỌN TRƯỜNG · SO SÁNH",
    badgeShort: "Chọn trường",
    filterCategory: "university",
    date: "08.12.2026",
    shortDate: "08.12",
    title: "So sánh đại học công lập và tư thục tại Tokyo & Seoul",
    excerpt:
      "Phân tích học phí, chương trình giảng dạy bằng tiếng Anh và mạng lưới doanh nghiệp đối tác.",
    cover: "/images/post_cover_06_public_vs_private_in_tokyo_seoul_3x.webp",
    coverAlt: "Thư viện đại học tại Châu Á",
    searchKeywords: "chọn trường nhật bản hàn quốc công lập tư thục tokyo seoul học phí waseda yonsei",
    lead: "Khi chọn trường tại hai siêu đô thị học thuật là Tokyo và Seoul, nhiều gia đình thường băn khoăn giữa danh tiếng học phí thấp của trường Công lập / Quốc lập và sự năng động, học bổng đa dạng của trường Tư thục top đầu.",
    sections: [
      {
        id: "phan-1",
        heading: "Bảng so sánh chi tiết 5 tiêu chí cốt lõi",
        tocLabel: "Bảng so sánh chi tiết 5 tiêu chí",
        table: {
          headers: [
            "Tiêu chí",
            "Đại học Công lập / Quốc lập (VD: ĐH Tokyo, Kyoto, Seoul National Univ.)",
            "Đại học Tư thục Top đầu (VD: Waseda, Keio, Yonsei, Korea Univ.)",
          ],
          rows: [
            [
              "Học phí trung bình",
              "Thấp (~535.800 JPY/năm tại Nhật; ~4–5 triệu KRW/năm tại Hàn)",
              "Cao hơn (~1,1–1,5 triệu JPY/năm tại Nhật; ~8–10 triệu KRW/năm tại Hàn)",
            ],
            [
              "Học bổng đầu vào",
              "Ít gói học bổng trường cho năm nhất; chủ yếu dựa vào MEXT/GKS",
              "Rất phong phú (miễn 30%–100% học phí ngay khi có thư mời nhập học)",
            ],
            [
              "Chương trình tiếng Anh",
              "Tập trung ở các ngành Khoa học – Kỹ thuật & Kinh tế học thuật",
              "Rất đa dạng từ Quản trị, Truyền thông, Quan hệ quốc tế đến AI",
            ],
            [
              "Mạng lưới doanh nghiệp",
              "Mạnh về nghiên cứu R&D, viện hàn lâm, tập đoàn kỹ thuật truyền thống",
              "Mạng lưới cựu sinh viên (OB/OG) cực mạnh trong tài chính, truyền thông, khởi nghiệp",
            ],
            [
              "Tỷ lệ cạnh tranh",
              "Rất cao về điểm thi chuẩn hóa & học thuật",
              "Đánh giá toàn diện (Holistic Review): GPA + Hoạt động + Phỏng vấn",
            ],
          ],
        },
        callout: {
          label: "Gợi ý chọn trường",
          text: "Nếu bạn định hướng nghiên cứu chuyên sâu hoặc tối ưu chi phí dài hạn, hãy nhắm tới hệ Quốc lập. Nếu bạn ưu tiên môi trường quốc tế hóa cao, học bằng tiếng Anh và cơ hội thực tập doanh nghiệp sớm, khối Tư thục Top đầu kèm học bổng miễn giảm học phí là lựa chọn rất đáng cân nhắc.",
        },
      },
    ],
  },
  {
    slug: "quy-dinh-lam-them-28h-nhat-ban",
    categoryLabel: "✦ NHẬT BẢN · ĐỜI SỐNG",
    badgeShort: "Đời sống",
    filterCategory: "life",
    date: "03.12.2026",
    shortDate: "03.12",
    title: "Quy định làm thêm 28 giờ/tuần tại Nhật Bản & lưu ý quan trọng",
    excerpt:
      "Cách xin giấy phép làm thêm tại sân bay và giữ vững tỷ lệ chuyên cần khi gia hạn visa.",
    cover: "/images/post_cover_07_japan_28h_week_part_time_rules_3x.webp",
    coverAlt: "Sinh viên Nhật Bản trao đổi bài học",
    searchKeywords: "nhật bản làm thêm 28 giờ đời sống sinh viên tokyo zairyu nyukan chuyên cần",
    lead: "Nhật Bản cho phép du học sinh làm thêm hợp pháp để trang trải sinh hoạt phí và trau dồi tiếng Nhật thực tế, nhưng đây cũng là quy định được Cục Quản lý Xuất nhập cảnh (Nyukan) kiểm soát nghiêm ngặt nhất khi xét gia hạn visa.",
    sections: [
      {
        id: "phan-1",
        heading: "1. Xin giấy phép làm thêm ngay tại sân bay nhập cảnh",
        tocLabel: "1. Xin giấy phép tại sân bay nhập cảnh",
        paragraphs: [
          "Khi hạ cánh xuống sân bay Narita, Haneda hoặc Kansai để làm thẻ ngoại kiều (Zairyu Card), hãy nộp kèm tờ đơn Xin phép hoạt động ngoài tư cách lưu trú (Shikakugai Katsudo Kyoka). Nếu làm ngay tại sân bay, bạn sẽ được đóng dấu cho phép làm thêm ngay mặt sau thẻ ngoại kiều mà không mất 2–4 tuần chờ đợi sau khi nhập học.",
        ],
      },
      {
        id: "phan-2",
        heading: '2. Nguyên tắc "28 giờ/tuần" không có ngoại lệ trong kỳ học',
        tocLabel: '2. Nguyên tắc "28 giờ/tuần"',
        bullets: [
          {
            text: "Trong thời gian học chính thức: Tổng thời gian làm thêm của tất cả các công việc cộng lại không được vượt quá 28 giờ/tuần (tính theo bất kỳ khung 7 ngày liên tiếp nào).",
          },
          {
            text: "Trong kỳ nghỉ dài chính thức của trường (nghỉ Xuân, nghỉ Hè, nghỉ Đông): Được phép làm tối đa 8 giờ/ngày (40 giờ/tuần), nhưng phải có giấy xác nhận kỳ nghỉ của nhà trường nếu nơi làm việc yêu cầu.",
          },
        ],
      },
      {
        id: "phan-3",
        heading: "3. Giữ tỷ lệ chuyên cần ≥ 90% để gia hạn visa an toàn",
        tocLabel: "3. Giữ tỷ lệ chuyên cần ≥ 90%",
        paragraphs: [
          "Cục Xuất nhập cảnh Nhật Bản đánh giá rất khắt khe tỷ lệ đi học tại trường tiếng và trường chuyên môn:",
        ],
        bullets: [
          {
            lead: "Từ 90% trở lên:",
            text: "Gia hạn visa thuận lợi, có thể được cấp thời hạn 1 năm – 2 năm 3 tháng.",
          },
          {
            lead: "Dưới 80%:",
            text: "Bị yêu cầu viết bản giải trình lý do nghỉ học, nguy cơ bị từ chối gia hạn visa rất cao.",
          },
          {
            lead: "Tuyệt đối không",
            text: "làm các công việc thuộc ngành giải trí nhạy cảm (Fuzoku) dù chỉ làm thu ngân hay dọn dẹp, vì đây là hành vi vi phạm luật lưu trú nghiêm trọng.",
          },
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(currentSlug: string, count = 3): Article[] {
  return ARTICLES.filter((a) => a.slug !== currentSlug).slice(0, count);
}
