import type { Chapter } from '../../types';

export const chapter3: Chapter = {
  id: 'chapter-3',
  number: 3,
  title: 'Algorithms, the Integers',
  titleVi: "Thuật toán và số nguyên",
  description: "Phân tích thuật toán, Big-O, và lý thuyết số. Học ý tưởng → đọc ký hiệu → làm ví dụ → tự kiểm tra.",
  icon: '⚡',
  color: 'from-orange-500 to-red-500',
  topics: [
    {
      "id": "algorithms",
      "title": "Thuật toán (Algorithms)",
      "content": [
        {
          "type": "text",
          "title": "Hiểu ý tưởng trước",
          "content": "Một thuật toán phải nói rõ nhận gì, làm gì và khi nào dừng. Khi ôn thi, nên chạy tay trên một đầu vào nhỏ trước khi học độ phức tạp."
        },
        {
          "type": "note",
          "title": "Ký hiệu cần đọc được",
          "content": [
            "aᵢ: phần tử thứ i, chỉ số trong mã giả bắt đầu từ 1; n: số phần tử.",
            "“:=” là gán; “return” trả kết quả; “swap” đổi chỗ hai phần tử; “mod” lấy số dư."
          ]
        },
        {
          "type": "text",
          "content": "Thuật toán (Algorithm) là một dãy hữu hạn các chỉ dẫn chính xác để thực hiện phép tính hoặc giải một lớp bài toán."
        },
        {
          "type": "theorem",
          "title": "Các tính chất của thuật toán",
          "content": [
            "Đầu vào (Input): các giá trị thuộc miền dữ liệu xác định.",
            "Đầu ra (Output): kết quả tương ứng với đầu vào.",
            "Tính xác định (Definiteness): từng bước được mô tả chính xác.",
            "Tính đúng đắn (Correctness): cho kết quả đúng với mọi đầu vào hợp lệ.",
            "Tính hữu hạn (Finiteness): kết thúc sau hữu hạn bước với mỗi đầu vào hợp lệ.",
            "Tính thực hiện được (Effectiveness): mỗi bước cơ bản có thể thực hiện chính xác trong thời gian hữu hạn.",
            "Tính tổng quát (Generality): áp dụng cho mọi đầu vào của lớp bài toán đã xác định."
          ]
        },
        {
          "type": "example",
          "title": "Tìm phần tử lớn nhất (Finding Maximum)",
          "content": [
            "Procedure Max(a₁, a₂, ..., aₙ: integers)\n  max := a₁\n  for i := 2 to n\n    if max < aᵢ then max := aᵢ\n  return max\n\nSo sánh khóa: n−1 lần (max < aᵢ).\nKiểm tra vòng lặp: n lần, gồm lần cuối không thỏa điều kiện.\nTổng phép so sánh theo mô hình này: 2n−1; thời gian Θ(n), với n ≥ 1."
          ]
        },
        {
          "type": "example",
          "title": "Tìm kiếm tuyến tính (Linear Search)",
          "content": [
            "Procedure LinearSearch(a₁, ..., aₙ: distinct integers, x: integer)\n  i := 1\n  while (i ≤ n) and (x ≠ aᵢ)\n    i := i + 1\n  if i ≤ n then location := i\n  else location := 0\n\nĐộ phức tạp xấu nhất: Θ(n), khi không tìm thấy x hoặc x ở cuối. Điều kiện and được đánh giá đoản mạch để không truy cập ngoài mảng."
          ]
        },
        {
          "type": "example",
          "title": "Tìm kiếm nhị phân (Binary Search)",
          "content": [
            "Procedure BinarySearch(a₁ < a₂ < ... < aₙ, x: integers)\n  i := 1, j := n\n  while (i < j)\n    m := ⌊(i + j)/2⌋\n    if x > aₘ then i := m + 1\n    else j := m\n  if x = aᵢ then location := i\n  else location := 0\n\nĐiều kiện: mảng tăng dần, có n ≥ 1 phần tử. Độ phức tạp xấu nhất: Θ(log n)."
          ]
        },
        {
          "type": "image",
          "title": "Binary search — Thu hẹp khoảng tìm kiếm",
          "imageSrc": "/images/chapter3/binary-search.svg",
          "content": "Tìm 11 trong dãy 1…15: xét 8 → 12 → 10 → 11. Ô xanh nhạt còn được xét; ô xám bị loại. Mỗi bước giữ lại khoảng một nửa miền tìm kiếm."
        },
        {
          "type": "example",
          "title": "Sắp xếp nổi bọt (Bubble Sort)",
          "content": [
            "Procedure BubbleSort(a₁, a₂, ..., aₙ: integers)\n  for i := 1 to n-1\n    for j := 1 to n-i\n      if aⱼ > aⱼ₊₁ then swap(aⱼ, aⱼ₊₁)\n\nĐộ phức tạp xấu nhất: Θ(n²)."
          ]
        },
        {
          "type": "example",
          "title": "Sắp xếp chèn (Insertion Sort)",
          "content": [
            "Procedure InsertionSort(a₁, a₂, ..., aₙ: integers)\n  for j := 2 to n\n    i := 1\n    while aⱼ > aᵢ\n      i := i + 1\n    m := aⱼ\n    k := j\n    while k > i\n      aₖ := aₖ₋₁\n      k := k - 1\n    aᵢ := m\n\nĐộ phức tạp xấu nhất: Θ(n²).",
            "Biến thể tìm vị trí từ đầu mảng như mã giả trên vẫn quét Θ(n²) lần ngay khi mảng đã tăng dần. Phiên bản thông dụng dịch từ phải sang trái có trường hợp tốt nhất Θ(n); không gán nhầm cận tốt nhất này cho mã giả hiện tại."
          ]
        },
        {
          "type": "image",
          "title": "Chạy tay Bubble Sort và Insertion Sort",
          "imageSrc": "/images/chapter3/sorting-trace.svg",
          "content": "Cùng mảng [4,1,3,2]. Bubble Sort đẩy số lớn nhất về cuối sau mỗi lượt. Insertion Sort giữ tiền tố đã sắp xếp và chèn phần tử tiếp theo vào đúng vị trí. Cả hai kết thúc ở [1,2,3,4]."
        }
      ]
    },
    {
      "id": "growth-of-functions",
      "title": "Tốc độ tăng trưởng của hàm (Growth of Functions)",
      "content": [
        {
          "type": "text",
          "content": "Khi n → ∞, với k > 0 và a > 1 là các hằng số, thứ tự tăng trưởng là: log n, nᵏ, aⁿ, n!. Cơ số logarit là hằng số lớn hơn 1."
        },
        {
          "type": "formula",
          "content": [
            "lim(n→∞) nᵏ/log n = ∞",
            "lim(n→∞) aⁿ/nᵏ = ∞",
            "lim(n→∞) n!/aⁿ = ∞"
          ]
        },
        {
          "type": "theorem",
          "title": "Định nghĩa Big-O — Cận trên",
          "content": [
            "f(x) ∈ O(g(x)) nếu tồn tại các hằng số C > 0 và x₀ sao cho |f(x)| ≤ C|g(x)| với mọi x ≥ x₀."
          ]
        },
        {
          "type": "note",
          "title": "O, Ω và Θ — Cận trên khác cận chặt",
          "content": [
            "O(g(n)) — Cận trên\nf không tăng nhanh hơn một hằng số nhân g khi n đủ lớn.",
            "Ω(g(n)) — Cận dưới\nf không nhỏ hơn một hằng số dương nhân g khi n đủ lớn.",
            "Θ(g(n)) — Cận chặt\nVừa O(g(n)) vừa Ω(g(n)); mô tả đúng bậc tăng trưởng.",
            "Ví dụ binary search\nThời gian trường hợp xấu nhất là Θ(log n).\nO(log n), O(n) và O(n²) đều là cận trên hợp lệ; chỉ cận đầu là chặt."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Đa thức",
          "content": [
            "(a) Với x ≥ 2: 0 < x⁵ − 2x² + 7 ≤ x⁵. Chọn C = 1 và x₀ = 2, suy ra x⁵ − 2x² + 7 ∈ O(x⁵).",
            "(b) Không thuộc O(x⁴), vì (x⁵ − 2x² + 7)/x⁴ = x − 2/x² + 7/x⁴ → ∞."
          ]
        },
        {
          "type": "theorem",
          "title": "Bậc tăng trưởng của đa thức",
          "content": "Nếu f là đa thức bậc n với hệ số dẫn đầu khác 0 thì |f(x)| ∈ Θ(xⁿ) khi x → +∞. Vì vậy O(xⁿ) là cận trên chặt theo bậc."
        },
        {
          "type": "theorem",
          "title": "Quy tắc tổng và tích",
          "content": [
            "Với g₁, g₂ không âm khi x đủ lớn, nếu f₁ ∈ O(g₁) và f₂ ∈ O(g₂) thì:",
            "f₁ + f₂ ∈ O(max(g₁,g₂)).",
            "f₁f₂ ∈ O(g₁g₂)."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Ước lượng Big-O",
          "content": [
            "(a) n² log n + 3n² + 5 = O(n² log n)",
            "(b) (n³ + 2n)(n! + n²5ⁿ) = Θ(n³·n!).\nVì n²5ⁿ/n! → 0, thừa số thứ hai có bậc Θ(n!); không thể bỏ n² để thành O(n·n!)."
          ]
        },
        {
          "type": "theorem",
          "title": "Big-Theta (Θ) — Cận chặt",
          "content": [
            "f(x) ∈ Θ(g(x)) khi f(x) ∈ O(g(x)) và g(x) ∈ O(f(x)).",
            "Tương đương: tồn tại C₁, C₂ > 0 và x₀ sao cho C₁|g(x)| ≤ |f(x)| ≤ C₂|g(x)| với mọi x ≥ x₀.",
            "Θ là quan hệ đối xứng: f ∈ Θ(g) thì g ∈ Θ(f)."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Cận chặt Big-Theta",
          "content": [
            "(a) Với x ≥ 2: x³ ≤ 2x³ + x² + 3 ≤ 3x³. Chọn C₁ = 1 và C₂ = 3, suy ra 2x³ + x² + 3 ∈ Θ(x³).",
            "(b) x² log x + 3x + 1 không thuộc Θ(x³), vì tỉ số với x³ tiến về 0."
          ]
        }
      ]
    },
    {
      "id": "complexity",
      "title": "Độ phức tạp thuật toán (Algorithm Complexity)",
      "content": [
        {
          "type": "text",
          "content": [
            "Độ phức tạp không gian (Space Complexity): lượng bộ nhớ cần dùng theo kích thước đầu vào.",
            "Độ phức tạp thời gian (Time Complexity): số phép toán cơ bản theo kích thước đầu vào; cần nói rõ mô hình đếm."
          ]
        },
        {
          "type": "table",
          "title": "Phân tích độ phức tạp thuật toán",
          "content": {
            "headers": [
              "Thuật toán",
              "Đại lượng được đếm",
              "Thời gian xấu nhất"
            ],
            "rows": [
              [
                "Tìm phần tử lớn nhất",
                "n−1 so sánh khóa; 2n−1 nếu tính thêm kiểm tra vòng lặp",
                "Θ(n)"
              ],
              [
                "Tìm kiếm tuyến tính, không tìm thấy",
                "n so sánh khóa",
                "Θ(n)"
              ],
              [
                "Tìm kiếm tuyến tính, thấy ở vị trí i",
                "i so sánh khóa; thời gian Θ(i)",
                "Θ(n) khi xét mọi vị trí"
              ],
              [
                "Tìm kiếm nhị phân trên mảng đã sắp xếp",
                "Θ(log n) so sánh khóa trong trường hợp xấu nhất",
                "Θ(log n)"
              ],
              [
                "Sắp xếp nổi bọt",
                "n(n−1)/2 so sánh khóa với mã giả ở trên",
                "Θ(n²)"
              ],
              [
                "Sắp xếp chèn",
                "Θ(n²) so sánh / dịch phần tử ở trường hợp xấu nhất",
                "Θ(n²)"
              ],
              [
                "Sắp xếp trộn (Merge Sort)",
                "Θ(n log n) so sánh ở trường hợp xấu nhất",
                "Θ(n log n)"
              ]
            ]
          }
        },
        {
          "type": "table",
          "title": "Các bậc độ phức tạp thường gặp",
          "content": {
            "headers": [
              "Cận độ phức tạp",
              "Tên gọi"
            ],
            "rows": [
              [
                "O(1)",
                "Hằng số (Constant)"
              ],
              [
                "O(log n)",
                "Logarit (Logarithmic)"
              ],
              [
                "O(n)",
                "Tuyến tính (Linear)"
              ],
              [
                "O(n log n)",
                "Tuyến tính nhân logarit"
              ],
              [
                "O(nᵏ), k > 0 cố định",
                "Đa thức (Polynomial)"
              ],
              [
                "O(bⁿ), b > 1 cố định",
                "Hàm mũ (Exponential)"
              ],
              [
                "O(n!)",
                "Giai thừa (Factorial)"
              ]
            ]
          }
        },
        {
          "type": "example",
          "title": "Đếm vòng lặp trước khi đặt Big-O",
          "content": [
            "Hai vòng liên tiếp, mỗi vòng n lượt: n+n=2n ⇒ Θ(n), không phải Θ(n²).",
            "Vòng trong chạy i lượt khi vòng ngoài i=1,…,n: 1+2+…+n = n(n+1)/2 ⇒ Θ(n²).",
            "Biến i nhân đôi từ 1 đến n: sau k lượt i=2ᵏ ⇒ Θ(log n) lượt."
          ]
        },
        {
          "type": "note",
          "title": "Thời gian và bộ nhớ có thể khác bậc",
          "content": "Merge Sort dùng mảng phụ O(n) trong cài đặt thông thường. Tìm kiếm nhị phân lặp dùng O(1) bộ nhớ phụ; bản đệ quy dùng O(log n) ngăn xếp. Nói rõ đang tính bộ nhớ phụ hay tổng bộ nhớ."
        }
      ]
    },
    {
      "id": "integers-division",
      "title": "Số nguyên và phép chia (Integers and Division)",
      "content": [
        {
          "type": "theorem",
          "title": "Quan hệ chia hết (Divisibility)",
          "content": [
            "Với a,b ∈ ℤ, a ≠ 0, a ∣ b nghĩa là “a là ước của b” hay “b chia hết cho a”: tồn tại m ∈ ℤ sao cho b = am. Tránh đọc ngược chiều."
          ]
        },
        {
          "type": "theorem",
          "title": "Tính chất chia hết",
          "content": [
            "Với a, b, c ∈ ℤ và các số chia khác 0:",
            "Nếu a ∣ b và a ∣ c thì a ∣ (b + c).",
            "Nếu a ∣ b thì a ∣ bc với mọi c ∈ ℤ.",
            "Nếu a ∣ b và b ∣ c thì a ∣ c."
          ]
        },
        {
          "type": "theorem",
          "title": "Định lý phép chia có dư (Division Algorithm)",
          "content": [
            "Với a ∈ ℤ và d là số nguyên dương, tồn tại duy nhất q, r ∈ ℤ sao cho a = dq + r và 0 ≤ r < d.",
            "a: số bị chia (Dividend).",
            "d: số chia (Divisor).",
            "q: thương nguyên (Quotient), q = a div d = ⌊a/d⌋.",
            "r: số dư (Remainder), r = a mod d. Với a âm, quy ước modulo trong một số ngôn ngữ lập trình có thể khác quy ước toán học này."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Chia có dư",
          "content": [
            "(a) −23 = 7(−4) + 5, nên khi chia −23 cho 7: q = −4, r = 5.",
            "(b) −125 = 11(−12) + 7, nên khi chia −125 cho 11: q = −12, r = 7."
          ]
        },
        {
          "type": "theorem",
          "title": "Số học đồng dư (Modular Arithmetic)",
          "content": [
            "Cho a, b ∈ ℤ và m là số nguyên dương. a ≡ b (mod m) khi a và b có cùng số dư khi chia cho m.",
            "Tương đương: a ≡ b (mod m) ⇔ m ∣ (a − b) ⇔ a = b + km với một k ∈ ℤ."
          ]
        },
        {
          "type": "theorem",
          "title": "Các tính chất của đồng dư",
          "content": [
            "Với m > 0, nếu a ≡ b (mod m) và c ≡ d (mod m) thì:",
            "a + c ≡ b + d (mod m).",
            "ac ≡ bd (mod m)."
          ]
        },
        {
          "type": "example",
          "title": "Ứng dụng: Số giả ngẫu nhiên (Pseudorandom Numbers)",
          "content": [
            "Phương pháp đồng dư tuyến tính (Linear Congruential Method): xₙ = (axₙ₋₁ + c) mod m.",
            "m > 0: môđun (Modulus).",
            "a: hệ số nhân (Multiplier).",
            "c: số gia (Increment).",
            "x₀: giá trị khởi tạo (Seed), với 0 ≤ x₀ < m. Các tham số là số nguyên. Đây là mô hình số giả ngẫu nhiên cơ bản."
          ]
        },
        {
          "type": "note",
          "title": "Không tự ý chia trong đồng dư",
          "content": [
            "2×1 ≡ 2×4 (mod 6), nhưng 1 không đồng dư 4 modulo 6. Không được khử 2 như phép bằng thông thường.",
            "Có thể khử hệ số a và giữ nguyên môđun m nếu gcd(a,m)=1, vì a có nghịch đảo modulo m."
          ]
        }
      ]
    },
    {
      "id": "primes-gcd",
      "title": "Số nguyên tố và ước chung lớn nhất (Primes and GCD)",
      "content": [
        {
          "type": "theorem",
          "title": "Số nguyên tố (Prime Numbers)",
          "content": [
            "Số nguyên dương p > 1 là số nguyên tố (Prime) nếu các ước dương duy nhất là 1 và p.",
            "Số nguyên lớn hơn 1 không nguyên tố là hợp số (Composite); số 1 không thuộc hai loại này."
          ]
        },
        {
          "type": "theorem",
          "title": "Định lý cơ bản của số học (Fundamental Theorem of Arithmetic)",
          "content": "Mọi số nguyên lớn hơn 1 đều có biểu diễn duy nhất thành tích các lũy thừa của các số nguyên tố phân biệt, nếu bỏ qua thứ tự các thừa số."
        },
        {
          "type": "theorem",
          "title": "Có vô hạn số nguyên tố",
          "content": "Có vô hạn số nguyên tố."
        },
        {
          "type": "theorem",
          "title": "Ước chung lớn nhất và bội chung nhỏ nhất (GCD and LCM)",
          "content": [
            "Với a, b là số nguyên không đồng thời bằng 0, gcd(a,b) được lấy không âm; dấu của a,b không làm đổi gcd hoặc lcm.",
            "gcd(a,b): ước chung lớn nhất (Greatest Common Divisor)",
            "lcm(a,b): bội chung nhỏ nhất (Least Common Multiple)",
            "Công thức phân tích nguyên tố dưới đây xét a, b > 0: a = p₁^a₁ … pₙ^aₙ, b = p₁^b₁ … pₙ^bₙ. Các số mũ không âm; thiếu một thừa số thì số mũ bằng 0.",
            "gcd(a, b) = p₁^min(a₁,b₁) p₂^min(a₂,b₂) ... pₙ^min(aₙ,bₙ)",
            "lcm(a, b) = p₁^max(a₁,b₁) p₂^max(a₂,b₂) ... pₙ^max(aₙ,bₙ)",
            "Nếu có số âm, áp dụng phân tích nguyên tố cho |a|, |b|. Nếu b ≠ 0: gcd(0,b) = |b| và lcm(0,b) = 0 theo quy ước; không phân tích 0 thành thừa số nguyên tố."
          ]
        },
        {
          "type": "theorem",
          "title": "Liên hệ giữa GCD và LCM",
          "content": "Với a, b nguyên dương: ab = gcd(a,b) · lcm(a,b). Với các số nguyên không đồng thời bằng 0, dạng tổng quát dùng |ab|."
        },
        {
          "type": "theorem",
          "title": "Nguyên tố cùng nhau (Relatively Prime)",
          "content": [
            "Hai số nguyên a, b nguyên tố cùng nhau (Relatively Prime) khi gcd(a,b) = 1.",
            "Một tập các số nguyên nguyên tố cùng nhau từng đôi (Pairwise Relatively Prime) khi mọi cặp phần tử phân biệt đều có gcd bằng 1."
          ]
        }
      ]
    },
    {
      "id": "integers-algorithms",
      "title": "Biểu diễn số nguyên và thuật toán (Integers and Algorithms)",
      "content": [
        {
          "type": "theorem",
          "title": "Biểu diễn trong cơ số b (Base-b Representation)",
          "content": [
            "Với cơ số b là số nguyên ≥ 2, mọi số nguyên dương n được biểu diễn duy nhất dưới dạng:",
            "n = aₖbᵏ + aₖ₋₁bᵏ⁻¹ + … + a₀.",
            "Các chữ số aᵢ là số nguyên, 0 ≤ aᵢ < b, và aₖ ≠ 0. Ký hiệu n = (aₖaₖ₋₁…a₀)ᵦ."
          ]
        },
        {
          "type": "table",
          "title": "Các hệ đếm thường gặp",
          "content": {
            "headers": [
              "Cơ số",
              "Tên hệ đếm",
              "Chữ số"
            ],
            "rows": [
              [
                "2",
                "Nhị phân (Binary)",
                "0, 1"
              ],
              [
                "8",
                "Bát phân (Octal)",
                "0, 1, …, 7"
              ],
              [
                "10",
                "Thập phân (Decimal)",
                "0, 1, …, 9"
              ],
              [
                "16",
                "Thập lục phân (Hexadecimal)",
                "0, 1, …, 9, A, B, C, D, E, F"
              ]
            ]
          }
        },
        {
          "type": "example",
          "title": "Ví dụ: Chuyển cơ số",
          "content": [
            "(a) Đổi 35 sang nhị phân: 35 = 32 + 2 + 1 = 2⁵ + 2¹ + 2⁰ = (100011)₂.",
            "(b) Đổi (132)₅ sang thập lục phân: (132)₅ = 1·25 + 3·5 + 2 = 42₁₀ = (2A)₁₆."
          ]
        },
        {
          "type": "theorem",
          "title": "Thuật toán Euclid (Euclidean Algorithm)",
          "content": [
            "Với a, b nguyên dương, đặt r = a mod b. Khi đó gcd(a,b) = gcd(b,r); lặp đến khi số chia bằng 0.",
            "Procedure GCD(a, b: positive integers)\n  x := a, y := b\n  while y ≠ 0\n    r := x mod y\n    x := y\n    y := r\n  return x"
          ]
        },
        {
          "type": "table",
          "title": "Ví dụ Euclid — gcd(252, 105)",
          "content": {
            "headers": [
              "Bước",
              "a",
              "b",
              "Phép chia",
              "Số dư r"
            ],
            "rows": [
              [
                "1",
                "252",
                "105",
                "252 = 2 × 105 + 42",
                "42"
              ],
              [
                "2",
                "105",
                "42",
                "105 = 2 × 42 + 21",
                "21"
              ],
              [
                "3",
                "42",
                "21",
                "42 = 2 × 21 + 0",
                "0"
              ]
            ]
          }
        },
        {
          "type": "note",
          "title": "Kết luận Euclid",
          "content": [
            "Mỗi bước thay (a,b) bằng (b,r). Khi r = 0, ước chung lớn nhất là số chia cuối cùng: gcd(252,105) = 21."
          ]
        },
        {
          "type": "example",
          "title": "Lũy thừa modulo (Modular Exponentiation)",
          "content": [
            "Mục tiêu — Tính 3⁷¹ mod 13\n71 = 64+4+2+1 = (1000111)₂.",
            "1. Bình phương liên tiếp\n3¹ ≡ 3; 3² ≡ 9; 3⁴ ≡ 3; 3⁸ ≡ 9 (mod 13).\nTiếp tục: 3¹⁶ ≡ 3; 3³² ≡ 9; 3⁶⁴ ≡ 3 (mod 13).",
            "2. Ghép các lũy thừa được chọn\n3⁷¹ = 3⁶⁴ × 3⁴ × 3² × 3¹\n≡ 3 × 3 × 9 × 3 = 243 ≡ 9 (mod 13).",
            "3. Kết quả\n3⁷¹ mod 13 = 9."
          ]
        }
      ]
    },
    {
      "id": "bezout-congruences",
      "title": "Bézout và phương trình đồng dư (Bézout and Congruences)",
      "content": [
        {
          "type": "text",
          "title": "Bản chất của nghịch đảo modulo",
          "content": "Muốn giải ax ≡ b (mod m), cần tìm x khiến ax−b là bội của m. Nghịch đảo modulo đóng vai trò phép chia khi nó tồn tại."
        },
        {
          "type": "theorem",
          "title": "Bézout và điều kiện tồn tại",
          "content": [
            "Với a,b không đồng thời bằng 0, tồn tại u,v ∈ ℤ sao cho au+bv=gcd(a,b).",
            "Với m ≥ 2, a có nghịch đảo modulo m khi và chỉ khi gcd(a,m)=1. Nghịch đảo u thỏa au ≡ 1 (mod m), duy nhất khi xét các lớp dư modulo m."
          ]
        },
        {
          "type": "example",
          "title": "Giải 5x ≡ 3 (mod 12) từng bước",
          "content": [
            "Euclid: 12=2×5+2; 5=2×2+1. Suy ngược 1=5−2(12−2×5)=5×5−2×12.",
            "Vì 5×5 ≡ 1 (mod 12), nghịch đảo của 5 là 5. Nhân hai vế với 5: x ≡ 15 ≡ 3 (mod 12).",
            "Kiểm tra: 5×3=15, cùng dư 3 với vế phải. Nghiệm nguyên là x=3+12k, k∈ℤ."
          ]
        },
        {
          "type": "theorem",
          "title": "Khi hệ số không có nghịch đảo",
          "content": [
            "Đặt d=gcd(a,m), m≥2. ax ≡ b (mod m) có nghiệm khi và chỉ khi d ∣ b. Nếu có thì có đúng d lớp nghiệm modulo m.",
            "Ví dụ 4x ≡ 2 (mod 6): d=2 là ước của 2. Chia cả hệ số, vế phải và môđun cho 2: 2x ≡ 1 (mod 3) ⇒ x ≡ 2 (mod 3), tức x ≡ 2 hoặc 5 (mod 6)."
          ]
        },
        {
          "type": "note",
          "title": "Phân biệt gcd của cả nhóm và từng đôi",
          "content": "gcd(6,10,15)=1 nhưng không cặp nào nguyên tố cùng nhau. “Pairwise relatively prime” đòi gcd bằng 1 cho từng cặp, mạnh hơn gcd của cả nhóm bằng 1."
        }
      ]
    }
  ],
  quiz: [
    {
      "id": "q3-1",
      "question": "An algorithm must produce output after a finite number of steps.",
      "questionVi": "Thuật toán phải cho kết quả sau hữu hạn bước với mỗi đầu vào hợp lệ.",
      "answer": true,
      "explanation": "Đây là tính hữu hạn (Finiteness) của thuật toán."
    },
    {
      "id": "q3-2",
      "question": "Binary search on a sorted array has worst-case time complexity Θ(log n).",
      "questionVi": "Tìm kiếm nhị phân trên mảng đã sắp xếp có thời gian xấu nhất Θ(log n).",
      "answer": true,
      "explanation": "Mỗi bước giảm khoảng tìm kiếm còn khoảng một nửa. O(n) cũng là cận trên hợp lệ nhưng kém chặt hơn."
    },
    {
      "id": "q3-3",
      "question": "Bubble sort has complexity O(n²).",
      "questionVi": "Sắp xếp nổi bọt có độ phức tạp O(n²).",
      "answer": true,
      "explanation": "Mã giả trong bài dùng n(n−1)/2 phép so sánh khóa nên thời gian Θ(n²)."
    },
    {
      "id": "q3-4",
      "question": "If f(n) = 3n² + 5n + 2, then f(n) is O(n²).",
      "questionVi": "f(n) = 3n² + 5n + 2 thuộc O(n²).",
      "answer": true,
      "explanation": "Hạng tử bậc hai chi phối khi n đủ lớn."
    },
    {
      "id": "q3-5",
      "question": "log n grows faster than n.",
      "questionVi": "log n tăng nhanh hơn n.",
      "answer": false,
      "explanation": "n tăng nhanh hơn log n: n/log n → ∞ khi n → ∞."
    },
    {
      "id": "q3-6",
      "question": "If f(x) is Θ(g(x)), then g(x) is also Θ(f(x)).",
      "questionVi": "Nếu f(x) ∈ Θ(g(x)) thì g(x) ∈ Θ(f(x)).",
      "answer": true,
      "explanation": "Quan hệ Θ đối xứng theo định nghĩa cận chặt."
    },
    {
      "id": "q3-7",
      "question": "The division algorithm states that for any integers a and d > 0, there exist unique q and r with a = dq + r where 0 ≤ r < d.",
      "questionVi": "Với a ∈ ℤ và d nguyên dương, có duy nhất q, r ∈ ℤ sao cho a = dq + r, 0 ≤ r < d.",
      "answer": true,
      "explanation": "Điều kiện 0 ≤ r < d bảo đảm tính duy nhất của thương và số dư."
    },
    {
      "id": "q3-8",
      "question": "If a | b and a | c, then a | (b + c).",
      "questionVi": "Nếu a ∣ b và a ∣ c thì a ∣ (b + c).",
      "answer": true,
      "explanation": "Viết b = ak, c = aℓ thì b + c = a(k + ℓ)."
    },
    {
      "id": "q3-9",
      "question": "There are finitely many prime numbers.",
      "questionVi": "Chỉ có hữu hạn số nguyên tố.",
      "answer": false,
      "explanation": "Có vô hạn số nguyên tố."
    },
    {
      "id": "q3-10",
      "question": "For positive integers a and b: ab = gcd(a,b) · lcm(a,b).",
      "questionVi": "Với a, b nguyên dương: ab = gcd(a,b) · lcm(a,b).",
      "answer": true,
      "explanation": "Trong phân tích nguyên tố, tổng số mũ nhỏ nhất và lớn nhất bằng tổng hai số mũ ban đầu."
    },
    {
      "id": "q3-11",
      "question": "The Euclidean algorithm finds gcd(a,b) by repeatedly applying: gcd(a,b) = gcd(b, a mod b).",
      "questionVi": "Thuật toán Euclid tính gcd bằng cách lặp gcd(a,b) = gcd(b, a mod b).",
      "answer": true,
      "explanation": "Với b > 0, số dư nhỏ hơn b. Khi b = 0, trả về a."
    },
    {
      "id": "q3-12",
      "question": "Linear search is always faster than binary search.",
      "questionVi": "Tìm kiếm tuyến tính luôn nhanh hơn tìm kiếm nhị phân.",
      "answer": false,
      "explanation": "Không có khẳng định “luôn”. Với mảng đã sắp xếp và đủ lớn, tìm kiếm nhị phân có cận xấu nhất Θ(log n), còn tuyến tính là Θ(n)."
    },
    {
      "id": "q3-13",
      "question": "Merge sort has complexity O(n log n).",
      "questionVi": "Sắp xếp trộn có độ phức tạp O(n log n).",
      "answer": true,
      "explanation": "Có khoảng log₂ n tầng chia và tổng công việc trộn O(n) ở mỗi tầng."
    },
    {
      "id": "q3-14",
      "question": "If a ≡ b (mod m) and c ≡ d (mod m), then ac ≡ bd (mod m).",
      "questionVi": "Nếu a ≡ b (mod m) và c ≡ d (mod m) thì ac ≡ bd (mod m).",
      "answer": true,
      "explanation": "Đồng dư được bảo toàn qua phép nhân khi dùng cùng môđun m > 0."
    },
    {
      "id": "q3-15",
      "question": "The binary representation of 35 is (100011)₂.",
      "questionVi": "Biểu diễn nhị phân của 35 là (100011)₂.",
      "answer": true,
      "explanation": "35 = 32 + 2 + 1 = 2⁵ + 2¹ + 2⁰."
    },
    {
      "id": "q3-16",
      "question": "If a divides b, then a is a divisor of b.",
      "questionVi": "Nếu a ∣ b thì a là ước của b.",
      "answer": true,
      "explanation": "b=ak với k nguyên; b là số chia hết cho a, không đọc ngược."
    },
    {
      "id": "q3-17",
      "question": "Every nonzero residue has a multiplicative inverse modulo 12.",
      "questionVi": "Mọi lớp dư khác 0 đều có nghịch đảo nhân modulo 12.",
      "answer": false,
      "explanation": "Chỉ các lớp dư nguyên tố cùng nhau với 12 có nghịch đảo; 2 không có vì gcd(2,12)=2."
    }
  ]
};
