"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MapPin,
  MessageSquare,
  Phone,
  RefreshCw,
  User,
} from "lucide-react";
import CustomSelect, { type SelectOption } from "./CustomSelect";

const COUNTRIES = ["Nhật Bản", "Hàn Quốc", "Trung Quốc", "Đài Loan"];

const LEVEL_OPTIONS: SelectOption[] = [
  { value: "Đại học (Cử nhân)", sub: "Tốt nghiệp THPT / Lớp 12" },
  { value: "Dự bị tiếng / Hệ 1+4", sub: "Chưa cần chứng chỉ đầu vào" },
  { value: "Thạc sĩ / Tiến sĩ", sub: "Đã hoặc sắp tốt nghiệp ĐH" },
  { value: "Du học THPT / Nghề", sub: "Từ 15–18 tuổi / Thực hành" },
];

const GPA_OPTIONS: SelectOption[] = [
  { value: "Từ 8.5 trở lên (Xuất sắc)", sub: "Lợi thế học bổng 70%–100%" },
  { value: "Từ 7.5 – 8.4 (Khá giỏi)", sub: "Đủ điều kiện xét học bổng trường" },
  { value: "Từ 6.5 – 7.4 (Trung bình khá)", sub: "Phù hợp hệ tiếng & dự bị 1+4" },
  { value: "Chưa có điểm tổng kết", sub: "Đang theo học THPT / Đại học" },
];

const INTAKE_OPTIONS: SelectOption[] = [
  { value: "Kỳ Thu (Tháng 9–10/2026)", sub: "Thời điểm đẹp để chuẩn bị hồ sơ" },
  { value: "Kỳ Xuân (Tháng 3–4/2027)", sub: "Ưu tiên học bổng Chính phủ" },
  { value: "Kỳ Đông / Hè gần nhất", sub: "Tập trung hệ dự bị ngôn ngữ" },
  { value: "Chưa cố định thời gian", sub: "Cần tư vấn mốc thời gian tối ưu" },
];

const FORMAT_OPTIONS: SelectOption[] = [
  { value: "Trực tiếp tại văn phòng", sub: "Trao đổi 1:1 kèm rà soát học bạ" },
  { value: "Google Meet / Zoom", sub: "Họp 3 bên cùng phụ huynh ở xa" },
  { value: "Qua Điện thoại / Zalo", sub: "Tư vấn nhanh trong giờ hành chính" },
];

const OFFICE_OPTIONS: SelectOption[] = [
  { value: "TP. Hồ Chí Minh (Quận 3)", sub: "142 Nguyễn Đình Chiểu, P. Võ Thị Sáu" },
  { value: "Tư vấn Trực tuyến (Toàn quốc)", sub: "Linh hoạt khung giờ 08:30 – 20:30" },
];

interface SubmittedSummary {
  country: string;
  level: string;
  gpa: string;
  intake: string;
  format: string;
  office: string;
  certificate: string;
  fullName: string;
  phone: string;
  note: string;
}

export default function BookingFormClient() {
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [level, setLevel] = useState(LEVEL_OPTIONS[0].value);
  const [gpa, setGpa] = useState(GPA_OPTIONS[1].value);
  const [intake, setIntake] = useState(INTAKE_OPTIONS[0].value);
  const [format, setFormat] = useState(FORMAT_OPTIONS[0].value);
  const [office, setOffice] = useState(OFFICE_OPTIONS[0].value);
  const [certificate, setCertificate] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState<SubmittedSummary | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    setSubmitted({
      country,
      level,
      gpa,
      intake,
      format,
      office,
      certificate: certificate.trim() || "Chưa có chứng chỉ",
      fullName: fullName.trim(),
      phone: phone.trim(),
      note: note.trim(),
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setFullName("");
    setPhone("");
    setCertificate("");
    setNote("");
  };

  return (
    <div className="bg-surface-container-low rounded-sm border border-primary/35 p-gutter-lg lg:p-gutter-xl shadow-sm">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="confirmation"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-gutter-lg"
          >
            <div className="flex items-start gap-gutter-md pb-gutter-md border-b border-outline-variant">
              <span className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                  ĐẶT LỊCH THÀNH CÔNG
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Cảm ơn {submitted.fullName}!
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Cố vấn phụ trách <strong>{submitted.country}</strong> sẽ liên
                  hệ qua số <strong>{submitted.phone}</strong> trong vòng 30
                  phút (giờ làm việc) để xác nhận lịch hẹn.
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md bg-surface rounded-sm border border-outline-variant p-gutter-lg">
              <div>
                <dt className="font-label text-label-sm uppercase tracking-wider text-primary">
                  Quốc gia mục tiêu
                </dt>
                <dd className="font-body text-body-md text-on-surface font-medium">
                  {submitted.country}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm uppercase tracking-wider text-primary">
                  Bậc học dự kiến
                </dt>
                <dd className="font-body text-body-md text-on-surface font-medium">
                  {submitted.level}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm uppercase tracking-wider text-primary">
                  GPA học bạ
                </dt>
                <dd className="font-body text-body-sm text-on-surface">
                  {submitted.gpa}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm uppercase tracking-wider text-primary">
                  Chứng chỉ ngoại ngữ
                </dt>
                <dd className="font-body text-body-sm text-on-surface">
                  {submitted.certificate}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm uppercase tracking-wider text-primary">
                  Kỳ nhập học
                </dt>
                <dd className="font-body text-body-sm text-on-surface">
                  {submitted.intake}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm uppercase tracking-wider text-primary">
                  Hình thức &amp; Địa điểm
                </dt>
                <dd className="font-body text-body-sm text-on-surface">
                  {submitted.format} · {submitted.office}
                </dd>
              </div>
              {submitted.note && (
                <div className="sm:col-span-2 pt-2 border-t border-outline-variant">
                  <dt className="font-label text-label-sm uppercase tracking-wider text-primary">
                    Ghi chú của bạn
                  </dt>
                  <dd className="font-body text-body-sm text-on-surface-variant">
                    {submitted.note}
                  </dd>
                </div>
              )}
            </dl>

            <p className="font-body italic text-body-sm text-on-surface-variant">
              Lưu ý: Đây là bản mô phỏng giao diện demo — thông tin của bạn chưa
              được gửi tới máy chủ bên ngoài.
            </p>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded-full border border-primary text-primary font-label text-label-md hover:bg-primary hover:text-on-primary transition-colors self-start"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>Đăng ký lịch tư vấn khác</span>
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-gutter-lg"
          >
            <div className="flex flex-col gap-1 pb-gutter-md border-b border-outline-variant">
              <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                PHIẾU ĐĂNG KÝ TƯ VẤN 1:1
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Chia sẻ dự định học tập của bạn
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Chỉ mất 1 phút điền thông tin để chuyên gia chuẩn bị sẵn danh
                sách trường và gói học bổng phù hợp trước buổi hẹn.
              </p>
            </div>

            {/* Target Country Radio Pills */}
            <fieldset className="flex flex-col gap-2">
              <legend className="font-label text-label-md text-on-surface mb-1">
                Quốc gia quan tâm nhất
              </legend>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {COUNTRIES.map((item) => {
                  const selected = country === item;
                  return (
                    <label
                      key={item}
                      className={`cursor-pointer rounded-full border px-3 py-2.5 text-center font-label text-label-md transition-colors ${
                        selected
                          ? "bg-primary text-on-primary border-primary shadow-sm"
                          : "bg-surface text-on-surface border-outline-variant hover:border-primary"
                      }`}
                    >
                      <input
                        type="radio"
                        name="target-country"
                        value={item}
                        checked={selected}
                        onChange={() => setCountry(item)}
                        className="sr-only"
                      />
                      {item}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* 5 CustomSelect Dropdowns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <CustomSelect
                id="booking-level"
                label="Bậc học dự kiến"
                icon={<GraduationCap className="w-4 h-4" />}
                value={level}
                options={LEVEL_OPTIONS}
                onChange={setLevel}
              />
              <CustomSelect
                id="booking-gpa"
                label="Điểm trung bình (GPA)"
                icon={<Award className="w-4 h-4" />}
                value={gpa}
                options={GPA_OPTIONS}
                onChange={setGpa}
              />
              <CustomSelect
                id="booking-intake"
                label="Kỳ nhập học mong muốn"
                icon={<Calendar className="w-4 h-4" />}
                value={intake}
                options={INTAKE_OPTIONS}
                onChange={setIntake}
              />
              <CustomSelect
                id="booking-format"
                label="Hình thức tư vấn"
                icon={<MessageSquare className="w-4 h-4" />}
                value={format}
                options={FORMAT_OPTIONS}
                onChange={setFormat}
              />
              <div className="sm:col-span-2">
                <CustomSelect
                  id="booking-office"
                  label="Địa điểm tư vấn"
                  icon={<MapPin className="w-4 h-4" />}
                  value={office}
                  options={OFFICE_OPTIONS}
                  onChange={setOffice}
                />
              </div>
            </div>

            {/* Language Certificate */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="booking-certificate"
                className="font-label text-label-md text-on-surface"
              >
                Chứng chỉ ngoại ngữ hiện có (nếu có)
              </label>
              <input
                id="booking-certificate"
                type="text"
                value={certificate}
                onChange={(e) => setCertificate(e.target.value)}
                placeholder="VD: IELTS 6.5, JLPT N3, TOPIK 3, HSK 4..."
                className="w-full rounded-sm border border-outline bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>

            {/* Full Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-fullname"
                  className="font-label text-label-md text-on-surface"
                >
                  Họ và tên <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <User
                    className="w-4 h-4 text-primary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="booking-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nguyễn Minh Anh"
                    className="w-full rounded-sm border border-outline bg-surface pl-10 pr-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-phone"
                  className="font-label text-label-md text-on-surface"
                >
                  Số điện thoại / Zalo <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <Phone
                    className="w-4 h-4 text-primary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0901 234 567"
                    className="w-full rounded-sm border border-outline bg-surface pl-10 pr-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Note */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="booking-note"
                className="font-label text-label-md text-on-surface"
              >
                Ghi chú thêm về ngành học / ngân sách
              </label>
              <textarea
                id="booking-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Chia sẻ ngành học bạn quan tâm hoặc khung giờ tiện nghe máy..."
                className="w-full rounded-sm border border-outline bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-gutter-xl py-3.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-accent transition-colors shadow-md"
            >
              <span>Xác nhận đặt lịch tư vấn miễn phí</span>
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
