/**
 * CÂU HỎI THƯỜNG GẶP — dùng cho giao diện và dữ liệu có cấu trúc FAQPage.
 * Câu trả lời chỉ nêu điều đã xác nhận; giá chưa xác nhận thì nói "theo báo giá".
 */

export interface Faq {
  readonly q: string;
  readonly a: string;
}

export const marketingFaqs: readonly Faq[] = [
  {
    q: "Phòng Marketing thuê ngoài là gì?",
    a: "Là mô hình doanh nghiệp thuê cả một đội ngũ Marketing đa chuyên môn — nội dung, thiết kế, video, quảng cáo, đo lường — làm việc qua một đầu mối quản lý dự án, thay vì tự tuyển và quản lý từng vị trí.",
  },
  {
    q: "Doanh nghiệp nhỏ có nên thuê phòng Marketing không?",
    a: "Phù hợp khi doanh nghiệp cần nhiều chuyên môn nhưng chưa đủ quy mô để tuyển đủ người, hoặc đang có một nhân sự phải gánh quá nhiều việc. Nếu doanh nghiệp đã có phòng Marketing nội bộ vững, mô hình thuê ngoài có thể dùng để bổ sung chuyên môn còn thiếu.",
  },
  {
    q: "Chi phí phòng Marketing thuê ngoài bao nhiêu?",
    a: "Ba gói theo tháng: Cơ bản 5.200.000đ, Tăng trưởng 14.900.000đ, Đồng hành 29.900.000đ. Giá chưa gồm ngân sách quảng cáo, VAT, phí nền tảng và các hạng mục phát sinh ngoài phạm vi. Thanh toán 50% trước khi triển khai, 50% theo mốc giữa kỳ hoặc nghiệm thu.",
  },
  {
    q: "Phòng Marketing thuê ngoài có thay thế nhân sự nội bộ không?",
    a: "Không bắt buộc. Nhiều doanh nghiệp giữ một người nội bộ làm đầu mối hiểu sản phẩm, còn đội ngũ Diary Media lo chuyên môn và sản xuất. Mỗi mô hình phù hợp với một quy mô và nhu cầu khác nhau.",
  },
  {
    q: "AI có làm thay toàn bộ công việc Marketing không?",
    a: "Không. Con người làm chiến lược, sáng tạo, kiểm duyệt và ra quyết định; đội ngũ dùng AI để nghiên cứu, tổng hợp và làm nháp nhanh hơn. Nếu doanh nghiệp cần AI Agent riêng để tự động hoá tư vấn, giải pháp được tư vấn bổ sung theo báo giá riêng.",
  },
];

export const aiFaqs: readonly Faq[] = [
  {
    q: "AI Agent khác chatbot thế nào?",
    a: "Chatbot trả lời câu hỏi theo kịch bản. AI Agent nhận nhiệm vụ, tự lập kế hoạch, dùng các công cụ được cấp quyền để thực hiện rồi báo cáo lại — giống một nhân sự được giao việc, có người quản lý và duyệt.",
  },
  {
    q: "ĐỖ MI có thể hỗ trợ doanh nghiệp làm gì?",
    a: "ĐỖ MI là nhân sự AI do Diary Media phát triển. Tuỳ dữ liệu và phạm vi triển khai, ĐỖ MI có thể tiếp nhận yêu cầu, trả lời khách dựa trên tài liệu được duyệt, soạn nháp nội dung, tổng hợp báo cáo và chuyển việc cho đúng người phụ trách.",
  },
  {
    q: "AI Agent có thể kết nối Zalo không?",
    a: "Có thể, khi doanh nghiệp có Zalo OA và cấp quyền tích hợp phù hợp. Phạm vi tích hợp được khảo sát và xác nhận trong báo giá cho từng doanh nghiệp.",
  },
  {
    q: "Chi phí triển khai AI Agent bao nhiêu?",
    a: "Ba gói triển khai: Khởi đầu 2.900.000đ, Tăng trưởng 5.900.000đ, Chuyên sâu 15.000.000đ. Đây là giá gói triển khai theo phạm vi thống nhất, không tự động là phí thuê bao tháng. Phí API/AI, quảng cáo, lưu trữ, nền tảng bên thứ ba và vận hành định kỳ được báo riêng.",
  },
  {
    q: "Diary Media quản lý và bảo mật dữ liệu như thế nào?",
    a: "Mỗi Agent chỉ được truy cập dữ liệu và công cụ trong phạm vi vai trò. Hành động nhạy cảm như chi tiền, cam kết thương mại hay gửi thông tin ra bên ngoài phải qua người duyệt. Khoá API và dữ liệu khách hàng không bao giờ hiển thị công khai. Chi tiết bảo mật được ghi trong hợp đồng triển khai.",
  },
];
