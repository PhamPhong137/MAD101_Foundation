import type { Chapter } from '../../types';

export const chapter4: Chapter = {
  id: 'chapter-4',
  number: 4,
  title: 'Induction and Recursion',
  titleVi: "Quy nạp và đệ quy",
  description: "Phương pháp chứng minh quy nạp và định nghĩa đệ quy. Học ý tưởng → đọc ký hiệu → làm ví dụ → tự kiểm tra.",
  icon: '🔄',
  color: 'from-green-500 to-teal-500',
  topics: [
    {
      id: 'mathematical-induction',
      title: "Quy nạp toán học (Mathematical Induction)",
      content: [
        {
          "type": "text",
          "title": "Hiểu ý tưởng trước",
          "content": "Chứng minh quy nạp giống một dây chuyền: khởi động được và truyền được từ một bước bất kỳ sang bước kế tiếp. Kiểm tra vài số đầu chỉ giúp đoán quy luật, chưa chứng minh cho vô hạn trường hợp."
        },
        {
          "type": "note",
          "title": "Ký hiệu cần đọc được",
          "content": [
            "P(n): phát biểu cần chứng minh; n₀: giá trị bắt đầu; k: số nguyên tùy ý với k≥n₀.",
            "Giả sử P(k) chỉ để suy ra P(k+1); không được giả sử sẵn điều đang cần chứng minh."
          ]
        },
        {
          "type": "text",
          "content": "Quy nạp toán học (Mathematical Induction) là phương pháp chứng minh một tính chất đúng với mọi số nguyên từ một giá trị cơ sở trở đi."
        },
        {
          "type": "theorem",
          "title": "Nguyên lý quy nạp toán học (Mathematical Induction)",
          "content": [
            "Để chứng minh P(n) đúng với mọi số nguyên n ≥ 1:",
            "1. Bước cơ sở (Base Step): chứng minh P(1).",
            "2. Giả thiết quy nạp (Inductive Hypothesis): lấy k ≥ 1 tùy ý và giả sử P(k) đúng.",
            "3. Bước quy nạp (Inductive Step): từ giả thiết P(k), chứng minh P(k + 1).",
            "4. Kết luận: P(n) đúng với mọi số nguyên n ≥ 1."
          ]
        },
        {
          "type": "note",
          "title": "💡 Điểm cần nhớ",
          "content": "Hình dung các quân domino: quân đầu đổ tương ứng bước cơ sở; mỗi quân đổ kéo theo quân kế tiếp đổ tương ứng bước quy nạp. Hai điều này bảo đảm mọi quân lần lượt đổ."
        },
        {
          "type": "example",
          "title": "Ví dụ 1: Chứng minh công thức tổng bình phương",
          "content": [
            "1. Bước cơ sở — n = 1\nVế trái = 1² = 1.\nVế phải = 1 × 2 × 3 / 6 = 1.",
            "2. Giả thiết quy nạp — n = k\n1² + 2² + … + k² = k(k+1)(2k+1)/6.",
            "3. Bước quy nạp — n = k+1\n1² + 2² + … + k² + (k+1)²\n= k(k+1)(2k+1)/6 + (k+1)²\n= (k+1)[k(2k+1) + 6(k+1)]/6\n= (k+1)(2k² + 7k + 6)/6\n= (k+1)(k+2)(2k+3)/6.",
            "4. Kết luận\nBiểu thức cuối chính là công thức với n = k+1.\nTheo quy nạp, công thức đúng với mọi số nguyên n ≥ 1."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ 2: Chứng minh n³ − n chia hết cho 6 với mọi n ≥ 1",
          "content": [
            "1. Bước cơ sở — n = 1\n1³ − 1 = 0, chia hết cho 6.",
            "2. Giả thiết quy nạp\nGiả sử k³ − k chia hết cho 6.",
            "3. Bước quy nạp\n(k+1)³ − (k+1)\n= k³ + 3k² + 3k + 1 − k − 1\n= (k³ − k) + 3k(k+1).\nk(k+1) là tích hai số nguyên liên tiếp nên chẵn.\nDo đó 3k(k+1) chia hết cho 6; k³ − k cũng chia hết cho 6 theo giả thiết.",
            "4. Kết luận\n(k+1)³ − (k+1) chia hết cho 6.\nTheo quy nạp, kết quả đúng với mọi n ≥ 1."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ 3: Chứng minh 2ⁿ > n² với mọi số nguyên n > 4",
          "content": [
            "1. Bước cơ sở — n = 5\n2⁵ = 32 > 25 = 5².",
            "2. Giả thiết quy nạp\nGiả sử 2ᵏ > k² với một số nguyên k ≥ 5.",
            "3. Bước quy nạp\n2^(k+1) = 2 × 2ᵏ > 2k².\n2k² − (k+1)² = k² − 2k − 1\n= (k−1)² − 2 ≥ 16 − 2 = 14 > 0.\nSuy ra 2^(k+1) > 2k² > (k+1)².",
            "4. Kết luận\nTheo quy nạp, 2ⁿ > n² với mọi số nguyên n > 4."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ 4: Lát bàn cờ bằng miếng chữ L",
          "content": [
            "Mục tiêu\nLát bàn cờ 2ⁿ × 2ⁿ bị bỏ một ô bằng các miếng chữ L gồm 3 ô.",
            "1. Bước cơ sở — n = 1\nBàn cờ 2 × 2 bỏ một ô còn đúng 3 ô hình chữ L.\nDùng một miếng để lát kín.",
            "2. Giả thiết quy nạp\nMọi bàn cờ 2ᵏ × 2ᵏ bị bỏ một ô đều lát được.",
            "3. Bước quy nạp — Bàn cờ 2^(k+1) × 2^(k+1)\nChia bàn cờ thành 4 phần, mỗi phần có kích thước 2ᵏ × 2ᵏ.\nMột phần chứa ô đã bỏ. Đặt một miếng chữ L ở tâm, phủ một ô của mỗi phần còn lại.\nMỗi phần lúc này có đúng một ô bị bỏ hoặc đã được phủ.\nÁp dụng giả thiết quy nạp cho cả 4 phần.",
            "4. Kết luận\nLát được bàn cờ lớn; mệnh đề đúng với mọi n ≥ 1."
          ]
        },
        {
          "type": "image",
          "title": "Lát bàn cờ — Vì sao đặt một miếng L ở tâm?",
          "imageSrc": "/images/chapter4/checkerboard.svg",
          "content": "Ô tối là ô bị bỏ. Miếng L xanh phủ một ô của mỗi phần còn lại, giúp cả bốn phần đều có đúng một ô không cần lát. Sau đó áp dụng giả thiết quy nạp cho từng phần."
        },
        {
          "type": "note",
          "title": "Ba lỗi quy nạp thường gặp",
          "content": [
            "Thiếu bước cơ sở: P(k)⇒P(k+1) đúng không bảo đảm có P(n₀) để bắt đầu.",
            "Chỉ tính P(1),P(2),P(3): nhiều ví dụ chưa thay thế bước quy nạp với k tùy ý.",
            "Bắt đầu sai miền: chứng minh 2ⁿ>n² phải bắt đầu n=5; không lấy n=1 rồi kết luận cho mọi n."
          ]
        }
      ]
    },
    {
      id: 'strong-induction',
      title: "Quy nạp mạnh và tính sắp thứ tự tốt (Strong Induction and Well-Ordering)",
      content: [
        {
          type: 'theorem',
          title: "Nguyên lý quy nạp mạnh (Strong Induction)",
          content: [
            "Để chứng minh P(n) đúng với mọi số nguyên n ≥ 1:",
            "1. Chứng minh bước cơ sở P(1); một số bài cần nhiều trường hợp cơ sở.",
            "2. Lấy k ≥ 1 tùy ý, giả sử tất cả P(1), P(2), …, P(k) đều đúng.",
            "3. Dùng giả thiết đó chứng minh P(k + 1).",
            "4. Kết luận P(n) đúng với mọi số nguyên n ≥ 1."
          ]
        },
        {
          type: 'note',
          title: "🔍 Phân biệt quy nạp mạnh và quy nạp thông thường",
          content: [
            "Quy nạp thông thường: giả sử P(k) để suy ra P(k + 1).",
            "Quy nạp mạnh: giả sử đồng thời P(1), …, P(k) để suy ra P(k + 1).",
            "Quy nạp mạnh tiện khi bước sau cần dùng nhiều trường hợp trước; hai nguyên lý có sức mạnh chứng minh tương đương."
          ]
        },
        {
          type: 'example',
          title: "Ví dụ 1: Phân tích nguyên tố (Prime Factorization) — Chứng minh tồn tại",
          content: [
            "Mục tiêu\nMọi số nguyên n > 1 đều biểu diễn được thành tích các số nguyên tố.",
            "1. Bước cơ sở — n = 2\n2 là số nguyên tố, nên tự nó là một tích gồm một thừa số nguyên tố.",
            "2. Giả thiết quy nạp mạnh\nMọi số nguyên từ 2 đến k đều viết được thành tích các số nguyên tố.",
            "3. Bước quy nạp — Xét k+1\nNếu k+1 là số nguyên tố: kết quả đúng ngay.\nNếu k+1 là hợp số: k+1 = a × b với 2 ≤ a, b ≤ k.\nTheo giả thiết, a và b đều là tích các số nguyên tố.\nGhép hai tích lại, ta có biểu diễn của k+1.",
            "4. Kết luận\nTheo quy nạp mạnh, mọi n ≥ 2 đều có phân tích thành tích các số nguyên tố.\nVí dụ này chỉ chứng minh phần tồn tại; tính duy nhất của phân tích cần một chứng minh riêng."
          ]
        },
        {
          type: 'example',
          title: "Ví dụ 2: Bài toán tem bưu phí",
          content: [
            "Mục tiêu\nTạo mọi mức bưu phí nguyên từ 12¢ trở lên chỉ bằng tem 4¢ và 5¢.",
            "1. Các trường hợp cơ sở — Bốn mức đầu tiên\n12¢ = 3 × 4¢\n13¢ = 2 × 4¢ + 1 × 5¢\n14¢ = 1 × 4¢ + 2 × 5¢\n15¢ = 3 × 5¢",
            "2. Giả thiết quy nạp mạnh\nMọi mức từ 12¢ đến k¢ đều tạo được, với k ≥ 15.",
            "3. Bước quy nạp — Mức (k+1)¢\n12 ≤ k+1−4 = k−3 ≤ k.\nTheo giả thiết, tạo được mức (k−3)¢.\nThêm một tem 4¢ để được (k+1)¢.",
            "4. Kết luận\nTheo quy nạp mạnh, mọi mức nguyên từ 12¢ trở lên đều tạo được."
          ]
        },
        {
          type: 'theorem',
          title: "Tính sắp thứ tự tốt (Well-Ordering Property)",
          content: "Mọi tập con không rỗng của tập số nguyên không âm đều có phần tử nhỏ nhất."
        },
        {
          type: 'note',
          title: "📘 Mối liên hệ",
          content: "Trên tập số nguyên không âm, nguyên lý quy nạp toán học, quy nạp mạnh và tính sắp thứ tự tốt là các nguyên lý tương đương."
        }
      ]
    },
    {
      id: 'recursive-definitions',
      title: "Định nghĩa đệ quy và quy nạp cấu trúc (Recursive Definitions and Structural Induction)",
      content: [
        {
          type: 'text',
          content: "Định nghĩa đệ quy (Recursive Definition) xác định các đối tượng cơ sở và quy tắc tạo đối tượng mới từ các đối tượng đã có."
        },
        {
          type: 'example',
          title: "Dãy Fibonacci (Fibonacci Sequence)",
          content: [
            "1. Các trường hợp cơ sở — Giá trị ban đầu\nF₀ = 0, F₁ = 1.",
            "2. Bước đệ quy — Công thức đệ quy\nFₙ = Fₙ₋₁ + Fₙ₋₂, với n ≥ 2.",
            "3. Các số hạng đầu\n0, 1, 1, 2, 3, 5, 8, 13, 21, 34, …"
          ]
        },
        {
          type: 'example',
          title: "Ví dụ 1: Tìm công thức số hạng thứ n",
          content: [
            "(a) x₁ = 5; xₙ = 3xₙ₋₁ (n ≥ 2)\nCác số hạng: 5, 15, 45, …\nMỗi bước nhân 3 → xₙ = 5 × 3^(n−1), n ≥ 1.",
            "(b) x₀ = 2; xₙ = xₙ₋₁ + 1 (n ≥ 1)\nCác số hạng: 2, 3, 4, …\nMỗi bước cộng 1 → xₙ = n + 2, n ≥ 0."
          ]
        },
        {
          type: 'example',
          title: "Ví dụ 2: Viết định nghĩa đệ quy",
          content: [
            "(a) xₙ = 7 × 5^(n+1), n ≥ 1\nCơ sở: x₁ = 7 × 5² = 175.\nĐệ quy: xₙ = 5xₙ₋₁, n ≥ 2.",
            "(b) xₙ = n!, n ≥ 1\nCơ sở: x₁ = 1.\nĐệ quy: xₙ = n × xₙ₋₁, n ≥ 2.",
            "(c) xₙ = (−1)ⁿ, n ≥ 1\nCơ sở: x₁ = −1.\nĐệ quy: xₙ = −xₙ₋₁, n ≥ 2.",
            "(d) xₙ = 2n − 6, n ≥ 1\nCơ sở: x₁ = −4.\nĐệ quy: xₙ = xₙ₋₁ + 2, n ≥ 2."
          ]
        },
        {
          type: 'theorem',
          title: "Tập hợp được định nghĩa đệ quy (Recursively Defined Sets)",
          content: [
            "Một định nghĩa tập hợp bằng đệ quy gồm:",
            "Bước cơ sở: chỉ ra các phần tử ban đầu.",
            "Bước đệ quy: quy tắc tạo phần tử mới từ các phần tử đã có.",
            "Điều kiện đóng: chỉ những phần tử sinh ra sau hữu hạn lần áp dụng các quy tắc trên mới thuộc tập hợp."
          ]
        },
        {
          type: 'example',
          title: "Ví dụ: Xây dựng tập S",
          content: [
            "1. Bước cơ sở\n3 ∈ S.",
            "2. Bước đệ quy\nNếu x, y ∈ S thì x + y ∈ S. Chỉ các phần tử sinh từ các quy tắc này thuộc S.",
            "3. Kết quả\nS = {3, 6, 9, 12, …} = {3k ∣ k ≥ 1}.\nCộng hai bội dương của 3 vẫn là bội dương của 3; cộng thêm 3 liên tiếp sinh được mọi bội dương."
          ]
        },
        {
          type: 'example',
          title: "Ví dụ: Các số nguyên dương không chia hết cho 3",
          content: [
            "1. Bước cơ sở\n1, 2 ∈ S.",
            "2. Bước đệ quy\nNếu n ∈ S thì n + 3 ∈ S. Chỉ các phần tử sinh từ các quy tắc này thuộc S.",
            "3. Kết quả\nS = {1, 2, 4, 5, 7, 8, 10, 11, …}.\nTừ 1 sinh các số dư 1 khi chia 3; từ 2 sinh các số dư 2 khi chia 3."
          ]
        },
        {
          type: 'example',
          title: "Ví dụ: Cây nhị phân đầy đủ (Full Binary Trees)",
          content: [
            "Trường hợp cơ sở\nMột đỉnh đơn lẻ là một cây nhị phân đầy đủ.",
            "Bước đệ quy\nVới hai cây nhị phân đầy đủ T₁ và T₂, tạo cây T = T₁·T₂ bằng cách thêm gốc mới r.\nT₁ là cây con trái; T₂ là cây con phải."
          ]
        },
        {
          type: 'example',
          title: "Định nghĩa đệ quy cho cây nhị phân đầy đủ",
          content: [
            "(a) Các lá (Leaves) của cây nhị phân đầy đủ\nCơ sở: Cây chỉ có một đỉnh thì đỉnh đó là một lá.\nĐệ quy: Leaves(T₁·T₂) = Leaves(T₁) ∪ Leaves(T₂).",
            "(b) Chiều cao (Height) của cây\nCơ sở: h(cây một đỉnh) = 0.\nĐệ quy: h(T₁·T₂) = 1 + max(h(T₁), h(T₂))."
          ]
        },
        {
          type: 'theorem',
          title: "Quy nạp cấu trúc (Structural Induction)",
          content: [
            'Để chứng minh tính chất P cho mọi phần tử của một tập được định nghĩa đệ quy:',
            "1. Bước cơ sở: Chứng minh P đúng với các phần tử cơ sở.",
            "2. Bước đệ quy: Giả sử P đúng với các phần tử dùng để xây dựng phần tử mới; chứng minh P cũng đúng với phần tử mới."
          ]
        },
        {
          type: 'example',
          title: "Ví dụ: Chứng minh n(T) = 2ℓ(T) − 1 cho cây nhị phân đầy đủ",
          content: [
            "Mục tiêu: n(T) = 2ℓ(T) − 1\nn(T): số đỉnh; ℓ(T): số lá. Ký hiệu ℓ là chữ “l”, không phải số 1.",
            "1. Bước cơ sở — Cây một đỉnh\nn(T) = 1, ℓ(T) = 1.\n2ℓ(T) − 1 = 2 × 1 − 1 = 1 = n(T).",
            "2. Giả thiết quy nạp\nn(T₁) = 2ℓ(T₁) − 1.\nn(T₂) = 2ℓ(T₂) − 1.",
            "3. Ghép cây T = T₁·T₂\nn(T) = n(T₁) + n(T₂) + 1 (thêm một gốc mới).\nℓ(T) = ℓ(T₁) + ℓ(T₂).",
            "4. Thay giả thiết và kết luận\nn(T) = [2ℓ(T₁) − 1] + [2ℓ(T₂) − 1] + 1\n= 2[ℓ(T₁) + ℓ(T₂)] − 1\n= 2ℓ(T) − 1."
          ]
        },
        {
          type: 'example',
          title: "Ví dụ: Chứng minh n(T) ≤ 2^(h(T)+1) − 1 cho cây nhị phân đầy đủ",
          content: [
            "Mục tiêu: n(T) ≤ 2^(h(T)+1) − 1\nn(T): số đỉnh; h(T): chiều cao.",
            "1. Bước cơ sở — Cây một đỉnh\nn(T) = 1, h(T) = 0.\n1 ≤ 2¹ − 1 = 1.",
            "2. Giả thiết quy nạp\nBất đẳng thức đúng cho cả hai cây con T₁ và T₂.",
            "3. Ghép cây T = T₁·T₂\nĐặt H = max(h(T₁), h(T₂)), suy ra h(T) = H + 1.\nn(T) = n(T₁) + n(T₂) + 1\n≤ [2^(h(T₁)+1) − 1] + [2^(h(T₂)+1) − 1] + 1\n≤ 2 × 2^(H+1) − 1\n= 2^(h(T)+1) − 1."
          ]
        }
      ]
    },
    {
      id: 'recursive-algorithms',
      title: "Thuật toán đệ quy (Recursive Algorithms)",
      content: [
        {
          "type": "text",
          "content": "Thuật toán đệ quy (Recursive Algorithm) giải bài toán bằng cách gọi lại chính nó trên những bài toán cùng dạng nhỏ hơn, tiến đến trường hợp cơ sở."
        },
        {
          "type": "table",
          "title": "Lần theo lời gọi factorial(3)",
          "content": {
            "headers": [
              "Giai đoạn",
              "Trạng thái",
              "Giá trị"
            ],
            "rows": [
              [
                "Gọi xuống",
                "factorial(3) cần 3×factorial(2)",
                "Chưa biết"
              ],
              [
                "Gọi xuống",
                "factorial(2) cần 2×factorial(1)",
                "Chưa biết"
              ],
              [
                "Gọi xuống",
                "factorial(1) cần 1×factorial(0)",
                "Chưa biết"
              ],
              [
                "Cơ sở",
                "factorial(0)",
                "1"
              ],
              [
                "Trả lên",
                "factorial(1), factorial(2), factorial(3)",
                "1, 2, 6"
              ]
            ]
          }
        },
        {
          "type": "example",
          "title": "Ví dụ 1: Tính 5ⁿ",
          "content": "Procedure power(n: non-negative integer)\n  if n = 0 then\n    return 1\n  else\n    return power(n-1) × 5\n\nCơ sở: n = 0 → trả về 1.\nĐệ quy: power(n) = 5 × power(n−1); mỗi lần gọi giảm n đi 1."
        },
        {
          "type": "example",
          "title": "Ví dụ 2: Tính n!",
          "content": "Procedure factorial(n: non-negative integer)\n  if n = 0 then\n    return 1\n  else\n    return n × factorial(n-1)\n\nCơ sở: 0! = 1.\nĐệ quy: n! = n × (n−1)!; mỗi lần gọi giảm n đi 1."
        },
        {
          "type": "example",
          "title": "Ví dụ 3: Ước chung lớn nhất (GCD)",
          "content": "Procedure gcd(a, b: non-negative integers)\n  if b = 0 then\n    return a\n  else\n    return gcd(b, a mod b)\n\nCơ sở: b = 0 → trả về a.\nĐệ quy: gcd(a,b) = gcd(b, a mod b). Số dư nhỏ hơn b nên thuật toán tiến đến điều kiện dừng.\n\nDựa trên thuật toán Euclid; a, b là số nguyên không âm, không đồng thời bằng 0."
        },
        {
          "type": "example",
          "title": "Ví dụ 4: Tìm kiếm tuyến tính đệ quy (Recursive Linear Search)",
          "content": "Procedure linear_search(x, list, i, n)\n  if i > n then\n    return -1  // không tìm thấy\n  else if list[i] = x then\n    return i   // tìm thấy tại vị trí i\n  else\n    return linear_search(x, list, i+1, n)\n\nCơ sở: i > n → không tìm thấy; list[i] = x → trả về vị trí i.\nĐệ quy: Chuyển sang i+1 để tìm trong phần danh sách còn lại."
        },
        {
          "type": "example",
          "title": "Ví dụ 5: Tìm kiếm nhị phân đệ quy (Recursive Binary Search)",
          "content": "Procedure binary_search(x, list, left, right)\n  if left > right then\n    return -1  // không tìm thấy\n  else\n    mid := ⌊(left + right)/2⌋\n    if x = list[mid] then\n      return mid\n    else if x < list[mid] then\n      return binary_search(x, list, left, mid-1)\n    else\n      return binary_search(x, list, mid+1, right)\n\nĐiều kiện: Danh sách đã sắp xếp tăng dần.\nCơ sở: left > right → không tìm thấy; x = list[mid] → trả về mid.\nĐệ quy: Chỉ tìm trong nửa trái hoặc nửa phải phù hợp."
        },
        {
          "type": "theorem",
          "title": "Đệ quy và vòng lặp (Recursion and Iteration)",
          "content": "Đệ quy và vòng lặp thường giải được cùng bài toán. Hiệu suất phụ thuộc vào thuật toán cụ thể, số lần tính lặp và bộ nhớ dùng cho lời gọi hàm."
        },
        {
          "type": "table",
          "title": "Fibonacci: So sánh đệ quy và vòng lặp",
          "content": {
            "headers": [
              "Cách làm",
              "Thuật toán",
              "Thời gian theo mô hình phép toán số học đơn vị"
            ],
            "rows": [
              [
                "Đệ quy trực tiếp, không ghi nhớ",
                "F₀ = 0, F₁ = 1; Fib(n) = Fib(n−1) + Fib(n−2) với n ≥ 2",
                "O(2ⁿ), tăng theo hàm mũ"
              ],
              [
                "Vòng lặp",
                "Cập nhật cặp số hạng liên tiếp từ F₀, F₁",
                "Θ(n) với n ≥ 1, tuyến tính"
              ]
            ]
          }
        },
        {
          "type": "example",
          "title": "Tính Fibonacci bằng vòng lặp (Iterative Fibonacci)",
          "content": "Procedure iterative_fib(n)\n  if n = 0 then return 0\n  else\n    x := 0\n    y := 1\n    for i := 1 to n-1 do\n      z := x + y\n      x := y\n      y := z\n    return y\n\nKhởi tạo x = F₀, y = F₁. Mỗi vòng lặp cập nhật sang cặp số Fibonacci tiếp theo.\n\nVới n ≥ 1: có n−1 phép cộng; thời gian Θ(n) theo mô hình phép toán số học đơn vị."
        },
        {
          "type": "example",
          "title": "Fibonacci đệ quy trực tiếp — Tính lặp nhiều lần",
          "content": "Procedure fib(n)\n  if n = 0 then return 0\n  else if n = 1 then return 1\n  else\n    return fib(n-1) + fib(n-2)\n\nCơ sở: F₀ = 0, F₁ = 1.\nĐệ quy: Fₙ = Fₙ₋₁ + Fₙ₋₂; nhiều lời gọi tính lại cùng số hạng.\n\nThời gian O(2ⁿ), tăng theo hàm mũ do tính lại các bài toán con."
        },
        {
          "type": "image",
          "title": "Cây lời gọi F₄ — Các phép tính bị lặp",
          "imageSrc": "/images/chapter4/recursion-tree.svg",
          "content": "Fₖ ký hiệu fib(k). Hai nút F₂ tô đỏ là cùng một bài toán bị tính lại. Với n lớn, số lời gọi tăng nhanh; ghi nhớ kết quả hoặc dùng vòng lặp sẽ tránh tính lặp."
        },
        {
          "type": "note",
          "title": "⚠️ Lưu ý về hiệu suất",
          "content": "Fibonacci đệ quy trực tiếp tính lại nhiều số hạng. Có thể dùng vòng lặp hoặc ghi nhớ kết quả (Memoization) để tránh lặp; đệ quy tự nó không đồng nghĩa với kém hiệu quả."
        },
        {
          "type": "theorem",
          "title": "Sắp xếp trộn (Merge Sort)",
          "content": "Sắp xếp trộn (Merge Sort) dùng chia để trị: chia danh sách, sắp xếp đệ quy từng phần, rồi trộn các phần đã sắp xếp."
        },
        {
          "type": "example",
          "title": "Mã giả sắp xếp trộn (Merge Sort)",
          "content": "Procedure mergesort(L = a₁, a₂, ..., aₙ)\n  if n > 1 then\n    m := ⌊n/2⌋\n    L₁ := a₁, a₂, ..., aₘ\n    L₂ := aₘ₊₁, aₘ₊₂, ..., aₙ\n    L := merge(mergesort(L₁), mergesort(L₂))\n  return L\n\nCơ sở: Danh sách có 0 hoặc 1 phần tử thì đã được sắp xếp.\nĐệ quy: Chia đôi → sắp xếp đệ quy từng nửa → trộn hai nửa đã sắp xếp."
        },
        {
          "type": "theorem",
          "title": "Độ phức tạp của sắp xếp trộn",
          "content": "Sắp xếp trộn cần O(n log n) phép so sánh; cận chặt thời gian trường hợp xấu nhất là Θ(n log n), theo mô hình phép toán cơ bản đơn vị."
        },
        {
          "type": "note",
          "title": "🚀 Hiệu suất",
          "content": "Với n lớn, bậc tăng trưởng n log n thấp hơn n². Vì vậy sắp xếp trộn có thời gian xấu nhất tốt hơn sắp xếp nổi bọt, nhưng việc chọn thuật toán còn phụ thuộc dữ liệu và bộ nhớ."
        },
        {
          "type": "note",
          "title": "Chứng minh thuật toán đệ quy đúng và dừng",
          "content": [
            "Đúng ở trường hợp cơ sở; giả sử lời gọi nhỏ hơn trả đúng, suy ra lời gọi hiện tại trả đúng. Đây là quy nạp trên kích thước bài toán.",
            "Để dừng, phải chỉ ra đại lượng nguyên không âm giảm sau mỗi lời gọi. Có base case nhưng không tiến về base case vẫn có thể lặp vô hạn.",
            "factorial(n) có n+1 khung gọi từ n tới 0, nên dùng Θ(n) bộ nhớ ngăn xếp khi không tối ưu lời gọi."
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      "id": "q4-1",
      "question": "Mathematical induction requires proving a base case and an inductive step.",
      "questionVi": "Chứng minh quy nạp cần bước cơ sở và bước quy nạp.",
      "answer": true,
      "explanation": "Bước cơ sở khởi đầu chuỗi suy luận; bước quy nạp chuyển từ k sang k + 1."
    },
    {
      "id": "q4-2",
      "question": "In the inductive step, we assume P(k+1) is true and prove P(k) is true.",
      "questionVi": "Trong bước quy nạp, giả sử P(k+1) rồi chứng minh P(k).",
      "answer": false,
      "explanation": "Hướng đúng là giả sử P(k), sau đó chứng minh P(k + 1)."
    },
    {
      "id": "q4-3",
      "question": "Strong induction assumes only P(k) is true, just like regular induction.",
      "questionVi": "Quy nạp mạnh chỉ giả sử P(k), giống quy nạp thông thường.",
      "answer": false,
      "explanation": "Quy nạp mạnh giả sử đồng thời tất cả các trường hợp từ cơ sở đến k."
    },
    {
      "id": "q4-4",
      "question": "The sum 1² + 2² + ... + n² equals n(n+1)(2n+1)/6.",
      "questionVi": "1² + 2² + … + n² = n(n+1)(2n+1)/6.",
      "answer": true,
      "explanation": "Công thức đúng với n nguyên dương, có thể chứng minh bằng quy nạp."
    },
    {
      "id": "q4-5",
      "question": "Every integer greater than 1 can be written as a product of primes.",
      "questionVi": "Mọi số nguyên lớn hơn 1 đều viết được thành tích các số nguyên tố.",
      "answer": true,
      "explanation": "Quy nạp mạnh chứng minh phần tồn tại của phân tích nguyên tố. Tính duy nhất cần lập luận riêng."
    },
    {
      "id": "q4-6",
      "question": "The Well-Ordering Property states that every set of integers has a least element.",
      "questionVi": "Mọi tập hợp số nguyên đều có phần tử nhỏ nhất.",
      "answer": false,
      "explanation": "Cần tập không rỗng và gồm các số nguyên không âm. ℤ không có phần tử nhỏ nhất."
    },
    {
      "id": "q4-7",
      "question": "The Fibonacci sequence can be defined by F₀ = 0, F₁ = 1 and Fₙ = Fₙ₋₁ + Fₙ₋₂ for n ≥ 2.",
      "questionVi": "Dãy Fibonacci được định nghĩa bởi F₀ = 0, F₁ = 1 và Fₙ = Fₙ₋₁ + Fₙ₋₂ với n ≥ 2.",
      "answer": true,
      "explanation": "Hai giá trị cơ sở và công thức truy hồi xác định duy nhất dãy."
    },
    {
      "id": "q4-8",
      "question": "A recursive definition must have both a base case and a recursive step.",
      "questionVi": "Định nghĩa đệ quy cần trường hợp cơ sở và quy tắc đệ quy.",
      "answer": true,
      "explanation": "Cơ sở cung cấp đối tượng ban đầu; quy tắc tạo đối tượng mới từ các đối tượng đã có."
    },
    {
      "id": "q4-9",
      "question": "Structural induction is used to prove properties of recursively defined structures.",
      "questionVi": "Quy nạp cấu trúc dùng để chứng minh tính chất của các cấu trúc được định nghĩa đệ quy.",
      "answer": true,
      "explanation": "Chứng minh ở cấu trúc cơ sở, rồi chứng minh tính chất được bảo toàn qua các quy tắc xây dựng."
    },
    {
      "id": "q4-10",
      "question": "For a full binary tree T, n(T) = 2ℓ(T) − 1, where n = vertices and ℓ = leaves.",
      "questionVi": "Với cây nhị phân đầy đủ T, n(T) = 2ℓ(T) − 1; n là số đỉnh, ℓ là số lá.",
      "answer": true,
      "explanation": "Công thức đúng khi mỗi đỉnh trong có đúng hai con; có thể chứng minh bằng quy nạp cấu trúc."
    },
    {
      "id": "q4-11",
      "question": "A recursive algorithm always has better time complexity than an iterative one.",
      "questionVi": "Thuật toán đệ quy luôn có độ phức tạp thời gian tốt hơn thuật toán dùng vòng lặp.",
      "answer": false,
      "explanation": "Không có quy tắc “luôn”. Fibonacci đệ quy trực tiếp tính lặp, còn vòng lặp tránh được việc này."
    },
    {
      "id": "q4-12",
      "question": "The recursive Fibonacci algorithm is more efficient than the iterative version.",
      "questionVi": "Fibonacci đệ quy trực tiếp hiệu quả hơn phiên bản dùng vòng lặp.",
      "answer": false,
      "explanation": "Phiên bản trực tiếp không ghi nhớ có thời gian hàm mũ, trong khi vòng lặp có Θ(n) phép toán số học."
    },
    {
      "id": "q4-13",
      "question": "Merge sort uses a divide-and-conquer recursive approach.",
      "questionVi": "Sắp xếp trộn dùng phương pháp chia để trị và đệ quy.",
      "answer": true,
      "explanation": "Chia đôi danh sách, sắp xếp từng nửa rồi trộn lại."
    },
    {
      "id": "q4-14",
      "question": "Merge sort has time complexity O(n log n).",
      "questionVi": "Sắp xếp trộn có thời gian O(n log n).",
      "answer": true,
      "explanation": "Mỗi tầng trộn làm O(n) công việc, có O(log n) tầng."
    },
    {
      "id": "q4-15",
      "question": "Binary search can be implemented recursively.",
      "questionVi": "Có thể cài đặt tìm kiếm nhị phân bằng đệ quy.",
      "answer": true,
      "explanation": "Trên mảng đã sắp xếp, mỗi lời gọi tìm tiếp trong nửa phù hợp và dừng khi tìm thấy hoặc khoảng tìm kiếm rỗng."
    },
    {
      "id": "q4-16",
      "question": "In strong induction, the base case is not necessary.",
      "questionVi": "Quy nạp mạnh không cần bước cơ sở.",
      "answer": false,
      "explanation": "Vẫn cần một hoặc nhiều trường hợp cơ sở để khởi đầu chứng minh."
    },
    {
      "id": "q4-17",
      "question": "The Euclidean algorithm can be implemented recursively using gcd(a,b) = gcd(b, a mod b) for b > 0 and gcd(a,0) = a.",
      "questionVi": "Có thể viết Euclid đệ quy bằng gcd(a,b) = gcd(b, a mod b) khi b > 0 và gcd(a,0) = a.",
      "answer": true,
      "explanation": "Với a, b không âm và không đồng thời bằng 0, số dư giảm cho đến điều kiện dừng b = 0."
    },
    {
      "id": "q4-18",
      "question": "For every integer n ≥ 1, any 2ⁿ × 2ⁿ checkerboard with one square removed can be tiled by L-shaped triominoes.",
      "questionVi": "Với mọi số nguyên n ≥ 1, bàn cờ 2ⁿ × 2ⁿ bỏ một ô bất kỳ đều lát được bằng các miếng chữ L gồm 3 ô.",
      "answer": true,
      "explanation": "Chia thành bốn phần, đặt một miếng L ở tâm rồi áp dụng giả thiết quy nạp cho từng phần."
    },
    {
      "id": "q4-19",
      "question": "For every integer n > 4, we have 2ⁿ > n².",
      "questionVi": "Với mọi số nguyên n > 4, ta có 2ⁿ > n².",
      "answer": true,
      "explanation": "Bắt đầu ở n = 5 và dùng bước quy nạp. Điều kiện n nguyên là cần thiết cho phát biểu này."
    },
    {
      "id": "q4-20",
      "question": "n³ - n is divisible by 6 for all positive integers n.",
      "questionVi": "n³ − n chia hết cho 6 với mọi số nguyên dương n.",
      "answer": true,
      "explanation": "n³ − n = (n−1)n(n+1), tích ba số nguyên liên tiếp nên chia hết cho cả 2 và 3."
    },
    {
      "id": "q4-21",
      "question": "Checking P(1), P(2), and P(3) proves P(n) for every positive integer n.",
      "questionVi": "Kiểm tra P(1), P(2), P(3) đủ chứng minh P(n) cho mọi n nguyên dương.",
      "answer": false,
      "explanation": "Cần bước quy nạp cho k tùy ý; một quy luật có thể đúng vài giá trị đầu rồi sai."
    },
    {
      "id": "q4-22",
      "question": "A base case alone guarantees termination of a recursive algorithm.",
      "questionVi": "Chỉ cần có trường hợp cơ sở là thuật toán đệ quy chắc chắn dừng.",
      "answer": false,
      "explanation": "Lời gọi phải tiến về trường hợp cơ sở theo một đại lượng giảm, ví dụ n−1 với n không âm."
    }
  ]
};
