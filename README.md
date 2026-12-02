# B1 Study Hub — Ôn thi tiếng Anh B1

Web app tĩnh (PWA) giúp ôn thi tiếng Anh B1 theo bộ tài liệu **“TÀI LIỆU CẦN DÙNG CHO B1”** của Trung tâm Ngoại ngữ VHU. Toàn bộ tiến độ được lưu trong trình duyệt, không cần tài khoản, không có máy chủ.

**Live:** https://nganh205.github.io/b1-study-hub/

## Tính năng

- **Viết lại câu (Writing Part 1):** 30 câu, chấm tự động nhiều đáp án được chấp nhận, giải thích cấu trúc, đánh dấu câu khó.
- **Viết thư (Writing Part 2):** 10 đề có ảnh gốc, dàn ý, cụm từ, bài mẫu 120–150 từ, rubric tự chấm, hẹn giờ 30 phút và đếm từ.
- **Luyện nói:** 10 chủ đề, dàn ý 4 ý, bài mẫu, câu hỏi phụ, hẹn giờ 90 giây và ghi âm bằng micro.
- **Flashcard từ vựng:** 96 từ theo 12 chủ đề, ôn theo lịch spaced repetition (Again / Hard / Good / Easy), phát âm bằng Web Speech.
- **Reading & Listening:** đáp án đầy đủ 10 test (35 câu Reading + 25 câu Listening), chấm theo thang điểm chuẩn, xem đáp án từng câu; 2 bài đọc luyện thêm có giải thích.
- **Thi thử 45 phút:** 5 câu viết + 15 câu trắc nghiệm, đồng hồ đếm ngược, tự nộp khi hết giờ, xem lại từng câu.
- **Thống kê:** biểu đồ nhiệt 14 tuần, độ chính xác theo chủ đề, điểm 10 test, lịch sử thi thử, nhật ký hoạt động.
- **Thư viện:** liên kết trực tiếp PDF, audio, video và ảnh đề trên Google Drive gốc.
- **Dịch nhanh:** bôi đen đoạn văn bản bất kỳ, bấm chuột phải để dịch sang tiếng Việt/tiếng Anh, sao chép hoặc dịch ngược ngay trong ứng dụng.
- **Cài đặt:** tên, ngày thi, mục tiêu điểm/ngày, sáng/tối, cỡ chữ, giảm chuyển động, âm thanh, sao lưu/nhập/xoá dữ liệu.
- **PWA:** cài lên màn hình chính, hoạt động offline sau lần tải đầu; giao diện responsive cho điện thoại và máy tính.

## Chạy thử trên máy

Không cần build. Chạy một static server tại thư mục dự án:

```bash
cd b1-study-hub
python3 -m http.server 8000
```

Mở http://localhost:8000.

> Mở trực tiếp `index.html` bằng `file://` vẫn xem được nhưng service worker và một số tính năng PWA sẽ không hoạt động.

## Cấu trúc

```
b1-study-hub/
├── index.html                 # khung ứng dụng + SVG sprite
├── manifest.webmanifest       # cấu hình PWA
├── sw.js                      # service worker cache offline
├── assets/
│   ├── css/                   # base, pages, pages2, responsive
│   ├── js/
│   │   ├── data.js            # nội dung học tập
│   │   ├── answerkeys.js      # đáp án 10 test
│   │   ├── core.js            # store, router, UI dùng chung
│   │   ├── dashboard.js
│   │   ├── writing.js         # Writing Part 1 + 2
│   │   ├── speaking.js
│   │   ├── skills.js          # Reading, Listening, chấm đáp án
│   │   ├── flashcards.js
│   │   ├── mock.js
│   │   ├── stats.js
│   │   ├── library.js
│   │   ├── settings.js
│   │   ├── search.js
│   │   ├── translate.js        # dịch nhanh đoạn bôi đen
│   │   └── app.js             # khởi động
│   └── icon.svg / icon-*.png
└── .nojekyll
```

## Dữ liệu & quyền riêng tư

- Tiến độ lưu ở `localStorage` với khoá `b1-study-hub-v1`.
- Không gửi dữ liệu lên máy chủ, không dùng analytics.
- Có thể xuất file JSON để sao lưu hoặc chuyển thiết bị trong **Cài đặt → Dữ liệu**.

## Bản quyền tài liệu

Audio, PDF, video và ảnh đề thuộc bản quyền của nhà xuất bản/trung tâm. Ứng dụng **không lưu trữ** các file này; chỉ mở liên kết Google Drive gốc do chủ tài khoản cung cấp. Nội dung bài viết mẫu, chủ đề nói, từ vựng và câu hỏi luyện tập được biên soạn/adapt phục vụ mục đích học tập cá nhân.

## Triển khai GitHub Pages

Repo đã được cấu hình để deploy trực tiếp từ nhánh `main`, thư mục gốc. Sau khi push:

1. Vào **Settings → Pages**.
2. Source: **Deploy from a branch** → `main` → `/ (root)`.
3. Chờ 1–2 phút, mở https://nganh205.github.io/b1-study-hub/.

File `.nojekyll` giúp GitHub Pages phục vụ đúng các file tĩnh.
