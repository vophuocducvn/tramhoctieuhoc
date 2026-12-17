# Trạm Học Tập Thông Minh Tiểu Học (Lớp 1 – Lớp 5)

Ứng dụng học tập tương tác dành cho học sinh tiểu học (gia đình Đức - Võ, Trường Tiểu học Cái Khế), xây dựng bằng **Vite + Tailwind CSS + Firebase Cloud Firestore**.

## Tính năng nổi bật
- **Hồ sơ 2 anh em độc lập:** Võ Phước Thịnh (5E1) và Võ Ái Vy (1A8) với đồng bộ Cloud Firestore tách riêng từng bé (`families/gia_dinh_duc_vo/students/{thinh|vy}`), tránh ghi đè dữ liệu khi học song song trên nhiều thiết bị.
- **Kho 32 Bộ Đề Thi Cuối Kì I Lớp 5 (2026 – 2027):**
  - **Toán 5:** 10 đề chuẩn 40 phút + Bộ sinh đề ngẫu nhiên vô hạn 10 dạng đề cương.
  - **Tiếng Việt 5:** 11 đề đọc hiểu & kiến thức Tiếng Việt (có nút nghe đọc bài văn).
  - **Tin học 5:** 2 bộ đề (30 câu trắc nghiệm, điền từ, Đúng/Sai, nối cột).
  - **Khoa học 5, Lịch sử & Địa lí 5, Công nghệ 5:** Mỗi môn 3 đề chuẩn cấu trúc.
- **Đa dạng hình thức tương tác:** Trắc nghiệm A/B/C/D, Điền số/từ, Đúng/Sai, Nối cột, Tự luận kèm đáp án gợi ý chi tiết, và Giấy nháp vẽ tay.
- **Gamification & Rèn luyện:** Sao thưởng, Chuỗi Streak + Thẻ Freeze, 5 Thú cưng tiến hóa 3 cấp, Heo đất tiết kiệm, Mục tiêu chung 2 anh em.
- **Góc Phụ Huynh bảo mật:** Mã PIN được băm SHA-256, duyệt bài/việc nhà, cộng/trừ sao, xem **Bảng Điểm Thi Thử** của từng bé, nạp đề mới và cấu hình hệ thống.

## Phát triển & Triển khai
```bash
npm install
npm run dev      # Chạy thử local
npm run build    # Build bản production ra thư mục dist/
firebase deploy  # Deploy Hosting & Firestore Rules lên https://tramhoctieuhoc.web.app/
```
