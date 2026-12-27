# AsiaEdu — Website Tư vấn Du học Châu Á (Demo)

> **Lưu ý bản quyền:** Đây là **trang web mẫu (demo)** — nội dung không có thực và là sản phẩm của **[NK làm web](https://nklamweb.com)**.  
> URL demo: **[https://asia-edu.nklamweb.com](https://asia-edu.nklamweb.com)**

---

## 1. Giới thiệu tổng quan

**AsiaEdu** là giao diện website tư vấn du học châu Á (Nhật Bản, Hàn Quốc, Trung Quốc & Đài Loan) được xây dựng theo phong cách editorial cao cấp trên nền **Next.js (App Router) + TypeScript + Tailwind CSS v4**. Dự án tối ưu trải nghiệm hiển thị trên cả desktop lẫn di động, hỗ trợ cuộn trang mượt mà và hiệu ứng chuyển động tinh tế.

## 2. Các trang & tính năng chính

- **Trang chủ (`/`):** Hero 60/40 kèm chuyển đổi bối cảnh 3 quốc gia, cánh hoa rơi SVG, hiệu ứng parallax, giới thiệu điểm đến, câu chuyện du học sinh dạng carousel cắt vé (`ticket-mask`), lộ trình 4 bước và khối kêu gọi hành động.
- **Quốc gia du học (`/quoc-gia-du-hoc`):** Cẩm nang chi tiết Nhật Bản, Hàn Quốc, Trung Quốc, Đài Loan với bộ lọc chuyển tab tương tác, chi phí sinh hoạt, quy định làm thêm và lộ trình visa.
- **Danh sách trường đối tác (`/danh-sach-truong`):** Bộ lọc theo quốc gia, bố cục thẻ trường 2/8 gồm ảnh bìa, dải 6 ảnh khuôn viên (bấm phóng to bằng Lightbox), ngành thế mạnh, điều kiện đầu vào, học bổng áp dụng và bảng so sánh 4 quốc gia.
- **Học bổng du học (`/hoc-bong-du-hoc`):** Danh mục học bổng Chính phủ & học bổng trường (MEXT, GKS, CSC, CIS, MOE...), bảng đối chiếu chi phí và accordion câu hỏi thường gặp.
- **Cẩm nang & Tin tức (`/thong-tin` & `/thong-tin/[slug]`):** Tìm kiếm, lọc theo chuyên mục, 7 bài viết chi tiết, mục lục cuộn nhanh và bài viết liên quan.
- **Đặt lịch tư vấn (`/dat-lich-tu-van`):** Biểu mẫu đặt lịch 1:1 kèm custom selectbox mượt mà, danh sách cố vấn theo quốc gia và FAQ.
- **Trải nghiệm & Tối ưu:**
  - Cuộn chuột mềm mại bằng **Lenis** (tự tôn trọng chế độ giảm chuyển động `prefers-reduced-motion`).
  - Tối ưu hình ảnh với `SmoothImage` (fade-in mượt, xử lý hiển thị ngay ảnh đã lưu cache, chỉ tải trước slide hero kế tiếp).
  - Thanh thông báo bản quyền `.demo-notice` cố định trên cùng dẫn về [NK làm web](https://nklamweb.com).
  - Đầy đủ bộ favicon chuẩn (`favicon.ico`, `icon.png`, `apple-touch-icon.png`) và thẻ SEO OpenGraph / Twitter Card.

## 3. Công nghệ sử dụng

- **Framework:** Next.js 15 (App Router) & React 19
- **Ngôn ngữ:** TypeScript
- **Giao diện & Styling:** Tailwind CSS v4
- **Chuyển động & Tương tác:** `motion/react`, `lenis`, `lucide-react`

## 4. Hướng dẫn chạy local

```bash
# 1. Cài đặt thư viện
npm install

# 2. Chạy môi trường phát triển (http://localhost:3000)
npm run dev

# 3. Kiểm tra lint và build production
npm run lint
npm run build
```

---

© Sản phẩm demo thuộc **[NK làm web](https://nklamweb.com)**. Vui lòng liên hệ tại `nklamweb.com` nếu bạn muốn thiết kế website tương tự.
