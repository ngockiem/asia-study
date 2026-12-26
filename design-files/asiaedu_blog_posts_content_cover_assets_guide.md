# AsiaEdu — Blog Posts Content & Cover Assets Guide

Tài liệu cung cấp **nội dung bài viết đầy đủ, chuẩn xác** và **ảnh bìa Retina `@3x` tương ứng** cho toàn bộ **7 bài viết** trên trang **Thông tin** (`ArticleList.html` / `ArticleListMobile.html`) và trang **Chi tiết bài viết** (`ArticleDetail.html` / `ArticleDetailMobile.html`), giúp đội ngũ kỹ thuật hoặc các AI khác gắn đúng ảnh và nội dung thật để vận hành bản demo web hoàn chỉnh.

> **Lưu ý quy chuẩn hiển thị (Constraint)**:
> Theo yêu cầu thiết kế của dự án, **KHÔNG hiển thị** số phút đọc (`reading time`) và **KHÔNG hiển thị** tên tác giả (`author`) trên cả thẻ bài viết (`ArticleList`) lẫn đầu trang chi tiết (`ArticleDetail`). Chỉ hiển thị **Chuyên mục (`category`)** và **Ngày đăng (`date`)**.

---

## 1. Hướng dẫn gắn dữ liệu & ảnh Cover cho AI / Developer

### 1.1. Vị trí gắn trên `ArticleList.html` & `ArticleListMobile.html`
- **Bài Tiêu điểm (Post 01 — Featured Card)**:
  - Thẻ `<article>` lớn đầu tiên trong `<section id="featured-post">` (hoặc khối `Tiêu điểm 2026`).
  - `<img>`: thay `src` bằng `../../images/retina/post-cover-01-scholarships-2026-3x.jpg`.
  - Link `<a href="../article-detail/ArticleDetail.html?slug=hoc-bong-du-hoc-nhat-han-ky-thu-2026">`.
- **Lưới 6 bài viết (Post 02 → Post 07)**:
  - 6 thẻ `<article>` trong lưới `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
  - Gắn đúng `src` ảnh cover `@3x` từ bảng tổng hợp bên dưới.
  - Gắn link `?slug=<slug>` để `ArticleDetail.html` đọc query parameter và render đúng nội dung bài viết tương ứng.

### 1.2. Vị trí gắn trên `ArticleDetail.html` & `ArticleDetailMobile.html`
- **Header bài viết**:
  - Category badge: `<span data-article-category>`
  - Date: `<span data-article-date>`
  - H1 Title: `<h1 data-article-title>`
  - Lead / Excerpt: `<p data-article-excerpt>`
- **Ảnh bìa (Hero / Cover Image)**:
  - `<img data-article-cover src="../../images/retina/<cover_retina_file>" alt="<cover_alt>" class="w-full h-full object-cover object-center">`
- **Nội dung chính (`<article data-article-body>`)**:
  - Render các thẻ `<h2>`, `<p>`, `<ul>`, `<table>`, và khối `<aside>` (callout lưu ý) theo đúng cấu trúc từng bài bên dưới.
- **Khối "Bài viết liên quan" (Related Posts)**:
  - Hiển thị 3 bài viết khác chuyên mục hoặc cùng quốc gia, sử dụng đúng ảnh cover `@3x` tương ứng.

---

## 2. Bảng tổng hợp 7 bài viết & Ảnh Cover Retina (@3x)

| # | Slug (`?slug=...`) | Chuyên mục | Ngày | Tiêu đề | Cover Retina (`images/retina/...`) | Kích thước `@3x` |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | `hoc-bong-du-hoc-nhat-han-ky-thu-2026` | `✦ NHẬT BẢN & HÀN QUỐC · HỌC BỔNG` | `24.12.2026` | Toàn cảnh học bổng du học Nhật Bản & Hàn Quốc kỳ Thu 2026: Điều kiện & lộ trình chuẩn bị | `post-cover-01-scholarships-2026-3x.jpg` | `1920x1920` |
| **02** | `hoc-bong-mext-nhat-ban-2026` | `✦ NHẬT BẢN · HỌC BỔNG` | `20.12.2026` | Học bổng du học Nhật Bản 2026: Điều kiện & hạn nộp MEXT | `post-cover-02-mext-japan-2026-3x.jpg` | `1920x1920` |
| **03** | `kinh-nghiem-visa-han-quoc-d4-d2` | `✦ HÀN QUỐC · VISA` | `18.12.2026` | Kinh nghiệm xin visa du học Hàn Quốc D4-1 & D2 | `post-cover-03-korea-visa-d4-d2-3x.jpg` | `1920x1920` |
| **04** | `chi-phi-cuoc-song-du-hoc-dai-loan` | `✦ ĐÀI LOAN · ĐỜI SỐNG` | `15.12.2026` | Chi phí & cuộc sống du học tại Đài Loan thực tế | `post-cover-04-taiwan-cost-life-3x.jpg` | `1920x1920` |
| **05** | `huong-dan-study-plan-hoc-bong-csc` | `✦ TRUNG QUỐC · HỌC BỔNG` | `12.12.2026` | Hướng dẫn viết Study Plan chinh phục học bổng CSC | `post-cover-05-china-csc-study-plan-3x.jpg` | `1920x1434` |
| **06** | `so-sanh-dai-hoc-cong-lap-tu-thuc-tokyo-seoul` | `✦ CHỌN TRƯỜNG · SO SÁNH` | `08.12.2026` | So sánh đại học công lập và tư thục tại Tokyo & Seoul | `post-cover-06-public-vs-private-asia-3x.jpg` | `1920x2560` |
| **07** | `quy-dinh-lam-them-28h-nhat-ban` | `✦ NHẬT BẢN · ĐỜI SỐNG` | `03.12.2026` | Quy định làm thêm 28 giờ/tuần tại Nhật Bản & lưu ý quan trọng | `post-cover-07-japan-parttime-28h-3x.jpg` | `1920x1434` |

---

## 3. Nội dung chi tiết từng bài viết (Full Content)

---

### Post 01 (Featured): Toàn cảnh học bổng du học Nhật Bản & Hàn Quốc kỳ Thu 2026: Điều kiện & lộ trình chuẩn bị

- **Slug**: `hoc-bong-du-hoc-nhat-han-ky-thu-2026`
- **Category**: `✦ NHẬT BẢN & HÀN QUỐC · HỌC BỔNG`
- **Date**: `24.12.2026`
- **Cover Retina**: `../../images/retina/post-cover-01-scholarships-2026-3x.jpg`
- **Alt**: `Chùa cổ Nhật Bản mùa thu trong khuôn viên đại học`
- **Excerpt**: `Tổng hợp các gói học bổng toàn phần và bán phần từ Chính phủ MEXT, GKS đến học bổng trường đại học top đầu tại Tokyo và Seoul cho kỳ nhập học tháng 9/2026.`

#### Nội dung bài viết:
Kỳ nhập học mùa Thu (tháng 9–10/2026) là thời điểm vàng dành cho học sinh, sinh viên Việt Nam muốn săn học bổng bậc Đại học và Sau đại học tại Nhật Bản và Hàn Quốc. Khác với kỳ Xuân vốn cạnh tranh khốc liệt ở khối ngành kỹ thuật bản địa, kỳ Thu mở rộng rất nhiều chỉ tiêu cho các chương trình giảng dạy bằng tiếng Anh (EMI / G30 / Global Track) kèm mức hỗ trợ từ 50% đến 100% học phí.

#### 1. Bức tranh học bổng Chính phủ: MEXT & GKS 2026
Hai học bổng danh giá nhất khu vực Đông Á vẫn duy trì quyền lợi toàn phần gồm vé máy bay khứ hồi, miễn 100% học phí và sinh hoạt phí hàng tháng:
- **MEXT (Nhật Bản)**: Trợ cấp 117.000 JPY/tháng (bậc Đại học) và 143.000–145.000 JPY/tháng (Thạc sĩ/Tiến sĩ). Có hai đường nộp chính: vòng Đại sứ quán (mở tháng 4–5) và vòng Tiến cử từ trường Đại học (University Recommendation, thường chốt hồ sơ từ tháng 11 đến tháng 2 cho kỳ Thu).
- **GKS (Global Korea Scholarship — Hàn Quốc)**: Trợ cấp 1.000.000 KRW/tháng (Đại học) và 1.210.000 KRW/tháng (Sau đại học), kèm 1 năm học tiếng Hàn miễn phí trước khi vào chuyên ngành.

#### 2. Học bổng từ các trường Đại học Top đầu (University Track)
Nếu không kịp hoặc không muốn chờ kết quả học bổng Chính phủ, ứng viên hoàn toàn có thể nhắm tới học bổng trực tiếp từ trường:

| Quốc gia | Trường tiêu biểu | Tên học bổng | Giá trị hỗ trợ | Yêu cầu tối thiểu |
| :--- | :--- | :--- | :--- | :--- |
| Nhật Bản | Waseda University | Waseda Partial Tuition Waiver | 50% – 100% học phí năm 1–4 | GPA ≥ 8.0, IELTS ≥ 6.5 hoặc JLPT N2 |
| Nhật Bản | Ritsumeikan APU | APU Tuition Reduction | 30%, 50%, 80%, 100% học phí | GPA ≥ 7.8, phỏng vấn năng lực & bài luận |
| Hàn Quốc | Yonsei University (UIC) | Underwood Admissions Scholarship | 50% – 100% học phí 4 năm | GPA ≥ 8.5, IELTS ≥ 7.0 / SAT ≥ 1350 |
| Hàn Quốc | KAIST | KAIST International Scholarship | 100% học phí + 350.000 KRW/tháng | GPA ≥ 8.5, thành tích Toán/Lý/Tin nổi bật |

#### 3. Lộ trình chuẩn bị 6 tháng trước hạn nộp
1. **Tháng 1–2**: Chốt danh sách 3–5 trường mục tiêu, kiểm tra chứng chỉ ngoại ngữ (IELTS 6.5+ hoặc TOPIK 4 / JLPT N2).
2. **Tháng 3–4**: Hoàn thiện Personal Statement / Study Plan và xin 2 thư giới thiệu (Recommendation Letter) từ giảng viên hoặc giáo viên chủ nhiệm.
3. **Tháng 5–6**: Nộp hồ sơ online, luyện phỏng vấn 1:1 cùng cố vấn chuyên môn để tối ưu khả năng nhận học bổng đầu vào.

> **Lời khuyên từ AsiaEdu**: Với các hồ sơ có GPA từ 8.0 trở lên nhưng chưa có chứng chỉ tiếng Nhật/Hàn, hãy ưu tiên lộ trình **chương trình tiếng Anh tại các trường công lập/tư thục top đầu** kết hợp học tiếng bản địa song song trong năm nhất để không lỡ kỳ nhập học tháng 9/2026.

---

### Post 02: Học bổng du học Nhật Bản 2026: Điều kiện & hạn nộp MEXT

- **Slug**: `hoc-bong-mext-nhat-ban-2026`
- **Category**: `✦ NHẬT BẢN · HỌC BỔNG`
- **Date**: `20.12.2026`
- **Cover Retina**: `../../images/retina/post-cover-02-mext-japan-2026-3x.jpg`
- **Alt**: `Khuôn viên đại học tại Nhật Bản`
- **Excerpt**: `Lộ trình xét tuyển vòng Đại sứ quán và vòng tiến cử từ trường đại học tại Nhật Bản.`

#### Nội dung bài viết:
Học bổng Chính phủ Nhật Bản (MEXT — Monbukagakusho) là mục tiêu mơ ước của hàng nghìn sinh viên Việt Nam mỗi năm nhờ chế độ đài thọ toàn phần và giá trị bằng cấp được công nhận toàn cầu. Để không bỏ lỡ cơ hội trong năm 2026, bạn cần nắm rõ sự khác biệt giữa hai con đường ứng tuyển.

#### 1. So sánh vòng Đại sứ quán (Embassy Track) và vòng Trường Tiến cử (University Track)
- **Vòng Đại sứ quán**: Nộp hồ sơ trực tiếp tại Đại sứ quán Nhật Bản tại Hà Nội hoặc Tổng Lãnh sự quán tại TP.HCM. Ứng viên phải vượt qua kỳ thi viết (Toán, Tiếng Anh, Tiếng Nhật tùy khối ngành) vào tháng 6 và vòng phỏng vấn vào tháng 7.
- **Vòng Trường Tiến cử**: Liên hệ trực tiếp Giáo sư hướng dẫn (bậc Sau đại học) hoặc nộp qua cổng tuyển sinh của các trường đối tác (bậc Đại học). Không phải thi viết tập trung của Đại sứ quán, xét duyệt dựa trên GPA, đề cương nghiên cứu và phỏng vấn trực tuyến với hội đồng khoa.

#### 2. Điều kiện cơ bản năm 2026
- **Quốc tịch & độ tuổi**: Công dân Việt Nam; ứng viên Đại học sinh từ 02/04/2002 trở về sau; ứng viên Sau đại học dưới 35 tuổi.
- **Học lực**: GPA tối thiểu từ 7.5–8.0/10 (trên thực tế, mức cạnh tranh an toàn thường từ 8.5/10 trở lên).
- **Ngoại ngữ**: Có JLPT N2 trở lên (hệ tiếng Nhật) hoặc IELTS ≥ 6.5 / TOEFL iBT ≥ 80 (hệ tiếng Anh).

#### 3. Mốc thời gian quan trọng cần ghi nhớ
- **Tháng 4 – 5/2026**: Mở cổng nhận hồ sơ vòng Đại sứ quán.
- **Tháng 6 – 7/2026**: Thi viết & phỏng vấn vòng sơ loại tại Việt Nam.
- **Tháng 10/2026 – 02/2027**: Thời điểm các trường Đại học mở vòng University Track cho kỳ nhập học tháng 9/2027.

---

### Post 03: Kinh nghiệm xin visa du học Hàn Quốc D4-1 & D2

- **Slug**: `kinh-nghiem-visa-han-quoc-d4-d2`
- **Category**: `✦ HÀN QUỐC · VISA`
- **Date**: `18.12.2026`
- **Cover Retina**: `../../images/retina/post-cover-03-korea-visa-d4-d2-3x.jpg`
- **Alt**: `Đại lộ tại Seoul Hàn Quốc`
- **Excerpt**: `Phân biệt trường Top 1%, Top 2% và Top 3%, chuẩn bị sổ đóng băng K-Study đúng chuẩn.`

#### Nội dung bài viết:
Từ năm 2025–2026, Cục Quản lý Xuất nhập cảnh Hàn Quốc và Trung tâm KVAC tiếp tục siết chặt việc phân loại trường đại học theo tỷ lệ sinh viên bỏ trốn. Việc chọn đúng nhóm trường quyết định trực tiếp đến hồ sơ tài chính và tỷ lệ đậu visa của bạn.

#### 1. Phân biệt Visa D4-1 và Visa D2
- **Visa D4-1 (Học tiếng Hàn)**: Dành cho học viên sang học khóa tiếng 6 tháng – 2 năm trước khi lên chuyên ngành. Không bắt buộc có TOPIK đầu vào.
- **Visa D2 (Chuyên ngành Đại học / Cao đẳng / Cao học)**: Dành cho sinh viên đã có TOPIK 3–4 (hệ tiếng Hàn) hoặc IELTS 5.5–6.0 (hệ tiếng Anh), vào thẳng năm nhất đại học hoặc thạc sĩ.

#### 2. Ảnh hưởng của bảng xếp hạng Trường Top 1%, Top 2%, Top 3%
- **Trường Top 1% (Ưu tiên)**: Được miễn giảm nhiều giấy tờ chứng minh tài chính tại KVAC, xét duyệt nhanh và gần như không phải phỏng vấn Đại sứ quán.
- **Trường Top 2% (Chứng nhận)**: Cần chứng minh thu nhập của người bảo lãnh rõ ràng (tối thiểu 1.500–2.000 USD/tháng) và sổ tiết kiệm đúng hạn 6 tháng.
- **Trường Top 3% (Hạn chế)**: Bắt buộc mở **sổ đóng băng K-Study** trị giá **10.000 USD** tại ngân hàng Hàn Quốc có chi nhánh ở Việt Nam (Woori, Shinhan, Hana), chỉ được rút 50% sau 6 tháng và 50% còn lại sau 1 năm.

#### 3. Checklist hồ sơ KVAC không được sai sót
- Bằng cấp và học bạ đã được **hợp pháp hóa lãnh sự** (tem tím của Bộ Ngoại giao và xác nhận của Đại sứ quán/Lãnh sự quán Hàn Quốc).
- Giấy khám lao phổi tại bệnh viện được chỉ định (Bệnh viện Phổi Trung ương, Chợ Rẫy hoặc Phước An).
- Kế hoạch học tập (Study Plan) viết logic, giải trình rõ mục đích quay về hoặc lộ trình nghề nghiệp sau tốt nghiệp.

---

### Post 04: Chi phí & cuộc sống du học tại Đài Loan thực tế

- **Slug**: `chi-phi-cuoc-song-du-hoc-dai-loan`
- **Category**: `✦ ĐÀI LOAN · ĐỜI SỐNG`
- **Date**: `15.12.2026`
- **Cover Retina**: `../../images/retina/post-cover-04-taiwan-cost-life-3x.jpg`
- **Alt**: `Sinh viên học tập tại Đài Loan`
- **Excerpt**: `Bảng dự toán chi phí ký túc xá, ăn uống, bảo hiểm y tế và cơ hội làm thêm 20 giờ/tuần.`

#### Nội dung bài viết:
Đài Loan đang trở thành điểm đến có tỷ suất đầu tư hợp lý nhất châu Á nhờ chất lượng đào tạo top đầu về Bán dẫn, CNTT, Kinh tế và mức sinh hoạt phí chỉ bằng 50–60% so với Nhật Bản hay Hàn Quốc.

#### 1. Bảng dự toán chi phí sinh hoạt hàng tháng (tham khảo 2026)

| Hạng mục chi tiêu | Đài Bắc (Taipei) | Đài Trung / Cao Hùng | Ghi chú |
| :--- | :--- | :--- | :--- |
| Ký túc xá trong trường | 2.500 – 4.500 NTD | 2.000 – 3.500 NTD | Đóng theo học kỳ (5 tháng) |
| Thuê trọ ngoài | 7.000 – 11.000 NTD | 4.500 – 7.500 NTD | Phòng đơn gần ga MRT/xe buýt |
| Ăn uống hàng ngày | 7.000 – 9.000 NTD | 5.500 – 7.500 NTD | Ăn căng-tin trường chỉ 60–90 NTD/bữa |
| Di chuyển & Sim 4G | 1.200 – 1.800 NTD | 1.000 – 1.500 NTD | Thẻ TPASS đi MRT/Bus không giới hạn |
| **Tổng cộng / tháng** | **~12.000 – 16.000 NTD** (~9,5–12,5 triệu VNĐ) | **~9.000 – 12.500 NTD** (~7–9,8 triệu VNĐ) | Chưa trừ thu nhập làm thêm |

#### 2. Bảo hiểm y tế quốc dân (NHI) & quyền lợi sinh viên
Sau 6 tháng cư trú liên tục với thẻ ARC, sinh viên quốc tế được tham gia Bảo hiểm Y tế Quốc dân Đài Loan (NHI) với mức phí khoảng **826 NTD/tháng**, giúp chi phí khám chữa bệnh giảm tới 70–80%.

#### 3. Cơ hội làm thêm hợp pháp 20 giờ/tuần
Sinh viên có giấy phép lao động (Work Permit) do Bộ Lao động Đài Loan cấp được phép làm thêm **tối đa 20 giờ/tuần** trong học kỳ và **toàn thời gian** trong kỳ nghỉ Đông/Hè. Với mức lương tối thiểu 2026 từ **190 NTD/giờ**, bạn có thể tự trang trải từ 70% đến 100% chi phí ăn ở hàng tháng.

---

### Post 05: Hướng dẫn viết Study Plan chinh phục học bổng CSC

- **Slug**: `huong-dan-study-plan-hoc-bong-csc`
- **Category**: `✦ TRUNG QUỐC · HỌC BỔNG`
- **Date**: `12.12.2026`
- **Cover Retina**: `../../images/retina/post-cover-05-china-csc-study-plan-3x.jpg`
- **Alt**: `Khuôn viên đại học tại Thượng Hải Trung Quốc`
- **Excerpt**: `Cấu trúc bài luận 800 chữ thuyết phục hội đồng xét tuyển Đại học Thanh Hoa và Phúc Đán.`

#### Nội dung bài viết:
Trong bộ hồ sơ học bổng Chính phủ Trung Quốc (CSC — Type A & Type B), **Study Plan / Research Proposal** (tối thiểu 800 chữ cho bậc Đại học/Thạc sĩ và 1.500 chữ cho bậc Tiến sĩ) là tài liệu duy nhất phản ánh trực tiếp tư duy học thuật và động lực cá nhân của ứng viên.

#### 1. Cấu trúc 4 phần chuẩn mực được hội đồng đánh giá cao
1. **Nền tảng học thuật & lý do chọn ngành (20%)**: Nêu bật thành tích nổi bật, dự án hoặc môn học nền tảng liên quan trực tiếp đến chuyên ngành ứng tuyển. Tránh kể lể lan man từ thời tiểu học.
2. **Vì sao là Trung Quốc và ngôi trường này? (25%)**: Chỉ rõ phòng thí nghiệm, giáo sư hướng dẫn, hoặc môn học đặc thù tại Thanh Hoa, Bắc Đại, Phúc Đán hay Giao thông Thượng Hải mà bạn muốn theo học.
3. **Kế hoạch học tập theo từng năm (35%)**: Chia rõ mục tiêu Năm 1 (hoàn thành tín chỉ nền tảng, đạt HSK 5–6), Năm 2 (tham gia nghiên cứu / thực tập doanh nghiệp), Năm 3–4 (luận văn tốt nghiệp).
4. **Định hướng nghề nghiệp & đóng góp sau tốt nghiệp (20%)**: Nêu rõ bạn sẽ ứng dụng kiến thức vào thị trường Việt Nam hoặc cầu nối hợp tác Việt – Trung như thế nào.

#### 2. 3 lỗi phổ biến khiến bài luận bị loại sớm
- Dùng mẫu chung chung trên mạng và chỉ thay tên trường.
- Đề tài nghiên cứu quá rộng, không có phương pháp tiếp cận cụ thể.
- Lỗi dịch thuật giữa bản tiếng Anh và bản tiếng Trung khiến thông tin không đồng nhất.

---

### Post 06: So sánh đại học công lập và tư thục tại Tokyo & Seoul

- **Slug**: `so-sanh-dai-hoc-cong-lap-tu-thuc-tokyo-seoul`
- **Category**: `✦ CHỌN TRƯỜNG · SO SÁNH`
- **Date**: `08.12.2026`
- **Cover Retina**: `../../images/retina/post-cover-06-public-vs-private-asia-3x.jpg`
- **Alt**: `Thư viện đại học tại Châu Á`
- **Excerpt**: `Phân tích học phí, chương trình giảng dạy bằng tiếng Anh và mạng lưới doanh nghiệp đối tác.`

#### Nội dung bài viết:
Khi chọn trường tại hai siêu đô thị học thuật là Tokyo và Seoul, nhiều gia đình thường băn khoăn giữa danh tiếng học phí thấp của trường **Công lập / Quốc lập** và sự năng động, học bổng đa dạng của trường **Tư thục top đầu**.

#### Bảng so sánh chi tiết 5 tiêu chí cốt lõi

| Tiêu chí | Đại học Công lập / Quốc lập (VD: ĐH Tokyo, Kyoto, Seoul National Univ.) | Đại học Tư thục Top đầu (VD: Waseda, Keio, Yonsei, Korea Univ.) |
| :--- | :--- | :--- |
| **Học phí trung bình** | Thấp (~535.800 JPY/năm tại Nhật; ~4–5 triệu KRW/năm tại Hàn) | Cao hơn (~1,1–1,5 triệu JPY/năm tại Nhật; ~8–10 triệu KRW/năm tại Hàn) |
| **Học bổng đầu vào** | Ít gói học bổng trường cho năm nhất; chủ yếu dựa vào MEXT/GKS | Rất phong phú (miễn 30%–100% học phí ngay khi có thư mời nhập học) |
| **Chương trình tiếng Anh** | Tập trung ở các ngành Khoa học – Kỹ thuật & Kinh tế học thuật | Rất đa dạng từ Quản trị, Truyền thông, Quan hệ quốc tế đến AI |
| **Mạng lưới doanh nghiệp** | Mạnh về nghiên cứu R&D, viện hàn lâm, tập đoàn kỹ thuật truyền thống | Mạng lưới cựu sinh viên (OB/OG) cực mạnh trong tài chính, truyền thông, khởi nghiệp |
| **Tỷ lệ cạnh tranh** | Rất cao về điểm thi chuẩn hóa & học thuật | Đánh giá toàn diện (Holistic Review): GPA + Hoạt động + Phỏng vấn |

> **Gợi ý chọn trường**: Nếu bạn định hướng nghiên cứu chuyên sâu hoặc tối ưu chi phí dài hạn, hãy nhắm tới hệ Quốc lập. Nếu bạn ưu tiên môi trường quốc tế hóa cao, học bằng tiếng Anh và cơ hội thực tập doanh nghiệp sớm, khối Tư thục Top đầu kèm học bổng miễn giảm học phí là lựa chọn rất đáng cân nhắc.

---

### Post 07: Quy định làm thêm 28 giờ/tuần tại Nhật Bản & lưu ý quan trọng

- **Slug**: `quy-dinh-lam-them-28h-nhat-ban`
- **Category**: `✦ NHẬT BẢN · ĐỜI SỐNG`
- **Date**: `03.12.2026`
- **Cover Retina**: `../../images/retina/post-cover-07-japan-parttime-28h-3x.jpg`
- **Alt**: `Sinh viên Nhật Bản trao đổi bài học`
- **Excerpt**: `Cách xin giấy phép làm thêm tại sân bay và giữ vững tỷ lệ chuyên cần khi gia hạn visa.`

#### Nội dung bài viết:
Nhật Bản cho phép du học sinh làm thêm hợp pháp để trang trải sinh hoạt phí và trau dồi tiếng Nhật thực tế, nhưng đây cũng là quy định được Cục Quản lý Xuất nhập cảnh (Nyukan) kiểm soát nghiêm ngặt nhất khi xét gia hạn visa.

#### 1. Xin giấy phép làm thêm ngay tại sân bay nhập cảnh
Khi hạ cánh xuống sân bay Narita, Haneda hoặc Kansai để làm thẻ ngoại kiều (Zairyu Card), hãy nộp kèm tờ đơn **Xin phép hoạt động ngoài tư cách lưu trú** (*Shikakugai Katsudo Kyoka*). Nếu làm ngay tại sân bay, bạn sẽ được đóng dấu cho phép làm thêm ngay mặt sau thẻ ngoại kiều mà không mất 2–4 tuần chờ đợi sau khi nhập học.

#### 2. Nguyên tắc "28 giờ/tuần" không có ngoại lệ trong kỳ học
- Trong thời gian học chính thức: Tổng thời gian làm thêm của **tất cả các công việc cộng lại** không được vượt quá **28 giờ/tuần** (tính theo bất kỳ khung 7 ngày liên tiếp nào).
- Trong kỳ nghỉ dài chính thức của trường (nghỉ Xuân, nghỉ Hè, nghỉ Đông): Được phép làm tối đa **8 giờ/ngày** (40 giờ/tuần), nhưng phải có giấy xác nhận kỳ nghỉ của nhà trường nếu nơi làm việc yêu cầu.

#### 3. Giữ tỷ lệ chuyên cần ≥ 90% để gia hạn visa an toàn
Cục Xuất nhập cảnh Nhật Bản đánh giá rất khắt khe tỷ lệ đi học tại trường tiếng và trường chuyên môn:
- **Từ 90% trở lên**: Gia hạn visa thuận lợi, có thể được cấp thời hạn 1 năm – 2 năm 3 tháng.
- **Dưới 80%**: Bị yêu cầu viết bản giải trình lý do nghỉ học, nguy cơ bị từ chối gia hạn visa rất cao.
- **Tuyệt đối không** làm các công việc thuộc ngành giải trí nhạy cảm (Fuzoku) dù chỉ làm thu ngân hay dọn dẹp, vì đây là hành vi vi phạm luật lưu trú nghiêm trọng.
