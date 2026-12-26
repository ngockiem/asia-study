# AsiaEdu — Retina (@3x) Image Assets & Placement Guide

Tài liệu chuẩn hóa toàn bộ **110 tài nguyên ảnh `@3x` (Apple Retina Display ready)** được xuất riêng thành các node ảnh độc lập trên Canvas (lưới riêng bắt đầu tại `x=12600, y=0`).

## 1. Quy chuẩn kỹ thuật Retina (@3x) & Export

- **Thư mục lưu trữ**: `images/retina/*-3x.jpg`
- **Tiêu chuẩn độ phân giải**: Tối thiểu **3x kích thước hiển thị CSS** trên màn hình Desktop/Mobile để đảm bảo độ sắc nét tuyệt đối trên màn hình Apple Retina (`devicePixelRatio = 2` và `3`):
  - **Full-width Panoramic CTA Banner** (`1440px` CSS): tối thiểu **`4320px` width**.
  - **Hero 60% Backdrop & 2D Hero Lineart** (`~864px` CSS): tối thiểu **`2600px` width**.
  - **40% Editorial / Feature / Card / Advisor / University Cover** (`~450–600px` CSS): tối thiểu **`1800px` width**.
  - **Section 2D Decorative Motifs** (`~480px` CSS): tối thiểu **`1500px` width**.
  - **Post Covers** (`~640px` CSS): tối thiểu **`1920px` width**.
  - **University Gallery Thumbnails** (`~380px` CSS): tối thiểu **`1200px` width**.

## 2. Hướng dẫn cho AI / Developer gắn ảnh vào HTML chính xác

1. **Đường dẫn tương đối từ các file `screens/<screen-id>/<Name>.html`**:
   - File gốc hiện tại: `../../images/<source_image>`
   - Khi thay bằng bản Retina `@3x`: `../../images/retina/<retina_filename>` (hoặc dùng `<picture>` / `srcset` với `1x` là `../../images/<source>` và `3x` là `../../images/retina/<retina_filename>`).
2. **Quy tắc `object-fit` & `object-position` theo từng vị trí**:
   - **Hero 60% & Slideshow**: `w-full h-full object-cover object-center`
   - **2D Editorial Lineart (Hero / Section Backdrops)**: `w-full h-full object-cover object-center` (trên Mobile dùng `object-contain` hoặc `opacity` dịu để không giãn to gây rối).
   - **CTA Panoramic Banner**: `w-full h-full object-cover object-top opacity-85` (bắt buộc `object-top` để phần kiến trúc mái/bầu trời nằm ở đầu section).
   - **Advisor Portraits (`advisor-*`)**: `w-full h-full object-cover object-top` để không cắt mất đầu cố vấn.
   - **Post Cover Cards**: `aspect-[16/10]` hoặc `min-h-[380px]` với `w-full h-full object-cover object-center`.
3. **Gắn tự động hàng loạt bằng `srcset`**:
   - Dựa vào bảng ánh xạ `Source Image -> Retina (@3x) File` bên dưới, bất kỳ AI nào cũng có thể map 1:1 chính xác 100%.

## 3. Bảng ánh xạ đầy đủ 110 ảnh Retina (@3x)

### Post Covers (7 assets)

| English Node Title | Retina File (`images/retina/...`) | Source Image (`images/...`) | `@3x` Size (px) | Used In Screens |
| :--- | :--- | :--- | :--- | :--- |
| Post Cover 01 — Japan & Korea Scholarships 2026 (@3x) | `post-cover-01-scholarships-2026-3x.jpg` | `asiaedu_insight_featured.jpg` | `1920x1434` | ArticleList, ArticleDetail |
| Post Cover 02 — Japan MEXT Scholarship 2026 (@3x) | `post-cover-02-japan-mext-2026-3x.jpg` | `cg_japan_city.jpg` | `1920x1434` | ArticleList, ArticleDetail |
| Post Cover 03 — Korea D4-1 & D2 Visa Guide (@3x) | `post-cover-03-korea-visa-d41-d2-3x.jpg` | `cg_korea_city.jpg` | `1920x1434` | ArticleList, ArticleDetail |
| Post Cover 04 — Taiwan Living Cost & Campus Life (@3x) | `post-cover-04-taiwan-living-cost-3x.jpg` | `cg_taiwan_life.jpg` | `1920x1434` | ArticleList, ArticleDetail |
| Post Cover 05 — China CSC Study Plan Guide (@3x) | `post-cover-05-china-csc-study-plan-3x.jpg` | `cg_china_city.jpg` | `1920x1434` | ArticleList, ArticleDetail |
| Post Cover 06 — Public vs Private in Tokyo & Seoul (@3x) | `post-cover-06-tokyo-seoul-universities-3x.jpg` | `uni_polaroid_library.jpg` | `1920x1434` | ArticleList, ArticleDetail |
| Post Cover 07 — Japan 28h/Week Part-Time Rules (@3x) | `post-cover-07-japan-parttime-28h-3x.jpg` | `cg_japan_life.jpg` | `1920x1434` | ArticleList, ArticleDetail |

### Homepage & CTA (4 assets)

| English Node Title | Retina File (`images/retina/...`) | Source Image (`images/...`) | `@3x` Size (px) | Used In Screens |
| :--- | :--- | :--- | :--- | :--- |
| CTA — Panoramic Asian Campus (@3x) | `home-cta-campus-panoramic-3x.jpg` | `asiaedu_cta_campus_panoramic.jpg` | `4320x2411` | ArticleList, Homepage |
| Home — Programs Editorial (@3x) | `home-programs-editorial-3x.jpg` | `asiaedu_programs_editorial.jpg` | `1800x2411` | Homepage |
| Home — Programs Polaroid (@3x) | `home-programs-polaroid-3x.jpg` | `asiaedu_programs_polaroid_real.jpg` | `1800x1800` | Homepage |
| Home — 1:1 Advisor Session (@3x) | `home-why-advisor-session-3x.jpg` | `asiaedu_why_advisor.jpg` | `1800x1344` | Homepage |

### Destinations & Stories (7 assets)

| English Node Title | Retina File (`images/retina/...`) | Source Image (`images/...`) | `@3x` Size (px) | Used In Screens |
| :--- | :--- | :--- | :--- | :--- |
| Destination — China (@3x) | `dest-china-shanghai-3x.jpg` | `asiaedu_dest_china.jpg` | `1800x2411` | Homepage |
| Destination — Japan (@3x) | `dest-japan-tokyo-3x.jpg` | `asiaedu_dest_japan.jpg` | `1800x2411` | Homepage |
| Destination — South Korea (@3x) | `dest-korea-seoul-3x.jpg` | `asiaedu_dest_korea.jpg` | `1800x2411` | Homepage |
| Destination — Taiwan (@3x) | `dest-taiwan-taipei-3x.jpg` | `asiaedu_dest_taiwan.jpg` | `1800x2411` | Homepage |
| Story — Seoul Campus Life (@3x) | `story-seoul-campus-3x.jpg` | `asiaedu_story_seoul.jpg` | `1800x2411` | Homepage |
| Story — Taipei Campus Life (@3x) | `story-taipei-campus-3x.jpg` | `asiaedu_story_taipei.jpg` | `1800x2411` | Homepage |
| Story — Tokyo Campus Life (@3x) | `story-tokyo-campus-3x.jpg` | `asiaedu_story_tokyo.jpg` | `1800x2411` | Homepage |

### 2D Illustrations (7 assets)

| English Node Title | Retina File (`images/retina/...`) | Source Image (`images/...`) | `@3x` Size (px) | Used In Screens |
| :--- | :--- | :--- | :--- | :--- |
| Hero 2D — East Asian Architecture Line Art (@3x) | `hero-2d-east-asian-lineart-3x.jpg` | `hero_2d_east_asian_lineart.jpg` | `2600x1941` | Homepage |
| Hero 2D — Japan Sakura Line Art (@3x) | `hero-2d-japan-sakura-lineart-3x.jpg` | `hero_2d_japan_lineart.jpg` | `2600x1941` | Homepage |
| Hero 2D — Korea Palace Line Art (@3x) | `hero-2d-korea-palace-lineart-3x.jpg` | `hero_2d_korea_lineart.jpg` | `2600x1941` | Homepage |
| Shared Hero 2D — Scroll & Compass Bottom (@3x) | `shared-hero-2d-scroll-compass-bottom-3x.jpg` | `sc_hero_2d_left_bottom.jpg` | `1800x1344` | ArticleList, ConsultationBooking, CountryGuide, Homepage, ScholarshipDetail, UniversityDirectory |
| Shared Hero 2D — University Gatehouse Top (@3x) | `shared-hero-2d-gatehouse-top-3x.jpg` | `sc_hero_2d_left_top.jpg` | `1800x1344` | ArticleList, ConsultationBooking, CountryGuide, Homepage, ScholarshipDetail, UniversityDirectory |
| Shared Section 2D — Floral Corner Motif (@3x) | `shared-section-2d-corner-floral-3x.jpg` | `sc_section3_2d_corner_bl.jpg` | `1500x1120` | ConsultationBooking, CountryGuide, Homepage, ScholarshipDetail, UniversityDirectory |
| Shared Section 2D — East Asian Culture Motif (@3x) | `shared-section-2d-culture-motif-3x.jpg` | `sc_section3_2d_culture.jpg` | `1500x837` | ConsultationBooking, CountryGuide, Homepage, ScholarshipDetail, UniversityDirectory |

### Country Guide (8 assets)

| English Node Title | Retina File (`images/retina/...`) | Source Image (`images/...`) | `@3x` Size (px) | Used In Screens |
| :--- | :--- | :--- | :--- | :--- |
| Country Guide — China Shanghai Campus (@3x) | `country-china-shanghai-campus-3x.jpg` | `cg_china_city.jpg` | `2600x1941` | ArticleDetail, ArticleList, CountryGuide |
| Country Guide — China Student Life (@3x) | `country-china-student-life-3x.jpg` | `cg_china_life.jpg` | `1800x1344` | CountryGuide |
| Country Guide — Japan Tokyo Street (@3x) | `country-japan-tokyo-street-3x.jpg` | `cg_japan_city.jpg` | `2600x1941` | ArticleList, CountryGuide |
| Country Guide — Japan Student Life (@3x) | `country-japan-student-life-3x.jpg` | `cg_japan_life.jpg` | `1800x1344` | ArticleList, CountryGuide |
| Country Guide — Korea Seoul Boulevard (@3x) | `country-korea-seoul-boulevard-3x.jpg` | `cg_korea_city.jpg` | `2600x1941` | ArticleDetail, ArticleList, CountryGuide |
| Country Guide — Korea Student Life (@3x) | `country-korea-student-life-3x.jpg` | `cg_korea_life.jpg` | `1800x1344` | ArticleList, CountryGuide |
| Country Guide — Taiwan Taipei Avenue (@3x) | `country-taiwan-taipei-avenue-3x.jpg` | `cg_taiwan_city.jpg` | `2600x1941` | CountryGuide |
| Country Guide — Taiwan Student Life (@3x) | `country-taiwan-student-life-3x.jpg` | `cg_taiwan_life.jpg` | `1800x1344` | ArticleDetail, ArticleList, CountryGuide |

### Scholarships (12 assets)

| English Node Title | Retina File (`images/retina/...`) | Source Image (`images/...`) | `@3x` Size (px) | Used In Screens |
| :--- | :--- | :--- | :--- | :--- |
| Scholarships — Advisor Interview Prep (@3x) | `scholarship-advisor-interview-3x.jpg` | `sc_advisor_interview.jpg` | `1800x2411` | ScholarshipDetail |
| Scholarship Card — China CIS (@3x) | `scholarship-card-china-cis-3x.jpg` | `sc_card_china_cis.jpg` | `1800x1005` | ScholarshipDetail |
| Scholarship Card — China CSC (@3x) | `scholarship-card-china-csc-3x.jpg` | `sc_card_china_csc.jpg` | `1800x1005` | ScholarshipDetail |
| Scholarship Card — Japan MEXT (@3x) | `scholarship-card-japan-mext-3x.jpg` | `sc_card_japan_mext.jpg` | `1800x1005` | ScholarshipDetail |
| Scholarship Card — Japan Waseda (@3x) | `scholarship-card-japan-waseda-3x.jpg` | `sc_card_japan_waseda.jpg` | `1800x1005` | ScholarshipDetail |
| Scholarship Card — Korea GKS (@3x) | `scholarship-card-korea-gks-3x.jpg` | `sc_card_korea_gks.jpg` | `1800x1005` | ScholarshipDetail |
| Scholarship Card — Korea Yonsei (@3x) | `scholarship-card-korea-yonsei-3x.jpg` | `sc_card_korea_yonsei.jpg` | `1800x1005` | ScholarshipDetail |
| Scholarship Card — Taiwan MOE (@3x) | `scholarship-card-taiwan-moe-3x.jpg` | `sc_card_taiwan_moe.jpg` | `1800x1005` | ScholarshipDetail |
| Scholarship Card — Taiwan NTU (@3x) | `scholarship-card-taiwan-ntu-3x.jpg` | `sc_card_taiwan_ntu.jpg` | `1800x1005` | ScholarshipDetail |
| Scholarships — FAQ Consultation (@3x) | `scholarship-faq-consultation-3x.jpg` | `sc_faq_consultation.jpg` | `1800x1005` | ScholarshipDetail |
| Scholarships — Hero Korea Campus (@3x) | `scholarship-hero-korea-campus-3x.jpg` | `sc_hero_campus_korea.jpg` | `2600x1451` | ScholarshipDetail |
| Scholarships — Polaroid Campus Life (@3x) | `scholarship-polaroid-campus-3x.jpg` | `sc_polaroid_campus_life.jpg` | `1800x1344` | ScholarshipDetail |

### Universities (9 assets)

| English Node Title | Retina File (`images/retina/...`) | Source Image (`images/...`) | `@3x` Size (px) | Used In Screens |
| :--- | :--- | :--- | :--- | :--- |
| University Cover — Fudan University (@3x) | `university-fudan-cover-3x.jpg` | `dir_fudan_cover.jpg` | `1800x2411` | UniversityDirectory |
| University Cover — National Cheng Kung University (@3x) | `university-ncku-cover-3x.jpg` | `dir_ncku_cover.jpg` | `1800x2411` | UniversityDirectory |
| University Cover — National Taiwan University (@3x) | `university-ntu-cover-3x.jpg` | `dir_ntu_cover.jpg` | `1800x2411` | UniversityDirectory |
| University Cover — Seoul National University (@3x) | `university-snu-cover-3x.jpg` | `dir_snu_cover.jpg` | `1800x2411` | UniversityDirectory |
| University Cover — Tsinghua University (@3x) | `university-tsinghua-cover-3x.jpg` | `dir_tsinghua_cover.jpg` | `1800x2411` | UniversityDirectory |
| University Cover — University of Tokyo (@3x) | `university-utokyo-cover-3x.jpg` | `dir_utokyo_cover.jpg` | `1800x2411` | UniversityDirectory |
| University Cover — Waseda University (@3x) | `university-waseda-cover-3x.jpg` | `dir_waseda_cover.jpg` | `1800x2411` | UniversityDirectory |
| University Cover — Yonsei University (@3x) | `university-yonsei-cover-3x.jpg` | `dir_yonsei_cover.jpg` | `1800x2411` | UniversityDirectory |
| University — Polaroid Library (@3x) | `university-polaroid-library-3x.jpg` | `uni_polaroid_library.jpg` | `1800x1344` | ArticleList, UniversityDirectory |

### Consultation Booking (7 assets)

| English Node Title | Retina File (`images/retina/...`) | Source Image (`images/...`) | `@3x` Size (px) | Used In Screens |
| :--- | :--- | :--- | :--- | :--- |
| Advisor — China Specialist Lan Phuong (@3x) | `advisor-china-lan-phuong-3x.jpg` | `cb_advisor_china_v3.jpg` | `1800x2411` | ConsultationBooking |
| Advisor — Japan Specialist Minh Thu (@3x) | `advisor-japan-minh-thu-3x.jpg` | `cb_advisor_japan_v5.jpg` | `1800x2411` | ConsultationBooking |
| Advisor — Korea Specialist Hoang Nam (@3x) | `advisor-korea-hoang-nam-3x.jpg` | `cb_advisor_korea_v4.jpg` | `1800x2411` | ConsultationBooking |
| Advisor — Taiwan Specialist Quoc Bao (@3x) | `advisor-taiwan-quoc-bao-3x.jpg` | `cb_advisor_taiwan_v3.jpg` | `1800x2411` | ConsultationBooking |
| Booking — Hero East Asian Library (@3x) | `booking-hero-campus-3x.jpg` | `cb_hero_campus.jpg` | `2600x1451` | ConsultationBooking |
| Booking — Hero Scholarship Dossier (@3x) | `booking-hero-dossier-3x.jpg` | `cb_hero_dossier.jpg` | `2600x1451` | ConsultationBooking |
| Booking — Hero Consultation Studio (@3x) | `booking-hero-studio-3x.jpg` | `cb_hero_studio.jpg` | `2600x1451` | ConsultationBooking |

### Insights & Articles (1 assets)

| English Node Title | Retina File (`images/retina/...`) | Source Image (`images/...`) | `@3x` Size (px) | Used In Screens |
| :--- | :--- | :--- | :--- | :--- |
| Insight — Featured Kyoto Autumn (@3x) | `insight-featured-kyoto-autumn-3x.jpg` | `asiaedu_insight_featured.jpg` | `2600x1941` | ArticleDetail, ArticleList, Homepage |

### University Galleries (48 assets)

| English Node Title | Retina File (`images/retina/...`) | Source Image (`images/...`) | `@3x` Size (px) | Used In Screens |
| :--- | :--- | :--- | :--- | :--- |
| University Gallery — Fudan University #1 (@3x) | `university-fudan-gallery-1-3x.jpg` | `dir_fudan_1.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Fudan University #2 (@3x) | `university-fudan-gallery-2-3x.jpg` | `dir_fudan_2.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Fudan University #3 (@3x) | `university-fudan-gallery-3-3x.jpg` | `dir_fudan_3.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Fudan University #4 (@3x) | `university-fudan-gallery-4-3x.jpg` | `dir_fudan_4.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Fudan University #5 (@3x) | `university-fudan-gallery-5-3x.jpg` | `dir_fudan_5.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Fudan University #6 (@3x) | `university-fudan-gallery-6-3x.jpg` | `dir_fudan_6.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — National Cheng Kung University #1 (@3x) | `university-ncku-gallery-1-3x.jpg` | `dir_ncku_1.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — National Cheng Kung University #2 (@3x) | `university-ncku-gallery-2-3x.jpg` | `dir_ncku_2.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — National Cheng Kung University #3 (@3x) | `university-ncku-gallery-3-3x.jpg` | `dir_ncku_3.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — National Cheng Kung University #4 (@3x) | `university-ncku-gallery-4-3x.jpg` | `dir_ncku_4.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — National Cheng Kung University #5 (@3x) | `university-ncku-gallery-5-3x.jpg` | `dir_ncku_5.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — National Cheng Kung University #6 (@3x) | `university-ncku-gallery-6-3x.jpg` | `dir_ncku_6.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — National Taiwan University #1 (@3x) | `university-ntu-gallery-1-3x.jpg` | `dir_ntu_1.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — National Taiwan University #2 (@3x) | `university-ntu-gallery-2-3x.jpg` | `dir_ntu_2.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — National Taiwan University #3 (@3x) | `university-ntu-gallery-3-3x.jpg` | `dir_ntu_3.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — National Taiwan University #4 (@3x) | `university-ntu-gallery-4-3x.jpg` | `dir_ntu_4.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — National Taiwan University #5 (@3x) | `university-ntu-gallery-5-3x.jpg` | `dir_ntu_5.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — National Taiwan University #6 (@3x) | `university-ntu-gallery-6-3x.jpg` | `dir_ntu_6.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Seoul National University #1 (@3x) | `university-snu-gallery-1-3x.jpg` | `dir_snu_1.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Seoul National University #2 (@3x) | `university-snu-gallery-2-3x.jpg` | `dir_snu_2.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Seoul National University #3 (@3x) | `university-snu-gallery-3-3x.jpg` | `dir_snu_3.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Seoul National University #4 (@3x) | `university-snu-gallery-4-3x.jpg` | `dir_snu_4.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Seoul National University #5 (@3x) | `university-snu-gallery-5-3x.jpg` | `dir_snu_5.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Seoul National University #6 (@3x) | `university-snu-gallery-6-3x.jpg` | `dir_snu_6.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Tsinghua University #1 (@3x) | `university-tsinghua-gallery-1-3x.jpg` | `dir_tsinghua_1.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Tsinghua University #2 (@3x) | `university-tsinghua-gallery-2-3x.jpg` | `dir_tsinghua_2.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Tsinghua University #3 (@3x) | `university-tsinghua-gallery-3-3x.jpg` | `dir_tsinghua_3.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Tsinghua University #4 (@3x) | `university-tsinghua-gallery-4-3x.jpg` | `dir_tsinghua_4.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Tsinghua University #5 (@3x) | `university-tsinghua-gallery-5-3x.jpg` | `dir_tsinghua_5.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Tsinghua University #6 (@3x) | `university-tsinghua-gallery-6-3x.jpg` | `dir_tsinghua_6.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — University of Tokyo #1 (@3x) | `university-utokyo-gallery-1-3x.jpg` | `dir_utokyo_1.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — University of Tokyo #2 (@3x) | `university-utokyo-gallery-2-3x.jpg` | `dir_utokyo_2.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — University of Tokyo #3 (@3x) | `university-utokyo-gallery-3-3x.jpg` | `dir_utokyo_3.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — University of Tokyo #4 (@3x) | `university-utokyo-gallery-4-3x.jpg` | `dir_utokyo_4.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — University of Tokyo #5 (@3x) | `university-utokyo-gallery-5-3x.jpg` | `dir_utokyo_5.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — University of Tokyo #6 (@3x) | `university-utokyo-gallery-6-3x.jpg` | `dir_utokyo_6.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Waseda University #1 (@3x) | `university-waseda-gallery-1-3x.jpg` | `dir_waseda_1.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Waseda University #2 (@3x) | `university-waseda-gallery-2-3x.jpg` | `dir_waseda_2.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Waseda University #3 (@3x) | `university-waseda-gallery-3-3x.jpg` | `dir_waseda_3.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Waseda University #4 (@3x) | `university-waseda-gallery-4-3x.jpg` | `dir_waseda_4.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Waseda University #5 (@3x) | `university-waseda-gallery-5-3x.jpg` | `dir_waseda_5.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Waseda University #6 (@3x) | `university-waseda-gallery-6-3x.jpg` | `dir_waseda_6.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Yonsei University #1 (@3x) | `university-yonsei-gallery-1-3x.jpg` | `dir_yonsei_1.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Yonsei University #2 (@3x) | `university-yonsei-gallery-2-3x.jpg` | `dir_yonsei_2.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Yonsei University #3 (@3x) | `university-yonsei-gallery-3-3x.jpg` | `dir_yonsei_3.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Yonsei University #4 (@3x) | `university-yonsei-gallery-4-3x.jpg` | `dir_yonsei_4.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Yonsei University #5 (@3x) | `university-yonsei-gallery-5-3x.jpg` | `dir_yonsei_5.jpg` | `1200x896` | UniversityDirectory |
| University Gallery — Yonsei University #6 (@3x) | `university-yonsei-gallery-6-3x.jpg` | `dir_yonsei_6.jpg` | `1200x896` | UniversityDirectory |

### Brand & Favicon (1 asset)

| English Node Title | Retina File (`images/retina/...`) | Source Image (`images/...`) | `@3x` Size (px) | Used In Screens |
| :--- | :--- | :--- | :--- | :--- |
| AsiaEdu — Brand Favicon & Apple Touch Icon (512px PNG) | `asiaedu-favicon-3x.png` | `asiaedu_favicon.jpg` | `512x512` | All 14 HTML Screens (`<head>` icon & apple-touch-icon) |
