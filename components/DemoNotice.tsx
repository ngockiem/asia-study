export default function DemoNotice() {
  return (
    <div className="demo-notice" role="note" aria-label="Thông báo bản quyền demo">
      <div className="demo-notice-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/NK.svg"
          alt="NK làm web"
          className="demo-notice-logo"
          width={42}
          height={20}
        />
        <span>
          Đây là trang web mẫu — nội dung không có thực và là sản phẩm của{" "}
          <a
            href="https://nklamweb.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            NK làm web
          </a>
          .
        </span>
      </div>
    </div>
  );
}
