import type { Chapter } from '../../types';

export const chapter10: Chapter = {
  id: 'chapter-10',
  number: 10,
  title: 'Trees',
  titleVi: 'Cây',
  description: "Cấu trúc cây, duyệt cây, mã Huffman và cây khung. Học ý tưởng → đọc ký hiệu → làm ví dụ → tự kiểm tra.",
  icon: '🌳',
  color: 'from-emerald-500 to-green-500',
  topics: [
    {
      id: 'introduction-trees',
      title: "Nhập môn cây (Introduction to Trees)",
      content: [
        {
          "type": "text",
          "title": "Hiểu ý tưởng trước",
          "content": "Cây là mạng kết nối không có đường vòng: giữa hai điểm chỉ có một đường đi không lặp đỉnh. Chọn một điểm làm gốc để mô tả phân cấp cha–con."
        },
        {
          "type": "note",
          "title": "Ký hiệu cần đọc được",
          "content": [
            "n: tổng số đỉnh; i: số đỉnh trong; ℓ (chữ l): số lá; h: chiều cao tính bằng số cạnh.",
            "Trong cây có gốc, đỉnh không có con là lá. Bậc vô hướng của một đỉnh không đồng nhất với số con: một đỉnh khác gốc còn có cạnh tới cha."
          ]
        },
        {
          "type": "theorem",
          "title": "Định nghĩa (Definition)",
          "content": "Cây (Tree) là một đồ thị đơn vô hướng, liên thông và không có chu trình. Chương này xét cây hữu hạn, có ít nhất một đỉnh."
        },
        {
          "type": "theorem",
          "title": "Tính chất cơ bản của cây (Fundamental Properties)",
          "content": [
            "Một đồ thị đơn vô hướng là cây khi và chỉ khi giữa mỗi cặp đỉnh phân biệt có đúng một đường đi không lặp đỉnh (Simple Path).",
            "Cây có n đỉnh thì có n − 1 cạnh, với n ≥ 1."
          ]
        },
        {
          "type": "theorem",
          "title": "Cây có gốc (Rooted Tree)",
          "content": "Cây có gốc (Rooted Tree) là cây có một đỉnh được chọn làm gốc. Quan hệ cha–con được xác định theo hướng đi xa gốc; có thể vẽ các cạnh có hướng từ cha đến con."
        },
        {
          "type": "theorem",
          "title": "Thuật ngữ về cây (Tree Terminology)",
          "content": [
            "Cha (Parent): đỉnh u là cha của v nếu u liền trước v trên đường từ gốc đến v.",
            "Con (Child): v là con của cha u. Gốc không có cha; mọi đỉnh khác có đúng một cha.",
            "Anh em (Siblings): các đỉnh có cùng cha.",
            "Tổ tiên (Ancestors): các đỉnh trên đường từ gốc đến v, không gồm chính v.",
            "Hậu duệ (Descendants): các đỉnh có v là tổ tiên.",
            "Lá (Leaf): đỉnh không có con. Trong cây một đỉnh, gốc cũng là lá.",
            "Đỉnh trong (Internal Vertex): đỉnh có ít nhất một con.",
            "Cây con có gốc v (Subtree): gồm v, tất cả hậu duệ của v và các cạnh nối chúng."
          ]
        },
        {
          "type": "image",
          "title": "Các thành phần của cây có gốc",
          "imageSrc": "/images/chapter10/rooted-tree.svg",
          "content": "A là gốc; B, C là con của A; D, E là anh em. D, E, F là lá. Mức 0: A; mức 1: B, C; mức 2: D, E, F."
        },
        {
          "type": "theorem",
          "title": "Cây m-phân (m-ary Tree)",
          "content": [
            "Cây m-phân (m-ary Tree): cây có gốc mà mỗi đỉnh có nhiều nhất m con, với m ≥ 1.",
            "Cây m-phân đầy đủ (Full m-ary Tree): mỗi đỉnh trong có đúng m con.",
            "Cây nhị phân (Binary Tree): cây 2-phân; mỗi đỉnh có nhiều nhất hai con. Khi duyệt hoặc dùng làm BST, cần phân biệt con trái và con phải."
          ]
        },
        {
          "type": "theorem",
          "title": "Tính chất cây m-phân đầy đủ (Full m-ary Tree)",
          "content": [
            "Ký hiệu: n là tổng số đỉnh; i là số đỉnh trong; ℓ là số lá; m ≥ 2. Cây đầy đủ (full) có đúng m con ở mỗi đỉnh trong.",
            "n = mi + 1; số cạnh = n − 1 = mi.",
            "ℓ = (m−1)i + 1; i = (ℓ−1)/(m−1) = (n−1)/m.",
            "ℓ = [(m−1)n + 1]/m. Kiểm tra i là số nguyên không âm trước khi kết luận tồn tại."
          ]
        },
        {
          "type": "image",
          "title": "Cây nhị phân đầy đủ — đếm đỉnh và lá",
          "imageSrc": "/images/chapter10/full-binary.svg",
          "content": "Mỗi đỉnh trong có đúng 2 con. Cây trái: i=1, n=3, ℓ=2. Cây phải: i=3, n=7, ℓ=4."
        },
        {
          "type": "example",
          "title": "Ví dụ 1: Cây 4-phân đầy đủ",
          "content": [
            "Đề bài — Cây đầy đủ bậc 4 có thể có 80 lá không?",
            "1. Xác định dữ kiện\nm = 4, ℓ = 80.",
            "2. Tính số đỉnh trong\ni = (ℓ−1)/(m−1) = 79/3, không phải số nguyên.",
            "3. Kết luận\nKhông tồn tại cây như vậy. Với m = 4, số lá phải có dạng ℓ = 3i + 1."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ 2: Thư dây chuyền",
          "content": [
            "Mô hình — Mỗi người gửi cho đúng 4 người mới hoặc không gửi tiếp\nGiả sử có một người khởi đầu; mỗi người còn lại chỉ nhận một lần.\n100 người không gửi tiếp là 100 lá, không phải tổng số đỉnh.",
            "1. Tính số người gửi\nm = 4, ℓ = 100.\ni = (ℓ−1)/(m−1) = 99/3 = 33.",
            "2. Tính tổng số người\nn = i + ℓ = 33 + 100 = 133.\nKiểm tra: n = mi + 1 = 4 × 33 + 1 = 133.",
            "3. Kết luận\n33 người gửi tiếp; 133 người trong cây, tính cả người khởi đầu."
          ]
        },
        {
          "type": "theorem",
          "title": "Mức và chiều cao (Level and Height)",
          "content": [
            "Mức (Level) của một đỉnh là số cạnh trên đường từ gốc đến đỉnh đó; gốc ở mức 0.",
            "Chiều cao h (Height) là mức lớn nhất trong cây; cây một đỉnh có h = 0.",
            "Trong chương, cây cân bằng (Balanced) có mọi lá ở mức h hoặc h−1. Đây là quy ước riêng; các loại BST cân bằng có thể dùng tiêu chí khác. “Đầy đủ” (Full) và “cân bằng” là hai điều kiện khác nhau."
          ]
        },
        {
          "type": "theorem",
          "title": "Cận số lá (Bounds on Leaves)",
          "content": [
            "Với cây m-phân, m ≥ 2, chiều cao h và ℓ lá: ℓ ≤ mʰ.",
            "Suy ra h ≥ ⌈logₘ ℓ⌉.",
            "Nếu cây vừa đầy đủ vừa cân bằng theo quy ước mọi lá ở mức h hoặc h−1 thì h = ⌈logₘ ℓ⌉. Chỉ cân bằng chưa đủ."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Số lá và chiều cao",
          "content": [
            "Đề bài — Cây m-phân đầy đủ cao 4 có 100 lá: m có thể bằng bao nhiêu?",
            "1. Cận số lá\n100 ≤ m⁴ ⇒ m ≥ 4. Đây chỉ là điều kiện cần.",
            "2. Điều kiện nguyên\ni = 99/(m−1) phải là số nguyên.\nDo đó m−1 là ước dương của 99: 1, 3, 9, 11, 33, 99.\nKết hợp m ≥ 4: m ∈ {4, 10, 12, 34, 100}.",
            "3. Kiểm tra chiều cao đúng bằng 4\nMột đường từ gốc xuống mức 4 cần ít nhất 4 đỉnh trong ⇒ i ≥ 4.\nLoại m = 34 (i = 3) và m = 100 (i = 1).",
            "4. Kết luận\nm ∈ {4, 10, 12}, tương ứng i ∈ {33, 11, 9}.\nDựng một nhánh có 4 đỉnh trong rồi mở rộng các lá ở mức dưới 4 để đạt số đỉnh trong cần thiết; sức chứa của mỗi trường hợp đều đủ."
          ]
        },
        {
          "type": "table",
          "title": "Ba kiểu cây nhị phân dễ nhầm",
          "content": {
            "headers": [
              "Tên",
              "Điều kiện",
              "Ví dụ / hệ quả"
            ],
            "rows": [
              [
                "Full — Đầy đủ",
                "Mỗi đỉnh trong có đúng hai con",
                "Không bắt buộc mọi lá cùng mức"
              ],
              [
                "Perfect — Hoàn hảo",
                "Đầy đủ và mọi lá cùng mức h",
                "n=2^(h+1)−1, ℓ=2ʰ"
              ],
              [
                "Complete — Hoàn chỉnh",
                "Các mức trừ mức cuối đều đầy; mức cuối điền từ trái sang phải",
                "Cây heap thường dùng; không nhất thiết full"
              ]
            ]
          }
        },
        {
          "type": "theorem",
          "title": "Rừng và cách kiểm tra cây",
          "content": [
            "Rừng (Forest) là đồ thị vô hướng không chu trình. Nếu rừng có n đỉnh và k thành phần thì e=n−k.",
            "Với đồ thị đơn vô hướng n đỉnh: liên thông và e=n−1 ⇒ cây; hoặc không chu trình và e=n−1 ⇒ cây. Chỉ e=n−1 chưa đủ."
          ]
        }
      ]
    },
    {
      id: 'applications',
      title: "Ứng dụng của cây (Applications of Trees)",
      content: [
        {
          "type": "theorem",
          "title": "Cây tìm kiếm nhị phân (Binary Search Trees — BST)",
          "content": [
            "Cây tìm kiếm nhị phân (BST) lưu các khóa phân biệt sao cho tại mỗi đỉnh v:",
            "Mọi khóa trong cây con trái nhỏ hơn khóa tại v.",
            "Mọi khóa trong cây con phải lớn hơn khóa tại v.",
            "Tìm kiếm, chèn và xóa có thời gian O(h + 1), với h là chiều cao. Cây cân bằng cho O(log n); cây lệch có thể cần Θ(n)."
          ]
        },
        {
          "type": "image",
          "title": "BST — Lần theo nhánh để tìm khóa",
          "imageSrc": "/images/chapter10/bst.svg",
          "content": "Tìm 6: so với 8 thì đi trái; so với 3 thì đi phải; gặp 6. Đường màu xanh có 2 cạnh và 3 đỉnh được xét."
        },
        {
          "type": "example",
          "title": "Ví dụ: Dựng cây tìm kiếm nhị phân",
          "content": [
            "1. Thứ tự chèn\nmathematics, physics, geography, zoology, meteorology, geology, psychology, chemistry.",
            "2. Quy tắc\nSo sánh từ điển ở mỗi đỉnh: nhỏ hơn đi trái; lớn hơn đi phải.",
            "3. Tìm “meteorology”\nmathematics → physics → meteorology.\nCó 3 đỉnh được xét, tương ứng 2 cạnh đi qua.",
            "4. Số phép so sánh\nNếu mỗi lần xét một đỉnh tính là một phép so sánh khóa, tối đa h+1 cho tìm thành công.\nChi phí O(h+1): O(log₂ n) khi cân bằng với n≥2; O(n) khi cây lệch."
          ]
        },
        {
          "type": "theorem",
          "title": "Cận dưới số phép so sánh",
          "content": [
            "Trong mô hình mỗi phép so sánh khóa cho kết quả <, = hoặc >, một cây tìm kiếm cao h có nhiều nhất 2^(h+1) − 1 khóa.",
            "Với n khóa, số phép so sánh trong trường hợp xấu nhất ít nhất là ⌈log₂(n+1)⌉.",
            "Cây tìm kiếm được bố trí cân bằng có thể đạt cận này. Đây không phải số phép so sánh của mọi lần tìm."
          ]
        },
        {
          "type": "theorem",
          "title": "Cây quyết định (Decision Trees)",
          "content": [
            "Mỗi đỉnh trong là một phép thử; các nhánh là kết quả có thể; mỗi lá biểu diễn một kết luận.",
            "Chiều cao là số phép thử lớn nhất của chiến lược đang xét; tối ưu hóa chiến lược là giảm chiều cao này.",
            "Ví dụ 8 đồng xu, biết đồng giả nhẹ hơn: mỗi lần cân có 3 kết quả.\nCần ít nhất ⌈log₃ 8⌉ = 2 lần cân; chia 3–3–2 có thể đạt được."
          ]
        },
        {
          "type": "theorem",
          "title": "Độ phức tạp sắp xếp (Sorting Complexity)",
          "content": [
            "Để sắp xếp n phần tử phân biệt bằng phép so sánh nhị phân, cần phân biệt n! thứ tự.",
            "Cận dưới trong trường hợp xấu nhất: ⌈log₂(n!)⌉ phép so sánh, tức Ω(n log n).",
            "Các thuật toán tối ưu như sắp xếp trộn (Merge Sort) đạt O(n log n), nên độ phức tạp tối ưu là Θ(n log n)."
          ]
        },
        {
          "type": "theorem",
          "title": "Mã tiền tố (Prefix Codes)",
          "content": [
            "Mã tiền tố (Prefix Code) là một tập mã mà không mã nào là tiền tố của mã khác.",
            "Tính chất này cho phép giải mã duy nhất từ trái sang phải, không cần dấu phân cách giữa các ký tự.",
            "Dựng mã nhị phân bằng cây có gốc:",
            "Gán nhánh trái là 0, nhánh phải là 1.",
            "Mỗi ký tự nằm ở một lá riêng.",
            "Mã ký tự là chuỗi bit trên đường từ gốc đến lá đó."
          ]
        },
        {
          "type": "image",
          "title": "Đọc mã theo đường từ gốc đến lá",
          "imageSrc": "/images/chapter10/prefix-code.svg",
          "content": "Nhánh trái là 0; nhánh phải là 1. Mã A=0, B=10, C=11. Ký tự chỉ nằm ở lá nên không mã nào là tiền tố của mã khác."
        },
        {
          "type": "example",
          "title": "Giải mã tiền tố: đi tới lá rồi quay về gốc",
          "content": [
            "Dùng bảng mã trong hình: A=0, B=10, C=11. Với chuỗi 01011, đọc 0 tới lá A, quay về gốc; đọc 10 tới B; đọc 11 tới C. Kết quả ABC.",
            "Nếu hết bit khi còn ở đỉnh trong thì thông điệp chưa hoàn tất. Không được tự thêm bit để đoán ký tự cuối.",
            "Mã A=0, B=01 không là mã tiền tố vì 0 là tiền tố của 01, dù hai chuỗi khác nhau."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Mã hóa “good morning”",
          "content": [
            "1. Đếm ký tự\n“good morning” có 11 ký tự, tính cả dấu cách; có 8 ký tự phân biệt.",
            "2. Mã cố định\nCần log₂ 8 = 3 bit/ký tự ⇒ 11 × 3 = 33 bit.",
            "3. Mã biến độ dài\nHuffman cho 32 bit dữ liệu trong ví dụ này. Chưa tính chi phí lưu bảng mã hoặc cây."
          ]
        },
        {
          "type": "theorem",
          "title": "Thuật toán mã Huffman (Huffman Coding)",
          "content": [
            "1. Liệt kê các ký tự và tần suất dương của chúng.",
            "2. Tạo một cây một đỉnh cho mỗi ký tự, trọng số bằng tần suất.",
            "3. Chọn hai cây có trọng số nhỏ nhất trong các cây hiện có.",
            "4. Ghép chúng dưới một gốc mới, trọng số gốc bằng tổng hai trọng số.",
            "5. Lặp cho đến khi chỉ còn một cây.",
            "6. Gán 0 cho cạnh trái, 1 cho cạnh phải; mã mỗi ký tự là đường tới lá.",
            "Huffman tối thiểu hóa tổng tần suất × độ dài trong các mã tiền tố nhị phân cho các ký tự đã cho. Nếu chỉ có một ký tự, cần quy ước riêng như mã 0 và lưu độ dài thông điệp."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Mã Huffman cho “good morning”",
          "content": [
            "1. Tần suất\no: 3; g: 2; d, m, r, n, i và dấu cách: mỗi ký tự 1 lần.",
            "2. Ghép hai trọng số nhỏ nhất ở mỗi bước\n1+1=2; 1+1=2; 1+1=2; 2+2=4; 2+2=4; 3+4=7; 4+7=11.",
            "3. Một bảng mã hợp lệ\ng = 110; o = 10; d = 1110; m = 1111; r = 000; n = 001; i = 010; dấu cách = 011.",
            "4. Tổng độ dài\nΣ tần suất × độ dài mã = 32 bit.\nTrung bình = 32/11 ≈ 2,91 bit/ký tự, so với 3 bit/ký tự của mã cố định.\nKhi bằng trọng số, cách phá hòa có thể làm bảng mã khác đi nhưng vẫn tối ưu."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ 2: Lập mã Huffman",
          "content": [
            "1. Tần suất\nA: 0,08; B: 0,10; C: 0,12; D: 0,15; E: 0,20; F: 0,35.",
            "2. Ghép đúng hai trọng số nhỏ nhất còn lại\nA+B = 0,18; C+D = 0,27.\n0,18 + E = 0,38; 0,27 + F = 0,62.\n0,38 + 0,62 = 1.",
            "3. Một bảng mã\nA = 000; B = 001; E = 01.\nC = 100; D = 101; F = 11.",
            "4. Độ dài trung bình\n(0,08+0,10+0,12+0,15) × 3 + (0,20+0,35) × 2\n= 2,45 bit/ký tự, so với 3 bit/ký tự của mã cố định."
          ]
        },
        {
          "type": "image",
          "title": "Cây Huffman — Đọc mã từ gốc tới lá",
          "imageSrc": "/images/chapter10/huffman-example2.svg",
          "content": "Mỗi nút trong ghi tổng trọng số của hai nút con. Đi trái ghi 0, đi phải ghi 1. Ví dụ: tới A theo ba nhánh trái → 000; tới E theo trái rồi phải → 01; tới F theo hai nhánh phải → 11. Các mã trong hình khớp bảng mã ở lời giải. Bấm phóng to để xem rõ toàn bộ cây."
        },
        {
          "type": "note",
          "title": "Vì sao n = mi + 1?",
          "content": "Có i đỉnh trong, mỗi đỉnh có m cạnh xuống con ⇒ có mi cạnh. Mặt khác mọi cây có n−1 cạnh. Suy ra n−1=mi; vì n=i+ℓ nên ℓ=(m−1)i+1. Đây là cách nhớ bằng bản chất thay vì học rời từng công thức."
        }
      ]
    },
    {
      id: 'tree-traversal',
      title: "Duyệt cây (Tree Traversal)",
      content: [
        {
          "type": "text",
          "content": "Duyệt cây (Tree Traversal) là thăm mọi đỉnh theo một thứ tự xác định. Các quy tắc dưới dùng cây có gốc có thứ tự; cây rỗng được bỏ qua."
        },
        {
          "type": "theorem",
          "title": "Duyệt tiền thứ tự (Preorder Traversal)",
          "content": [
            "1. Thăm gốc.",
            "2. Duyệt tiền thứ tự lần lượt các cây con từ trái sang phải.",
            "Ứng dụng: tạo ký pháp tiền tố (Prefix), sao chép cấu trúc cây."
          ]
        },
        {
          "type": "theorem",
          "title": "Duyệt trung thứ tự cho cây nhị phân (Inorder Traversal)",
          "content": [
            "1. Duyệt trung thứ tự cây con trái.",
            "2. Thăm gốc.",
            "3. Duyệt trung thứ tự cây con phải.",
            "Ứng dụng: đọc các khóa BST theo thứ tự tăng dần. Với cây biểu thức, cần thêm ngoặc phù hợp để giữ cấu trúc."
          ]
        },
        {
          "type": "theorem",
          "title": "Duyệt hậu thứ tự (Postorder Traversal)",
          "content": [
            "1. Duyệt hậu thứ tự lần lượt các cây con từ trái sang phải.",
            "2. Thăm gốc.",
            "Ứng dụng: tạo ký pháp hậu tố (Postfix), xóa cây, tính biểu thức."
          ]
        },
        {
          "type": "image",
          "title": "Tiền thứ tự, trung thứ tự và hậu thứ tự trên cùng một cây",
          "imageSrc": "/images/chapter10/traversal.svg",
          "content": "Tiền thứ tự (Preorder): gốc → trái → phải. Trung thứ tự (Inorder): trái → gốc → phải. Hậu thứ tự (Postorder): trái → phải → gốc. F là con phải của C; thứ tự con ảnh hưởng kết quả."
        },
        {
          "type": "theorem",
          "title": "Ký pháp trung tố, tiền tố và hậu tố (Infix, Prefix and Postfix)",
          "content": [
            "Biểu thức gốc (infix)\n((x + y) ↑ 2) + ((x − 4) / 3). Dấu ↑ là phép lũy thừa.",
            "Tiền tố (Prefix) — Toán tử trước toán hạng\n+ ↑ + x y 2 / − x 4 3",
            "Hậu tố (Postfix) — Toán tử sau toán hạng\nx y + 2 ↑ x 4 − 3 / +",
            "Trung tố (Infix) cần ngoặc để giữ đúng cấu trúc; tiền tố/hậu tố không cần ngoặc khi số toán hạng của mỗi toán tử đã biết."
          ]
        },
        {
          "type": "image",
          "title": "Cây biểu thức — (a+b) × c",
          "imageSrc": "/images/chapter10/expression-tree.svg",
          "content": "Đỉnh trong là toán tử, lá là toán hạng. Duyệt tiền thứ tự cho * + a b c; duyệt hậu thứ tự cho a b + c *. Hình dùng biểu thức ngắn để làm rõ quy tắc."
        },
        {
          "type": "example",
          "title": "Tính giá trị biểu thức hậu tố (Evaluating Postfix)",
          "content": [
            "Biểu thức\n7 2 3 * − 4 ↑ 9 3 / +",
            "1. Đọc từ trái sang phải\nGặp số: đẩy vào ngăn xếp. Gặp toán tử: lấy toán hạng phải ra trước, rồi toán hạng trái.",
            "2. Các phép tính theo thứ tự\n2 × 3 = 6 → 7 − 6 = 1.\n1 ↑ 4 = 1; 9 / 3 = 3.\n1 + 3 = 4.",
            "3. Kết quả\n4."
          ]
        },
        {
          "type": "example",
          "title": "Tính giá trị biểu thức tiền tố (Evaluating Prefix)",
          "content": [
            "Biểu thức\n+ − * 2 3 5 / ↑ 2 3 4",
            "1. Đọc từ phải sang trái\nGặp số: đẩy vào ngăn xếp. Gặp toán tử: lấy toán hạng trái ra trước, rồi toán hạng phải.",
            "2. Tính hai nhánh\nNhánh trái: (2 × 3) − 5 = 1.\nNhánh phải: (2 ↑ 3) / 4 = 2.",
            "3. Kết quả\n1 + 2 = 3."
          ]
        },
        {
          "type": "note",
          "title": "💡 Ưu điểm của tiền tố và hậu tố",
          "content": [
            "Không cần ngoặc khi số toán hạng của mỗi toán tử được xác định.",
            "Thứ tự tính được xác định bởi cấu trúc biểu thức.",
            "Có thể tính bằng ngăn xếp (Stack).",
            "Được dùng trong máy tính biểu thức và trình biên dịch."
          ]
        },
        {
          "type": "table",
          "title": "Ngăn xếp hậu tố — Toán hạng phải được lấy ra trước",
          "content": {
            "headers": [
              "Token",
              "Xử lý",
              "Stack từ đáy lên đỉnh"
            ],
            "rows": [
              [
                "8",
                "Đẩy số",
                "[8]"
              ],
              [
                "3",
                "Đẩy số",
                "[8,3]"
              ],
              [
                "−",
                "Lấy phải=3, trái=8; tính 8−3",
                "[5]"
              ],
              [
                "2",
                "Đẩy số",
                "[5,2]"
              ],
              [
                "/",
                "Lấy phải=2, trái=5; tính 5/2",
                "[5/2] (một phần tử, bằng 2,5)"
              ]
            ]
          }
        }
      ]
    },
    {
      id: 'spanning-trees',
      title: "Cây khung (Spanning Trees)",
      content: [
        {
          type: 'theorem',
          title: "Định nghĩa (Definition)",
          content: [
            "Cây khung (Spanning Tree) của đồ thị vô hướng hữu hạn liên thông G là một đồ thị con:",
            "Là cây.",
            "Chứa toàn bộ các đỉnh của G.",
            "Mọi đồ thị vô hướng hữu hạn liên thông đều có ít nhất một cây khung; một cây khung có |V| − 1 cạnh."
          ]
        },
        {
          type: 'theorem',
          title: "Tìm cây khung bằng DFS và BFS",
          content: [
            "Tìm kiếm theo chiều sâu (Depth-First Search — DFS): đi sâu theo từng nhánh trước khi quay lui.",
            "Tìm kiếm theo chiều rộng (Breadth-First Search — BFS): khám phá các đỉnh theo từng lớp khoảng cách số cạnh từ gốc.",
            "Giữ cạnh dẫn tới mỗi đỉnh mới sẽ tạo cây khung khi đồ thị liên thông. Nếu đồ thị không liên thông, chạy từ từng thành phần để có rừng khung."
          ]
        },
        {
          "type": "image",
          "title": "DFS và BFS — Cùng đồ thị, khác thứ tự khám phá",
          "imageSrc": "/images/chapter10/dfs-bfs.svg",
          "content": "Bắt đầu A, xét các đỉnh kề theo thứ tự chữ cái. DFS: A→B→D→E→C; BFS: A→B→C→D→E. Cạnh xanh là cạnh cây tìm kiếm, cạnh xám là cạnh không được chọn vào cây. Thứ tự này là thứ tự thăm đỉnh, không phải một đường đi liên tục của BFS."
        },
        {
          type: 'note',
          title: "Ứng dụng",
          content: [
            "Thiết kế mạng kết nối các nút. Muốn tối thiểu tổng độ dài cáp cần thêm trọng số và tìm MST.",
            "Thiết kế mạch và kết nối các thành phần.",
            "Phân cụm dữ liệu.",
            "Tạo mê cung."
          ]
        }
      ]
    },
    {
      id: 'minimum-spanning-trees',
      title: "Cây khung nhỏ nhất (Minimum Spanning Trees — MST)",
      content: [
        {
          "type": "theorem",
          "title": "Định nghĩa (Definition)",
          "content": "Trong đồ thị vô hướng hữu hạn liên thông có trọng số, cây khung nhỏ nhất (Minimum Spanning Tree — MST) là cây khung có tổng trọng số cạnh nhỏ nhất. Trọng số có thể âm; nếu đồ thị không liên thông, xét rừng khung nhỏ nhất cho từng thành phần."
        },
        {
          "type": "theorem",
          "title": "Thuật toán Prim (Prim’s Algorithm)",
          "content": [
            "1. Chọn một đỉnh bất kỳ làm cây ban đầu.",
            "2. Chọn cạnh có trọng số nhỏ nhất nối một đỉnh trong cây với một đỉnh ngoài cây.",
            "3. Thêm cạnh và đỉnh mới; lặp đến khi chứa mọi đỉnh.",
            "Đây là thuật toán tham lam (Greedy); chỉ chọn cạnh đi qua ranh giới của tập đỉnh đã có."
          ]
        },
        {
          "type": "theorem",
          "title": "Thuật toán Kruskal (Kruskal’s Algorithm)",
          "content": [
            "1. Sắp xếp các cạnh theo trọng số tăng dần.",
            "2. Bắt đầu với mỗi đỉnh là một cây riêng.",
            "3. Xét cạnh lần lượt; thêm nếu hai đầu thuộc hai thành phần khác nhau, bỏ nếu tạo chu trình.",
            "4. Với đồ thị liên thông n đỉnh, dừng khi có n−1 cạnh.",
            "Dùng cấu trúc tập hợp rời nhau (Disjoint Set Union — DSU) để kiểm tra và gộp thành phần."
          ]
        },
        {
          "type": "image",
          "title": "Cây khung nhỏ nhất — Chọn cạnh mà không tạo chu trình",
          "imageSrc": "/images/chapter10/mst.svg",
          "content": "Cạnh xanh AB, BD, CE, BC nối đủ 5 đỉnh bằng 4 cạnh, tổng trọng số 9. Cạnh xám thuộc đồ thị gốc nhưng không được chọn."
        },
        {
          "type": "example",
          "title": "Ví dụ — Prim và Kruskal trên hình",
          "content": [
            "Prim — Bắt đầu tại A\nChọn AB(1), rồi BD(2).\nAD(3) không nối ra đỉnh mới nên không chọn.\nChọn BC(4), rồi CE(2). Tổng = 9.",
            "Kruskal — Xét cạnh theo trọng số tăng dần\nChọn AB(1), BD(2), CE(2).\nBỏ AD(3) vì tạo chu trình A–B–D–A.\nChọn BC(4) để nối hai thành phần; đủ 4 cạnh thì dừng.",
            "Phân biệt\nCây khung nối đủ đỉnh và không có chu trình.\nMST còn phải có tổng trọng số nhỏ nhất; không phải cây đường đi ngắn nhất từ một nguồn."
          ]
        },
        {
          "type": "note",
          "title": "💡 So sánh Prim và Kruskal",
          "content": [
            "Prim mở rộng một cây từ một đỉnh. Với ma trận kề có thời gian O(V²), thường phù hợp đồ thị dày; với danh sách kề và đống nhị phân có O((V + E) log V).",
            "Kruskal ghép một rừng thành cây. Sắp xếp cạnh tốn O(E log E), các thao tác DSU có tổng chi phí gần tuyến tính.",
            "Với đồ thị đơn liên thông, E ≤ V(V−1)/2 nên cận O(E log E) của Kruskal có thể viết O(E log V).",
            "Cả hai cho MST; nếu có nhiều MST thì kết quả có thể khác nhau nhưng tổng trọng số bằng nhau."
          ]
        },
        {
          "type": "example",
          "title": "Ứng dụng cây khung nhỏ nhất",
          "content": [
            "Thiết kế mạng với tổng độ dài cáp nhỏ nhất.",
            "Thiết kế mạng đường với tổng chi phí kết nối nhỏ nhất theo mô hình.",
            "Phân cụm: bỏ một số cạnh lớn của MST để tách nhóm.",
            "Làm thành phần trong thuật toán xấp xỉ cho bài toán người du lịch có khoảng cách thỏa bất đẳng thức tam giác.",
            "Phân đoạn ảnh.",
            "Thiết kế mạch."
          ]
        },
        {
          "type": "note",
          "title": "MST và đường đi ngắn nhất tối ưu hai mục tiêu khác nhau",
          "content": [
            "Tam giác AB=2, BC=2, AC=3: MST dùng AB,BC, tổng 4; đường A→C trên cây dài 4 nhưng đồ thị gốc có cạnh AC dài 3.",
            "Cây đường đi ngắn nhất từ A có thể dùng AB,AC, tổng 5. Dijkstra tối ưu khoảng cách từ nguồn; Prim/Kruskal tối ưu tổng trọng số toàn cây.",
            "Trọng số đôi một khác nhau là điều kiện đủ để MST duy nhất, không phải điều kiện cần. Trọng số trùng vẫn có thể chỉ có một MST."
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      "id": "q10-1",
      "question": "A tree with n vertices has exactly n-1 edges.",
      "questionVi": "Cây có n đỉnh thì có đúng n−1 cạnh.",
      "answer": true,
      "explanation": "Cây hữu hạn liên thông, không chu trình luôn có n−1 cạnh, với n ≥ 1."
    },
    {
      "id": "q10-2",
      "question": "Between any two vertices in a tree, there are multiple simple paths.",
      "questionVi": "Giữa hai đỉnh bất kỳ của cây có nhiều đường đi không lặp đỉnh.",
      "answer": false,
      "explanation": "Giữa hai đỉnh phân biệt của cây có đúng một đường đi không lặp đỉnh."
    },
    {
      "id": "q10-3",
      "question": "In a full m-ary tree with i internal vertices, the total number of vertices is n = mi + 1.",
      "questionVi": "Cây m-phân đầy đủ có i đỉnh trong thì tổng số đỉnh n = mi + 1.",
      "answer": true,
      "explanation": "Mỗi đỉnh trong có m cạnh tới các con, nên số cạnh là mi = n−1."
    },
    {
      "id": "q10-4",
      "question": "Every binary search tree guarantees O(log n) search time in the worst case.",
      "questionVi": "Mọi cây tìm kiếm nhị phân đều bảo đảm tìm kiếm O(log n) trong trường hợp xấu nhất.",
      "answer": false,
      "explanation": "Cây lệch có thể cao n−1 và cần Θ(n) thời gian. Cần kiểm soát chiều cao O(log n) để bảo đảm cận logarit."
    },
    {
      "id": "q10-5",
      "question": "In a Huffman code with positive character frequencies, a more frequent character cannot have a strictly longer code than a less frequent character.",
      "questionVi": "Trong mã Huffman với tần suất dương, ký tự thường gặp hơn không thể có mã dài hơn nghiêm ngặt so với ký tự ít gặp hơn.",
      "answer": true,
      "explanation": "Huffman tối ưu tổng độ dài có trọng số. Nếu ký tự thường gặp hơn có mã dài hơn, đổi hai mã sẽ giảm chi phí. Hai tần suất khác nhau vẫn có thể nhận mã cùng độ dài."
    },
    {
      "id": "q10-6",
      "question": "Preorder traversal visits the root before its children.",
      "questionVi": "Duyệt tiền thứ tự thăm gốc trước các đỉnh con.",
      "answer": true,
      "explanation": "Quy tắc tiền thứ tự: thăm gốc, sau đó duyệt từng cây con."
    },
    {
      "id": "q10-7",
      "question": "Inorder traversal of a binary search tree gives elements in sorted order.",
      "questionVi": "Duyệt trung thứ tự BST cho các khóa theo thứ tự đã sắp xếp.",
      "answer": true,
      "explanation": "Với các khóa phân biệt: cây con trái < gốc < cây con phải, nên kết quả tăng dần."
    },
    {
      "id": "q10-8",
      "question": "Postfix notation with fixed operator arities requires parentheses to avoid ambiguity.",
      "questionVi": "Ký pháp hậu tố với số toán hạng của từng toán tử đã biết cần ngoặc để tránh nhập nhằng.",
      "answer": false,
      "explanation": "Hậu tố xác định thứ tự tính mà không cần ngoặc khi biết số toán hạng của các toán tử."
    },
    {
      "id": "q10-9",
      "question": "Every finite connected undirected graph has at least one spanning tree.",
      "questionVi": "Mọi đồ thị vô hướng hữu hạn liên thông đều có ít nhất một cây khung.",
      "answer": true,
      "explanation": "Có thể lấy các cạnh khám phá đỉnh mới của DFS hoặc BFS để tạo cây khung."
    },
    {
      "id": "q10-10",
      "question": "Prim's and Kruskal's algorithms always produce the same minimum spanning tree.",
      "questionVi": "Prim và Kruskal luôn tạo đúng cùng một cây khung nhỏ nhất.",
      "answer": false,
      "explanation": "Nếu có nhiều MST, hai thuật toán có thể chọn các cạnh khác nhau; tổng trọng số tối ưu vẫn bằng nhau."
    },
    {
      "id": "q10-11",
      "question": "Sorting n distinct items using binary comparisons requires Ω(n log n) comparisons in the worst case.",
      "questionVi": "Sắp xếp n phần tử phân biệt bằng so sánh nhị phân cần Ω(n log n) phép so sánh ở trường hợp xấu nhất.",
      "answer": true,
      "explanation": "Cây quyết định cần ít nhất n! lá, nên chiều cao ít nhất ⌈log₂(n!)⌉ = Ω(n log n)."
    },
    {
      "id": "q10-12",
      "question": "In a full m-ary tree (m ≥ 2) whose leaves are all at levels h or h−1, the height is h = ⌈logₘ ℓ⌉, where ℓ is the number of leaves.",
      "questionVi": "Với cây m-phân đầy đủ, m ≥ 2, mọi lá ở mức h hoặc h−1, chiều cao h = ⌈logₘ ℓ⌉, với ℓ là số lá.",
      "answer": true,
      "explanation": "Nếu h ≥ 1 thì m^(h−1) < ℓ ≤ mʰ. Trường hợp cây một đỉnh có ℓ = 1, h = 0. Chỉ điều kiện cân bằng chưa đủ."
    },
    {
      "id": "q10-13",
      "question": "Prefix codes ensure that no code is a prefix of another code.",
      "questionVi": "Trong mã tiền tố, không mã nào là tiền tố của mã khác.",
      "answer": true,
      "explanation": "Vì vậy có thể nhận ra ranh giới từng ký tự và giải mã duy nhất."
    },
    {
      "id": "q10-14",
      "question": "A full 4-ary tree can have 80 leaves.",
      "questionVi": "Cây 4-phân đầy đủ có thể có 80 lá.",
      "answer": false,
      "explanation": "ℓ = 3i + 1, nên i = (80−1)/3 = 79/3 không nguyên; không tồn tại cây như vậy."
    },
    {
      "id": "q10-15",
      "question": "Kruskal's algorithm sorts edges by weight before building the MST.",
      "questionVi": "Kruskal sắp xếp cạnh theo trọng số trước khi dựng MST.",
      "answer": true,
      "explanation": "Xét cạnh theo trọng số tăng dần, chỉ thêm cạnh không tạo chu trình."
    },
    {
      "id": "q10-16",
      "question": "Every full binary tree is perfect.",
      "questionVi": "Mọi cây nhị phân đầy đủ đều hoàn hảo.",
      "answer": false,
      "explanation": "Đầy đủ chỉ yêu cầu mỗi đỉnh trong có 2 con; lá có thể khác mức. Hoàn hảo còn yêu cầu mọi lá cùng mức."
    },
    {
      "id": "q10-17",
      "question": "An MST preserves all shortest paths from a chosen source.",
      "questionVi": "MST bảo toàn mọi đường đi ngắn nhất từ một nguồn đã chọn.",
      "answer": false,
      "explanation": "Tam giác AB=2,BC=2,AC=3 có MST AB,BC; khoảng cách A–C trên MST là 4, lớn hơn 3."
    }
  ]
};
