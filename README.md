# AsiaEdu — Website Tư vấn Du học Châu Á (Demo)

> **Lưu ý bản quyền:** Đây là **trang web mẫu (demo)** — nội dung không có thực và là sản phẩm của **[NK làm web](https://nklamweb.com)**.  
> URL demo: **[https://asia-edu.nklamweb.com](https://asia-edu.nklamweb.com)**

---

## 1. Giới thiệu tổng quan

**AsiaEdu** là giao diện website tư vấn du học châu Á (Nhật Bản, Hàn Quốc, Trung Quốc & Đài Loan) được xây dựng theo phong cách editorial cao cấp trên nền **Next.js (App Router) + TypeScript + Tailwind CSS v4**. Dự án tối ưu trải nghiệm hiển thị trên cả desktop lẫn di động, hỗ trợ cuộn trang mượt mà, hiệu ứng chuyển động tinh tế và sẵn sàng xuất tĩnh (Static Export) để triển khai lên GitHub Pages.

## 2. Các trang & tính năng chính

- **Trang chủ (`/`):** Hero 60/40 kèm chuyển đổi bối cảnh 3 quốc gia, cánh hoa rơi SVG, hiệu ứng parallax, giới thiệu điểm đến, câu chuyện du học sinh dạng carousel cắt vé (`ticket-mask`), lộ trình 4 bước và khối kêu gọi hành động.
- **Quốc gia du học (`/quoc-gia-du-hoc`):** Cẩm nang chi tiết Nhật Bản, Hàn Quốc, Trung Quốc, Đài Loan với bộ lọc chuyển tab tương tác, chi phí sinh hoạt, quy định làm thêm và lộ trình visa.
- **Danh sách trường đối tác (`/danh-sach-truong`):** Bộ lọc theo quốc gia, bố cục thẻ trường 2/8 gồm ảnh bìa, dải 6 ảnh khuôn viên (bấm phóng to bằng Lightbox), ngành thế mạnh, điều kiện đầu vào, học bổng áp dụng và bảng so sánh 4 quốc gia.
- **Học bổng du học (`/hoc-bong-du-hoc`):** Danh mục học bổng Chính phủ & học bổng trường (MEXT, GKS, CSC, CIS, MOE...), bảng đối chiếu chi phí và accordion câu hỏi thường gặp.
- **Cẩm nang & Tin tức (`/thong-tin` & `/thong-tin/[slug]`):** Tìm kiếm, lọc theo chuyên mục, 7 bài viết chi tiết được tạo sẵn tĩnh qua `generateStaticParams`, mục lục cuộn nhanh và bài viết liên quan.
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
- **Triển khai tĩnh:** GitHub Pages & GitHub Actions

## 4. Hướng dẫn chạy local

```bash
# 1. Cài đặt thư viện
npm install

# 2. Chạy môi trường phát triển (http://localhost:3000)
npm run dev

# 3. Kiểm tra lint và build thông thường
npm run lint
npm run build

# 4. Build xuất tĩnh cho GitHub Pages (xuất ra thư mục out/)
npm run build:gh-pages
```

> Lưu ý: Chế độ xuất tĩnh chỉ được kích hoạt khi có biến môi trường `GITHUB_PAGES=true`. Ở chế độ dev/standalone thông thường, Next.js vẫn sử dụng cấu hình tối ưu ảnh mặc định (AVIF/WebP).

## 5. Hướng dẫn cấu hình GitHub Pages & Cloudflare DNS

### Bước 1: Đẩy mã nguồn lên GitHub
Đảm bảo nhánh `main` chứa đầy đủ:
- `.github/workflows/deploy.yml`
- `CNAME` và `public/CNAME` (chứa `asia-edu.nklamweb.com`)
- `public/.nojekyll`
- `next.config.ts` và `lib/image-loader.ts`

### Bước 2: Bật GitHub Pages
1. Vào repository trên GitHub → **Settings** → **Pages**.
2. Tại mục **Build and deployment** → **Source**, chọn **GitHub Actions**.
3. Workflow **Deploy Next.js site to GitHub Pages** sẽ tự động chạy mỗi khi push lên nhánh `main` (có thể kích hoạt thủ công ở tab **Actions**).
   - *Lưu ý kỹ thuật:* Workflow đã được cấu hình không phụ thuộc bắt buộc vào `package-lock.json` để tránh lỗi `Dependencies lock file is not found` khi repository chỉ có `bun.lock` hoặc chưa commit lockfile của npm.

### Bước 3: Cấu hình DNS trên Cloudflare
1. Đăng nhập **Cloudflare** → chọn tên miền **`nklamweb.com`** → mục **DNS** → **Records**.
2. Tạo bản ghi mới:
   - **Type:** `CNAME`
   - **Name:** `asia-edu`
   - **Target:** `<ten-tai-khoan-github>.github.io`
   - **Proxy status:** **DNS only (tắt đám mây màu cam)** trong lúc xác thực tên miền trên GitHub Pages.
3. Quay lại GitHub **Settings** → **Pages** → **Custom domain**, nhập `asia-edu.nklamweb.com` và nhấn **Save**.
4. Chờ GitHub kiểm tra DNS thành công và cấp chứng chỉ SSL, sau đó tích chọn **Enforce HTTPS**.
5. Khi HTTPS đã hoạt động ổn định, bạn có thể giữ nguyên **DNS only** hoặc bật lại **Proxied** (nếu bật Proxy, đặt chế độ SSL/TLS trên Cloudflare là **Full (strict)**).

---

© Sản phẩm demo thuộc **[NK làm web](https://nklamweb.com)**. Vui lòng liên hệ tại `nklamweb.com` nếu bạn muốn thiết kế website tương tự.
