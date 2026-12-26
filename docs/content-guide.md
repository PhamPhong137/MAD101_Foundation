# Quy ước nội dung MAD101

Áp dụng cho các chương 1, 2, 3, 4, 5, 7, 9, 10 và câu hỏi luyện tập.

## Ngôn ngữ

- Tên chương hiển thị tiếng Việt trước; tên Anh là dòng phụ. Dữ liệu `title` giữ tên Anh, `titleVi` giữ tên Việt.
- Tên chủ đề và thuật ngữ mới viết theo dạng “Tiếng Việt (English)”. Các bước giải thích, chứng minh, chú thích và đáp án viết bằng tiếng Việt.
- Mỗi câu quiz có `question` bằng tiếng Anh và `questionVi` tương đương bằng tiếng Việt. Hai bản phải giữ cùng điều kiện, miền xác định và ý nghĩa, kể cả khi phát biểu cố ý sai.
- Giữ nguyên công thức, ký hiệu, định danh và cú pháp mã giả. Chuyển phần mô tả, phân tích và chú thích mã giả sang tiếng Việt.
- Câu Anh dùng để luyện dịch logic cần có nghĩa tiếng Việt bên cạnh. Nhãn Anh trong hình gốc được giải thích bằng nội dung tiếng Việt đi kèm.
- Bảng chân trị dùng T/F, có chú giải T = đúng (True), F = sai (False).

## Thuật ngữ thống nhất

| Tiếng Việt | Tiếng Anh |
|---|---|
| Mệnh đề đảo | Converse |
| Mệnh đề phản | Inverse |
| Mệnh đề phản đảo | Contrapositive |
| Hằng đúng / hằng sai | Tautology / Contradiction |
| Đơn ánh | Injective / One-to-one |
| Toàn ánh | Surjective / Onto |
| Song ánh | Bijective / Bijection |
| Quan hệ truy hồi | Recurrence relation |
| Định nghĩa / thuật toán đệ quy | Recursive definition / algorithm |
| Chia để trị | Divide-and-conquer |
| Hành trình, cho phép lặp đỉnh và cạnh | Walk |
| Vết, không lặp cạnh | Trail |
| Đường đi không lặp đỉnh | Simple path |
| Cây m-phân đầy đủ | Full m-ary tree |
| Tiền / trung / hậu thứ tự | Preorder / Inorder / Postorder |
| Cây khung nhỏ nhất | Minimum spanning tree (MST) |

## Kiểm tra kiến thức khi chỉnh sửa

- Nêu miền xác định, điều kiện tham số, giá trị cơ sở và quy ước đánh chỉ số trước khi dùng công thức.
- Phân biệt cận trên O, cận dưới Ω và cận chặt Θ; nêu trường hợp và mô hình đếm khi phân tích thuật toán.
- Với tập hợp trong công thức đếm, nói rõ hữu hạn. Đếm hàm phải phân biệt tập nguồn, tập đích và tập giá trị.
- Với đồ thị, nêu rõ có hướng / vô hướng, khuyên, cạnh song song và quy ước ma trận. Lũy thừa ma trận kề đếm hành trình, không đếm riêng đường đi không lặp đỉnh.
- Euler xét cạnh; Hamilton xét đỉnh. Phân biệt đường đi Euler mở và chu trình Euler.
- Chiều cao cây tính bằng số cạnh. “Đầy đủ” và “cân bằng” là hai tính chất riêng; điều kiện cân bằng dùng trong công thức số lá phải được nêu rõ.
- Với Huffman, kiểm tra tính tiền tố và tổng tần suất nhân độ dài mã. Các tần suất khác nhau có thể cho mã cùng độ dài.
- Kiểm tra lời giải của cả câu đúng và câu sai; không vô tình sửa một câu sai thành đúng trong lúc dịch.

Sau khi sửa dữ liệu, chạy `npm run build`, `npm run lint` và kiểm tra hiển thị câu hỏi song ngữ. Giữ nguyên ID chương, chủ đề và câu hỏi để các liên kết tiếp tục hoạt động.

Xem [báo cáo rà soát từng chương](chapter-review.md) để biết nội dung đã bổ sung và phạm vi kiểm chứng.

Dùng mảng `content: ['mục 1', 'mục 2']` cho nhiều mục; không dùng ký tự `|` làm dấu phân cách vì ký tự này còn biểu diễn lực lượng, trị tuyệt đối hoặc điều kiện tập hợp. Mỗi hình cần chú thích đủ để hiểu ý nghĩa ngay cả khi không nhìn được hình.

Các trang danh sách dùng `src/data/chapterCatalog.ts` để tránh tải toàn bộ bài học. Khi đổi tên, mô tả hoặc số chủ đề, cập nhật bản tóm tắt tương ứng. Khi thêm chương, thêm hàm import động vào `src/data/chapterLoaders.ts`. Các trang chỉ cần thông tin tóm tắt không nên import `src/data/chapters.ts` hoặc barrel `chapters/index.ts`.
