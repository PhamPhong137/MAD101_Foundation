# MAD101 Study Guide 📚

[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)](https://vitejs.dev/)

> **Nền tảng học tập trực tuyến dành cho sinh viên FPT University**

Website tổng hợp kiến thức môn **Discrete Mathematics (MAD101)** - Toán Rời Rạc, được thiết kế để giúp sinh viên ôn tập và chuẩn bị cho kỳ thi một cách hiệu quả.

## 📖 Giới thiệu về MAD101

**MAD101 - Discrete Mathematics** (Toán Rời Rạc) là môn học cơ bản và quan trọng trong chương trình đào tạo ngành Công nghệ Thông tin tại FPT University. Môn học cung cấp các nền tảng toán học thiết yếu cho việc học các môn chuyên ngành như:

- Cấu trúc dữ liệu và Giải thuật
- Lý thuyết đồ thị
- Mật mã học
- Trí tuệ nhân tạo
- Lập trình logic

### Nội dung chương trình

| Chương | Tiêu đề | Mô tả |
|--------|---------|-------|
| 1 | Logic and Proofs | Logic mệnh đề, lượng từ, phương pháp chứng minh |
| 2 | Sets, Functions, Sequences | Tập hợp, hàm số, dãy số và tổng |
| 3 | Algorithms, the Integers | Thuật toán, Big-O, lý thuyết số |
| 4 | Induction and Recursion | Quy nạp toán học và đệ quy |
| 5 | Counting | Đếm, hoán vị, tổ hợp |
| 7 | Advanced Counting | Quan hệ đệ quy, dãy Fibonacci |
| 9 | Graphs | Lý thuyết đồ thị, Euler, Hamilton |
| 10 | Trees | Cấu trúc cây, cây khung |

## 🎯 Tính năng

Nội dung dùng tiếng Việt để giải thích, kèm thuật ngữ tiếng Anh; câu hỏi quiz có cả hai ngôn ngữ. Xem [quy ước biên soạn nội dung](docs/content-guide.md) khi bổ sung hoặc chỉnh sửa chương.

Xem [báo cáo rà soát 8 chương](docs/chapter-review.md) về các phần bổ sung, hình minh họa và giới hạn kiểm chứng.

Ứng dụng tải các trang phụ và nội dung từng chương khi cần; trang chủ dùng danh mục tóm tắt.

- ✅ **Tổng hợp kiến thức** - 8 chương với đầy đủ lý thuyết, định lý và ví dụ
- ✅ **Công thức quan trọng** - Tất cả công thức cần nhớ, có thể copy nhanh
- ✅ **Luyện tập trắc nghiệm** - Quiz với giải thích chi tiết
- ✅ **Giao diện hiện đại** - Dark mode, responsive design
- ✅ **Sidebar navigation** - Dễ dàng điều hướng giữa các chương

## 🚀 Cài đặt và Chạy

### Yêu cầu

- Node.js 18+ 
- npm hoặc yarn

### Cài đặt

```bash
# Clone repository
git clone https://github.com/FPTAIEZ/fptaiez-mad101.git

# Di chuyển vào thư mục
cd fptaiez-mad101

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

### Build Production

```bash
npm run build
npm run preview
```

## 🛠️ Công nghệ sử dụng

- **React 18** - UI Library
- **TypeScript** - Type Safety
- **Vite** - Build Tool
- **Tailwind CSS 3.4** - Styling
- **React Router** - Navigation
- **Lucide React** - Icons

## 📁 Cấu trúc dự án

```
fptaiez-mad101/
├── src/
│   ├── components/     # React components
│   │   ├── Sidebar.tsx
│   │   ├── Layout.tsx
│   │   └── ...
│   ├── pages/          # Page components
│   │   ├── Home.tsx
│   │   ├── Chapters.tsx
│   │   ├── ChapterDetail.tsx
│   │   ├── Formulas.tsx
│   │   ├── Quiz.tsx
│   │   └── About.tsx
│   ├── data/           # Static data
│   │   └── chapters.ts
│   ├── types/          # TypeScript types
│   └── index.css       # Global styles
├── public/
├── index.html
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 👥 FPTAIEZ

**FPTAIEZ** là nhóm sinh viên FPT University với mục tiêu tạo ra các tài liệu học tập chất lượng cao, giúp sinh viên tiếp cận kiến thức một cách dễ dàng và hiệu quả hơn.

### Liên hệ

- 📱 Facebook: [FPT AIEZ](https://www.facebook.com/profile.php?id=100092640345636)
- 📧 Email: Liên hệ qua Facebook page


<p align="center">
  Made with ❤️ by <strong>FPTAIEZ</strong> for FPT University Students
</p>

<p align="center">
  <img src="https://img.shields.io/badge/FPT-University-orange?style=for-the-badge" alt="FPT University" />
</p>
