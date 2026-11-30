# Product Context — ADLC Core Team Profile Website

- **Product:** Website giới thiệu tổng quan team và hồ sơ năng lực của 4 thành viên nòng cốt (PM, BA, FE, BE).
- **Target Audience:** Khách hàng, đối tác và nhà tuyển dụng tìm hiểu năng lực đội ngũ và liên hệ hợp tác.
- **Core Flows:**
  1. Xem tổng quan định hướng team và điều hướng nhanh xuống danh sách thành viên (`HeroSection`).
  2. Xem danh sách 4 thẻ thành viên (`PM`, `BA`, `FE`, `BE`) lấy từ `GET /api/members`, lọc theo vai trò (`All`, `PM`, `BA`, `FE`, `BE`) và xử lý trạng thái Loading/Error (`TeamShowcase`).
  3. Mở hồ sơ chi tiết thành viên qua `GET /api/members/:id` với kinh nghiệm, dự án tiêu biểu và liên hệ (`MemberDetailModal`).
  4. Xem dự án tiêu biểu của team (`FeaturedProjectSection`) và gửi tin nhắn liên hệ trực tiếp qua `POST /api/contact` (`ContactSection`).
- **Mode:** Persuade / Experience — giới thiệu năng lực đội ngũ rõ ràng, tin cậy và khuyến khích kết nối hợp tác.
