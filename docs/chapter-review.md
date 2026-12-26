# Rà soát nội dung MAD101

Phạm vi: 8 chương hiện có (1, 2, 3, 4, 5, 7, 9, 10), gồm 47 chủ đề sau bổ sung. Đây là rà soát tài liệu trong dự án, không phải xác nhận đã bao phủ một đề cương thi chính thức. Khi có đề cương của lớp, đối chiếu thêm phạm vi và quy ước thuật ngữ; nhãn “mở rộng” không có nghĩa chắc chắn ngoài đề thi.

## Kết quả theo chương

| Chương | Vấn đề / khoảng trống | Cải thiện |
|---|---|---|
| 1 — Logic and Proofs | Chưa giải thích rõ kéo theo khi tiền đề sai; thiếu tính thỏa được; dễ nhầm thứ tự lượng từ; câu dịch email áp đặt thêm nghĩa | Thêm cách đọc ký hiệu, độ ưu tiên có ngoặc, Satisfiability, ví dụ miền xác định, lưới lượng từ và bảng chọn phương pháp chứng minh. Sửa câu email để khớp công thức; phân biệt “không tương đương nói chung” với “luôn khác giá trị”. |
| 2 — Basic Structures | Chưa có nền tảng Relations / Matrices; cấp số cộng và nhân chủ yếu xuất hiện trong ví dụ | Thêm quan hệ, các tính chất, Equivalence / Partial Order, Hasse, cực tiểu / nhỏ nhất; ma trận thông thường và Boolean, bao đóng bắc cầu; bảng công thức dãy. Giữ bảng tra đếm hàm và chỉ rõ nơi có lời giải ở Chương 5. |
| 3 — Algorithms and Integers | Chưa có chạy tay sắp xếp; dễ đọc ngược a ∣ b; thiếu điều kiện khử trong đồng dư | Thêm sơ đồ Bubble / Insertion Sort, ví dụ đếm vòng lặp, phân tích bộ nhớ, Bézout và giải đồng dư. Làm rõ biến thể Insertion Sort đang dùng không có trường hợp tốt nhất tuyến tính như một biến thể khác. |
| 4 — Induction and Recursion | Chưa chỉ rõ ngăn xếp lời gọi và lỗi quy nạp; có base case chưa đủ bảo đảm dừng | Thêm bảng factorial(3), điều kiện tiến về cơ sở, so sánh kiểm tra vài trường hợp với chứng minh tổng quát. Giữ các chứng minh quy nạp, quy nạp mạnh và cấu trúc đã có. |
| 5 — Counting | Phạm vi còn thiếu tổ hợp lặp, hoán vị phần tử giống nhau, nhị thức, bù trừ ba tập, chuồng bồ câu tổng quát | Bổ sung Stars and Bars với sơ đồ và đổi biến, BANANA, hệ số nhị thức, ngưỡng bảo đảm, điều kiện xếp vòng tròn và mẹo đếm bù. Tinh gọn đoạn nhắc lại công thức đếm hàm thành quy trình chọn công thức; giữ bảng và các ví dụ tính. |
| 7 — Advanced Counting | Có lập truy hồi nhưng thiếu cách giải tuyến tính; Master chủ yếu là bảng ghi nhớ | Bổ sung nghiệm đặc trưng phân biệt / kép, nghiệm riêng và cộng hưởng, điều kiện đầu và kiểm tra; sơ đồ Merge Sort, tổng công việc từng tầng; hàm sinh cơ bản được đánh dấu mở rộng. Giữ toàn bộ ví dụ ngân hàng và mô hình thỏ tổng quát. |
| 9 — Graphs | Chưa có Planarity / Coloring; thiếu điều kiện đủ Hamilton và hướng dẫn chọn thuật toán đường đi | Thêm Euler cho miền phẳng, K₅ / K₃,₃, Kuratowski, sắc số và cận, hai hình K₄ / chu trình tô màu; Dirac / Ore là điều kiện đủ; đỉnh cô lập trong Euler; BFS / Dijkstra và khôi phục đường đi. |
| 10 — Trees | Dễ nhầm Full / Complete / Perfect, lá với đỉnh bậc 1 và MST với cây đường đi ngắn nhất | Thêm bảng so sánh, giải thích công thức qua số cạnh, rừng e=n−k, ví dụ giải mã Prefix, bảng Stack và phản ví dụ MST. Các hình Root / Leaf, traversal, Huffman và cây khung đã có được giữ cạnh phần liên quan. |

Không xóa chương, chủ đề hoặc ID câu hỏi cũ. Có 168 câu đúng/sai song ngữ trong các chương, thêm 20 câu cho kiến thức được bổ sung. Trang luyện tập tổng hợp giữ 15 câu.

## Hình minh họa

Thêm 7 SVG có nội dung toán học, `title`, `desc` và chú thích bằng chữ:

1. Lưới lượng từ trên miền {1,2}.
2. Hasse của quan hệ ước số trên {1,2,3,6}.
3. Trạng thái mảng qua Bubble Sort / Insertion Sort.
4. Stars and Bars cho 5 vật trong 3 hộp.
5. Chia và trộn Merge Sort.
6. Hai cách vẽ cùng K₄, một cách phẳng.
7. Tô màu C₄ và C₅, kèm nhãn số màu.

Các hình Venn, ánh xạ hàm, Euler / Hamilton, đỉnh–cạnh, cây có gốc và mã tiền tố đã có trong dự án được giữ lại. Tổng cộng các chương dùng 39 khối hình.

## Sửa phần hiển thị

`ContentRenderer` từng tách chuỗi theo `|`, khiến `|f(x)|` và `|ab|` bị chia sai thành nhiều mục. Một chuỗi nay là một mục; nội dung nhiều mục phải dùng mảng. Đồng thời nhận diện cột “Công thức” bằng tiếng Việt và dùng chú thích hình làm văn bản thay thế.

## Kiểm chứng và giới hạn

- `npm run check:content`: kiểm tra ID duy nhất, cấu trúc bảng, đường dẫn hình, chú thích SVG và dữ liệu song ngữ; render toàn bộ chủ đề và 8 trang chương.
- Kiểm tra tính toán độc lập: bảng chân trị, đếm nghiệm nguyên, hệ số nhị thức, dãy lặp, nghiệm truy hồi, dãy bậc và hành trình Euler / Hamilton, tính tiền tố và chi phí mã Huffman.
- Kiểm tra hồi quy hiển thị dấu `|` trong định lý, công thức, lưu ý và ví dụ.
- Render 7 SVG mới thành ảnh để kiểm tra bố cục và ký hiệu. Kiểm tra render React không thay thế kiểm tra tương tác bằng trình duyệt.
- `npm run build` và `npm run lint` kiểm tra khả năng biên dịch và lỗi mã. Các kiểm tra hữu hạn hỗ trợ phát hiện sai sót, không phải chứng minh mọi phát biểu toán học hay cam kết phạm vi đề thi.

## Nguồn đối chiếu

Các giải thích, ví dụ và sơ đồ bổ sung được biên soạn cho dự án; dùng các tài liệu dưới để đối chiếu kiến thức, không sao chép hình hay lời giải:

- [Discrete Mathematics: An Open Introduction — Oscar Levin](https://discrete.openmathbooks.org/dmoi4.html): tham khảo cấu trúc kiến thức nền.
- [Binomial Coefficients](https://discrete.openmathbooks.org/dmoi3/sec_counting-binom.html): đối chiếu các đồng nhất thức tổ hợp.
- [Solving Recurrence Relations](https://discrete.openmathbooks.org/dmoi3/sec_recurrence.html): đối chiếu phương pháp giải truy hồi.
- [Planar Graphs](https://discrete.openmathbooks.org/dmoi3/sec_planar.html): đối chiếu công thức miền và các điều kiện tính phẳng.
- [Coloring](https://discrete.openmathbooks.org/dmoi3/sec_coloring.html): đối chiếu định nghĩa sắc số và các cận.
