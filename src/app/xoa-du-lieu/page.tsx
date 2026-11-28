import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hướng dẫn xoá dữ liệu",
  description: "Cách yêu cầu Diary Media xoá dữ liệu cá nhân, bao gồm dữ liệu tin nhắn Messenger với trợ lý AI ĐỖ MI.",
  alternates: { canonical: "/xoa-du-lieu/" },
};

const steps = [
  `Gửi email tới ${site.contact.email} với tiêu đề "Yêu cầu xoá dữ liệu", hoặc nhắn vào Trang Facebook của chúng tôi nội dung "Xoá dữ liệu của tôi".`,
  "Ghi rõ tên Facebook bạn đã dùng để nhắn tin, hoặc số điện thoại / email bạn đã cung cấp, để chúng tôi tìm đúng dữ liệu.",
  "Chúng tôi xác nhận đã nhận yêu cầu trong 3 ngày làm việc và hoàn tất xoá trong tối đa 30 ngày: lịch sử trò chuyện trợ lý AI lưu, thông tin liên hệ trong hệ thống chăm sóc khách hàng và dữ liệu form.",
  "Tin nhắn gốc trong hộp thư Messenger do Meta lưu trữ; bạn có thể xoá cuộc trò chuyện ở phía bạn trong ứng dụng Messenger.",
];

export default function DataDeletionPage() {
  return (
    <Container size="narrow" className="pb-28 pt-28 sm:pt-32">
      <h1 className="t-h2">Hướng dẫn xoá dữ liệu</h1>
      <p className="mt-4 text-sm text-fg-dim">Áp dụng cho website {site.url} và Trang Facebook của {site.name} / Day Agency.</p>
      <ol className="mt-10 flex list-decimal flex-col gap-4 pl-5">
        {steps.map((s) => (
          <li key={s} className="text-[15px] leading-relaxed text-fg-muted">
            {s}
          </li>
        ))}
      </ol>
      <p className="mt-10 text-[15px] text-fg-muted">
        Liên hệ: {site.legalName} · MST {site.legalId} · {site.contact.phoneDisplay} · {site.contact.email}
      </p>
    </Container>
  );
}
