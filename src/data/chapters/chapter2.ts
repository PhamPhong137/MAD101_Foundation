import type { Chapter } from '../../types';

export const chapter2: Chapter = {
  id: 'chapter-2',
  number: 2,
  title: 'Sets, Functions, Sequences and Sums',
  titleVi: "Tập hợp, hàm số, dãy số và tổng",
  description: "Cấu trúc cơ bản trong toán học rời rạc. Học ý tưởng → đọc ký hiệu → làm ví dụ → tự kiểm tra.",
  icon: '📐',
  color: 'from-purple-500 to-pink-500',
  topics: [
    {
      "id": "sets",
      "title": "Tập hợp (Sets)",
      "content": [
        {
          "type": "text",
          "title": "Hiểu ý tưởng trước",
          "content": "Tập hợp trả lời “đối tượng này có thuộc nhóm không?”. Thứ tự viết và số lần lặp không tạo phần tử mới: {1,2} = {2,1,1}."
        },
        {
          "type": "note",
          "title": "Ký hiệu cần đọc được",
          "content": [
            "∈: là phần tử; ⊆: là tập con; ∅ hoặc Ø: tập rỗng; |A|: số phần tử của tập hữu hạn A.",
            "{x ∈ D : P(x)} là tập các x thuộc D thỏa điều kiện P(x); dấu : hoặc | trong cách viết tập đọc là “sao cho”."
          ]
        },
        {
          "type": "text",
          "title": "Định nghĩa (Definition)",
          "content": "Tập hợp (Set) là một bộ sưu tập các đối tượng, không xét thứ tự và không đếm lặp. Mỗi đối tượng là một phần tử (Element / Member) của tập hợp."
        },
        {
          "type": "text",
          "title": "Lực lượng của tập hợp (Cardinality)",
          "content": [
            "Với tập hữu hạn A, lực lượng |A| (Cardinality) là số phần tử phân biệt của A. Tập rỗng ký hiệu ∅ (cũng viết Ø trong tài liệu này) có lực lượng bằng 0."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Đếm phần tử",
          "content": [
            "Tập {a, cat, catches, a, mouse} có 4 phần tử phân biệt; a chỉ được đếm một lần.",
            "Tập {a, b, {a, b}, c, {a, b, c}, Ø} có 6 phần tử; một tập hợp cũng có thể là một phần tử.",
            "A = {1, 1, 3, 3, 5, 5, 6} = {1, 3, 5, 6} nên |A| = 4."
          ]
        },
        {
          "type": "text",
          "title": "Tập hữu hạn và vô hạn (Finite and Infinite Sets)",
          "content": [
            "Tập hữu hạn (Finite Set): có số phần tử là một số nguyên không âm.",
            "Tập vô hạn (Infinite Set): không phải tập hữu hạn."
          ]
        },
        {
          "type": "example",
          "title": "Phân biệt tập rỗng và tập chứa tập rỗng",
          "content": [
            "Nếu A = Ø thì |A| = 0.",
            "Nếu A = {Ø} thì |A| = 1: phần tử duy nhất là tập rỗng."
          ]
        },
        {
          "type": "theorem",
          "title": "Ký hiệu và tập con (Subsets)",
          "content": [
            "x ∈ A nghĩa là x thuộc A; x ∉ A nghĩa là x không thuộc A.",
            "A ⊆ B khi mọi phần tử của A đều thuộc B; A là tập con (Subset) của B.",
            "Trong tài liệu này, A ⊂ B nghĩa là A ⊆ B và A ≠ B: tập con thực sự (Proper Subset).",
            "Tập rỗng là tập con của mọi tập hợp."
          ]
        },
        {
          "type": "example",
          "title": "Bài tập đúng/sai",
          "content": [
            "x ∈ {x}: đúng.",
            "{1, 2} ⊆ {{1, 2}}: sai. Tập bên phải chỉ có một phần tử là tập {1, 2}, không có các phần tử 1 và 2.",
            "{a, b} ⊆ {a, b, {a, b}, c}: đúng.",
            "{a, b} ∈ {a, b, {a, b}, c}: đúng.",
            "Ø ⊆ {Ø}: đúng.",
            "Ø ∈ {Ø}: đúng.",
            "{a, b, c} ⊆ {a, b, c}: đúng."
          ]
        },
        {
          "type": "text",
          "title": "Tích Descartes và tập lũy thừa (Cartesian Product and Power Set)",
          "content": [
            "Tích Descartes (Cartesian Product) A × B là tập các cặp có thứ tự (a, b), trong đó a ∈ A và b ∈ B.",
            "Tập lũy thừa (Power Set) P(A) là tập tất cả các tập con của A."
          ]
        },
        {
          "type": "note",
          "title": "Công thức đếm phần tử",
          "content": [
            "Với các tập hữu hạn |A| = m và |B| = n: |A × B| = mn.",
            "Nếu |A| = n thì |P(A)| = 2ⁿ."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Tích Descartes",
          "content": [
            "Cho A = {a, b}, B = {1, 2, 3}.",
            "A × B = {(a, 1), (a, 2), (a, 3), (b, 1), (b, 2), (b, 3)}",
            "B × A = {(1, a), (1, b), (2, a), (2, b), (3, a), (3, b)}",
            "Trong ví dụ này A × B ≠ B × A: thứ tự trong cặp có ý nghĩa."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Tập lũy thừa",
          "content": [
            "A = {a, b}: P(A) = {Ø, {a}, {b}, {a, b}}, có 2² = 4 phần tử.",
            "A = Ø: P(A) = {Ø}, có 2⁰ = 1 phần tử.",
            "A = {Ø}: P(A) = {Ø, {Ø}}, có 2¹ = 2 phần tử."
          ]
        }
      ]
    },
    {
      "id": "set-operations",
      "title": "Các phép toán tập hợp (Set Operations)",
      "content": [
        {
          "type": "text",
          "title": "Đọc Venn Diagram",
          "content": "Hình chữ nhật là tập vũ trụ U; mỗi đường tròn biểu diễn một tập con. Hợp lấy mọi vùng thuộc ít nhất một tập, giao chỉ lấy vùng chung, hiệu giữ phần thuộc tập đầu nhưng loại tập sau. Phần bù luôn phụ thuộc U."
        },
        {
          "type": "theorem",
          "title": "Các định nghĩa (Definitions)",
          "content": [
            "Phép hợp (Union): A ∪ B = {x | (x ∈ A) ∨ (x ∈ B)}.",
            "Phép giao (Intersection): A ∩ B = {x | (x ∈ A) ∧ (x ∈ B)}.",
            "Phép hiệu (Difference): A − B = {x | (x ∈ A) ∧ (x ∉ B)}.",
            "Hiệu đối xứng (Symmetric Difference): A ⊕ B gồm các phần tử thuộc đúng một trong hai tập A, B.",
            "Phần bù (Complement): Ā = U − A, với U là tập vũ trụ và A ⊆ U."
          ]
        },
        {
          "type": "image",
          "title": "Hợp, giao và hiệu — Phần tô xanh là kết quả",
          "imageSrc": "/images/chapter2/set-operations.svg",
          "content": "A ∪ B lấy cả hai tập; A ∩ B chỉ lấy phần chung; A − B lấy phần trong A nhưng ngoài B."
        },
        {
          "type": "formula",
          "title": "Các tương đương logic (Logical Equivalences)",
          "content": [
            "x ∈ (A ∪ B) ⇔ (x ∈ A) ∨ (x ∈ B)",
            "x ∈ (A ∩ B) ⇔ (x ∈ A) ∧ (x ∈ B)",
            "x ∈ (A − B) ⇔ (x ∈ A) ∧ (x ∉ B)",
            "Với x ∈ U: x ∈ Ā ⇔ x ∉ A."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Các phép toán tập hợp",
          "content": [
            "Cho tập vũ trụ (Universal Set) U = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}.",
            "Cho A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7, 8}.",
            "A ∪ B = {1, 2, 3, 4, 5, 6, 7, 8} (thuộc ít nhất một tập).",
            "A ∩ B = {4, 5} (thuộc cả hai tập).",
            "A − B = {1, 2, 3} (thuộc A nhưng không thuộc B).",
            "A ⊕ B = {1, 2, 3, 6, 7, 8} (thuộc đúng một tập).",
            "Ā = {0, 6, 7, 8, 9} (thuộc U nhưng không thuộc A)."
          ]
        },
        {
          "type": "theorem",
          "title": "Chứng minh hai tập bằng nhau (Set Equality)",
          "content": [
            "Hai cách chứng minh A = B:",
            "1. Chứng minh A ⊆ B và B ⊆ A.",
            "2. Lập bảng thuộc tập (Membership Table), tương tự bảng chân trị."
          ]
        },
        {
          "type": "text",
          "title": "Biểu diễn tập hợp trên máy tính",
          "content": [
            "Cho tập vũ trụ hữu hạn U được liệt kê theo thứ tự a₁, a₂, …, aₙ.",
            "Tập con A được biểu diễn bởi chuỗi n bit: bit thứ i bằng 1 nếu aᵢ ∈ A, bằng 0 nếu aᵢ ∉ A."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Biểu diễn bằng chuỗi bit",
          "content": [
            "Cho U = {1, 2, 3, 4, 5, 6, 7, 8}, theo thứ tự tăng dần.",
            "Tập con A = {1, 3, 4, 6}.",
            "Chuỗi bit: 10110100; các vị trí 1, 3, 4, 6 có giá trị 1."
          ]
        },
        {
          "type": "table",
          "title": "Các đẳng thức tập hợp (Set Identities)",
          "content": {
            "headers": [
              "Tên",
              "Đẳng thức"
            ],
            "rows": [
              [
                "Luật bù kép (Complementation)",
                "Ā̄ = A"
              ],
              [
                "Luật đồng nhất (Identity)",
                "A ∪ Ø = A\nA ∩ U = A"
              ],
              [
                "Luật thống trị (Domination)",
                "A ∪ U = U\nA ∩ Ø = Ø"
              ],
              [
                "Luật phần bù (Complement)",
                "A ∪ Ā = U\nA ∩ Ā = Ø"
              ],
              [
                "Luật lũy đẳng (Idempotent)",
                "A ∪ A = A\nA ∩ A = A"
              ],
              [
                "Luật giao hoán (Commutative)",
                "A ∪ B = B ∪ A\nA ∩ B = B ∩ A"
              ],
              [
                "Luật kết hợp (Associative)",
                "(A ∪ B) ∪ C = A ∪ (B ∪ C)\n(A ∩ B) ∩ C = A ∩ (B ∩ C)"
              ],
              [
                "Luật phân phối (Distributive)",
                "A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)\nA ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)"
              ],
              [
                "Luật De Morgan",
                "(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ\n(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "relations",
      "title": "Quan hệ, tương đương và thứ tự (Relations, Equivalence and Order)",
      "content": [
        {
          "type": "text",
          "title": "Từ ghép cặp đến quan hệ",
          "content": "Một quan hệ cho biết cặp nào được chấp nhận: “cùng lớp”, “nhỏ hơn”, “chia hết”. Hàm chỉ là loại quan hệ đặc biệt, nơi mỗi đầu vào có đúng một đầu ra."
        },
        {
          "type": "theorem",
          "title": "Định nghĩa và ký hiệu",
          "content": [
            "Quan hệ R từ A đến B là tập con của A × B. aRb có nghĩa (a,b) ∈ R. Quan hệ trên A nghĩa là R ⊆ A × A.",
            "Ví dụ A = {1,2,3}, R = {(1,1),(2,2),(3,3),(1,2),(2,1)}. Đây không phải hàm A → A vì 1 có hai ảnh."
          ]
        },
        {
          "type": "table",
          "title": "Bốn tính chất — Kiểm tra đúng điều kiện",
          "content": {
            "headers": [
              "Tính chất",
              "Điều kiện trên A",
              "Cách tìm phản ví dụ"
            ],
            "rows": [
              [
                "Phản xạ (Reflexive)",
                "∀a∈A: aRa",
                "Thiếu một cặp (a,a)"
              ],
              [
                "Đối xứng (Symmetric)",
                "aRb ⇒ bRa",
                "Có (a,b) nhưng thiếu (b,a)"
              ],
              [
                "Phản đối xứng (Antisymmetric)",
                "aRb và bRa ⇒ a=b",
                "Hai phần tử khác nhau liên hệ cả hai chiều"
              ],
              [
                "Bắc cầu (Transitive)",
                "aRb và bRc ⇒ aRc",
                "Có hai bước a→b→c nhưng thiếu a→c"
              ]
            ]
          }
        },
        {
          "type": "note",
          "title": "Đối xứng và phản đối xứng không là phủ định của nhau",
          "content": "Quan hệ chỉ gồm các cặp (a,a) vừa đối xứng vừa phản đối xứng. Quan hệ có một cặp (1,2) nhưng không (2,1) có thể không đối xứng mà vẫn phản đối xứng."
        },
        {
          "type": "theorem",
          "title": "Quan hệ tương đương (Equivalence Relation)",
          "content": [
            "Phản xạ + đối xứng + bắc cầu. Các lớp tương đương [a] = {x∈A : xRa} chia A thành những nhóm rời nhau, phủ hết A (Partition).",
            "Ví dụ trên ℤ: aRb khi a,b cùng tính chẵn/lẻ. Có hai lớp: số chẵn và số lẻ."
          ]
        },
        {
          "type": "theorem",
          "title": "Thứ tự bộ phận (Partial Order)",
          "content": [
            "Phản xạ + phản đối xứng + bắc cầu. Ví dụ trên {1,2,3,6}: aRb khi a ∣ b, tức a là ước của b.",
            "Nếu mọi cặp phần tử đều so sánh được thì là thứ tự toàn phần (Total Order). Trong ví dụ, 2 và 3 không chia hết nhau nên không phải thứ tự toàn phần.",
            "Sơ đồ Hasse bỏ khuyên và các cạnh suy ra do bắc cầu; phần tử nhỏ hơn đặt thấp hơn. Cạnh chỉ nối các cặp phủ (Cover)."
          ]
        },
        {
          "type": "image",
          "title": "Quan hệ chia hết và sơ đồ Hasse",
          "imageSrc": "/images/chapter2/hasse.svg",
          "content": "Trên {1,2,3,6}, 1 ở dưới, 2 và 3 ở giữa, 6 ở trên. Không vẽ cạnh 1–6 vì đã suy ra qua 2 hoặc 3. 1 là nhỏ nhất, 6 là lớn nhất; 2 và 3 không so sánh được."
        },
        {
          "type": "note",
          "title": "Cực tiểu khác nhỏ nhất",
          "content": [
            "Cực tiểu (Minimal): không có phần tử khác nhỏ hơn nó; có thể có nhiều phần tử cực tiểu. Nhỏ nhất (Least): nhỏ hơn hoặc bằng mọi phần tử; nếu có thì duy nhất.",
            "Tương tự với cực đại (Maximal) và lớn nhất (Greatest). Trên {2,3,6} theo chia hết, 2 và 3 đều cực tiểu nhưng không có phần tử nhỏ nhất."
          ]
        }
      ]
    },
    {
      "id": "functions",
      "title": "Hàm số (Functions)",
      "content": [
        {
          "type": "text",
          "title": "Hàm là một quy tắc gán duy nhất",
          "content": "Hãy nhìn mỗi đầu vào như một ô cần điền đúng một kết quả. Hai đầu vào có thể chung kết quả; một đầu vào có hai kết quả thì không phải hàm. Đơn ánh kiểm tra trùng ảnh; toàn ánh kiểm tra bỏ sót tập đích."
        },
        {
          "type": "text",
          "title": "Các định nghĩa (Definitions)",
          "content": [
            "Cho hàm f: A → B.",
            "A là miền xác định / tập nguồn (Domain).",
            "B là tập đích (Codomain).",
            "Nếu f(a) = b thì b là ảnh (Image) của a, và a là một nghịch ảnh (Preimage) của b.",
            "Tập giá trị (Range) f(A) = {f(a) | a ∈ A} là tập con của B; không nhất thiết bằng B."
          ]
        },
        {
          "type": "theorem",
          "title": "Ảnh và nghịch ảnh của tập con (Image and Preimage)",
          "content": [
            "Với S ⊆ A, ảnh của S là:",
            "f(S) = {b ∈ B | ∃a ∈ S (f(a) = b)}.",
            "Với T ⊆ B, nghịch ảnh của T là:",
            "f⁻¹(T) = {a ∈ A | f(a) ∈ T}. Ký hiệu này dùng được ngay cả khi f không có hàm ngược."
          ]
        },
        {
          "type": "image",
          "title": "Sơ đồ hàm số (Function)",
          "imageSrc": "/images/chapter2/function_basic.png",
          "content": "Hàm f: A → B gán mỗi phần tử a ∈ A với đúng một phần tử b ∈ B."
        },
        {
          "type": "theorem",
          "title": "Các loại hàm số (Types of Functions)",
          "content": [
            "Đơn ánh (Injective / One-to-one): với mọi a₁, a₂ ∈ A, f(a₁) = f(a₂) ⇒ a₁ = a₂; đầu vào khác nhau có ảnh khác nhau.",
            "Toàn ánh (Surjective / Onto): ∀b ∈ B, ∃a ∈ A sao cho f(a) = b; tập giá trị bằng tập đích.",
            "Song ánh (Bijective): vừa đơn ánh vừa toàn ánh; có hàm ngược f⁻¹: B → A."
          ]
        },
        {
          "type": "image",
          "title": "Sơ đồ đơn ánh (Injective)",
          "imageSrc": "/images/chapter2/one_to_one.png",
          "content": "f: A → B là đơn ánh nếu f(a₁) ≠ f(a₂) với mọi a₁ ≠ a₂ thuộc A."
        },
        {
          "type": "image",
          "title": "Sơ đồ toàn ánh (Surjective)",
          "imageSrc": "/images/chapter2/onto.png",
          "content": "f: A → B là toàn ánh nếu mỗi b ∈ B đều là ảnh của ít nhất một a ∈ A."
        },
        {
          "type": "image",
          "title": "Sơ đồ song ánh (Bijection)",
          "imageSrc": "/images/chapter2/bijection.png",
          "content": "f: A → B là song ánh nếu vừa đơn ánh vừa toàn ánh."
        },
        {
          "type": "table",
          "title": "Bảng tra nhanh số hàm — xem lời giải từng bước ở Chương 5",
          "content": {
            "headers": [
              "Loại",
              "Công thức",
              "Điều kiện"
            ],
            "rows": [
              [
                "Hàm bất kỳ",
                "nᵐ",
                "m, n ≥ 1 trong bảng này"
              ],
              [
                "Đơn ánh (Injective / One-to-one)",
                "n!/(n−m)!",
                "m ≤ n"
              ],
              [
                "Đơn ánh (Injective / One-to-one)",
                "0",
                "m > n"
              ],
              [
                "Toàn ánh (Surjective / Onto)",
                "Σᵢ₌₀ⁿ (−1)ⁱ C(n,i)(n−i)ᵐ",
                "m ≥ n; nếu m < n thì có 0 hàm"
              ],
              [
                "Song ánh (Bijection)",
                "n!",
                "m = n; nếu m ≠ n thì có 0 hàm"
              ]
            ]
          }
        },
        {
          "type": "example",
          "title": "Ví dụ: Đơn ánh (Injective / One-to-one)",
          "content": [
            "(a) f: ℝ → ℝ, f(x) = x²: không đơn ánh vì f(1) = f(−1) = 1.",
            "(b) f: ℝ⁺ → ℝ, f(x) = x²: đơn ánh vì tăng nghiêm ngặt trên các số thực dương. Quy ước ℝ⁺ = (0, ∞).",
            "(c) f: ℤ → ℤ, f(n) = ⌊(n + 1)/2⌋: không đơn ánh vì f(1) = f(2) = 1.",
            "(d) f: ℤ × ℤ → ℤ, f(m, n) = m + n: không đơn ánh vì f(1,2) = f(2,1) = 3."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Toàn ánh (Surjective / Onto)",
          "content": [
            "(a) f: ℝ → ℝ, f(x) = x²: không toàn ánh vì tập giá trị [0, ∞) không chứa số âm.",
            "(b) f: ℝ → ℝ, f(x) = x³: toàn ánh; với y bất kỳ, chọn x = ∛y.",
            "(c) f: ℝ → ℤ, f(x) = 2⌊x⌋: không toàn ánh vì chỉ nhận giá trị nguyên chẵn.",
            "(d) f: ℝ → ℤ, f(x) = ⌊2x⌋: toàn ánh; với k ∈ ℤ, chọn x = k/2.",
            "(e) f: ℤ × ℤ → ℤ, f(m, n) = m + n: toàn ánh vì f(k,0) = k với mọi k ∈ ℤ."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Song ánh (Bijection)",
          "content": [
            "(a) f: ℝ → ℝ, f(x) = x²: không đơn ánh, không toàn ánh nên không song ánh.",
            "(b) f: ℝ → ℝ, f(x) = x³: song ánh; hàm ngược là ∛x.",
            "(c) f: ℝ → ℤ, f(x) = ⌊2x⌋: toàn ánh nhưng không đơn ánh.",
            "(d) f: ℤ × ℤ → ℤ, f(m, n) = m + n: toàn ánh nhưng không đơn ánh.",
            "(e) f: ℤ × ℤ → ℤ × ℤ, f(m, n) = (m, m + n): song ánh; hàm ngược g(u,v) = (u,v−u)."
          ]
        },
        {
          "type": "example",
          "title": "Bài toán tồn tại hàm số",
          "content": [
            "(a) Tập 7 phần tử → tập 5 phần tử: có toàn ánh, không có đơn ánh. Chiều ngược lại có đơn ánh, không có toàn ánh.",
            "(b) Số nguyên chẵn → số nguyên lẻ: f(n) = n + 1 là song ánh.",
            "(c) Số nguyên lẻ → toàn bộ số nguyên: f(n) = (n − 1)/2 là song ánh. Tập vô hạn có thể song ánh với tập con thực sự.",
            "(d) ℝ → ℝ⁺: f(x) = eˣ là song ánh, với hàm ngược ln x."
          ]
        },
        {
          "type": "theorem",
          "title": "Hàm hợp và hàm ngược (Composition and Inverse)",
          "content": [
            "Hàm hợp (Composition): với g: A → B và f: B → C, (f ∘ g)(a) = f(g(a)).",
            "Hàm ngược (Inverse): f⁻¹(y) = x ⇔ f(x) = y.",
            "f: A → B có hàm ngược hai phía f⁻¹: B → A khi và chỉ khi f là song ánh."
          ]
        },
        {
          "type": "image",
          "title": "Sơ đồ hàm hợp (Composition)",
          "imageSrc": "/images/chapter2/composition.png",
          "content": "(f ∘ g)(a) = f(g(a)): áp dụng g trước, sau đó áp dụng f."
        },
        {
          "type": "image",
          "title": "Sơ đồ hàm ngược (Inverse Function)",
          "imageSrc": "/images/chapter2/inverse.png",
          "content": "Hàm ngược f⁻¹: B → A tồn tại khi và chỉ khi f: A → B là song ánh."
        }
      ]
    },
    {
      "id": "special-functions",
      "title": "Các hàm đặc biệt (Special Functions)",
      "content": [
        {
          "type": "theorem",
          "title": "Hàm sàn và hàm trần (Floor and Ceiling)",
          "content": [
            "Hàm sàn (Floor): ⌊x⌋ là số nguyên lớn nhất không vượt quá x.",
            "Hàm trần (Ceiling): ⌈x⌉ là số nguyên nhỏ nhất không nhỏ hơn x."
          ]
        },
        {
          "type": "note",
          "title": "Bất đẳng thức cơ bản",
          "content": "x - 1 < ⌊x⌋ ≤ x ≤ ⌈x⌉ < x + 1"
        },
        {
          "type": "example",
          "title": "Các tính chất (x, y ∈ ℝ; n ∈ ℤ)",
          "content": [
            "⌊x + n⌋ = ⌊x⌋ + n: đúng.",
            "⌈x + n⌉ = ⌈x⌉ + n: đúng.",
            "⌊x + y⌋ = ⌊x⌋ + ⌊y⌋: không đúng với mọi x, y.",
            "⌈x + y⌉ = ⌈x⌉ + ⌈y⌉: không đúng với mọi x, y."
          ]
        },
        {
          "type": "example",
          "title": "Phản ví dụ (Counterexamples)",
          "content": [
            "Chọn x = 0,5 và y = 0,5.",
            "⌊x + y⌋ = ⌊1⌋ = 1, nhưng ⌊x⌋ + ⌊y⌋ = 0: hai vế khác nhau.",
            "⌈x + y⌉ = ⌈1⌉ = 1, nhưng ⌈x⌉ + ⌈y⌉ = 2: hai vế khác nhau."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ cơ bản",
          "content": [
            "⌊3.7⌋ = 3, ⌈3.7⌉ = 4",
            "⌊-2.3⌋ = -3, ⌈-2.3⌉ = -2"
          ]
        }
      ]
    },
    {
      "id": "sequences-summations",
      "title": "Dãy số và tổng (Sequences and Summations)",
      "content": [
        {
          "type": "text",
          "title": "Dãy số (Sequences)",
          "content": "Dãy số (Sequence) là danh sách có thứ tự các số hạng, thường ký hiệu (aₙ) với n = 1, 2, …; aₙ là số hạng ở vị trí n."
        },
        {
          "type": "table",
          "title": "Hai mẫu dãy thường gặp",
          "content": {
            "headers": [
              "Loại",
              "Công thức số hạng",
              "Tổng n số hạng, n ≥ 1"
            ],
            "rows": [
              [
                "Cấp số cộng (Arithmetic)",
                "aₙ = a₁ + (n−1)d; d là công sai",
                "Sₙ = n(a₁+aₙ)/2"
              ],
              [
                "Cấp số nhân (Geometric)",
                "aₙ = a₁r^(n−1); r là công bội",
                "r ≠ 1: Sₙ = a₁(1−rⁿ)/(1−r); r = 1: Sₙ = na₁"
              ]
            ]
          }
        },
        {
          "type": "example",
          "title": "Ví dụ: Dãy số",
          "content": [
            "(a) 1/2, −1/3, 1/4, −1/5, …: aₙ = (−1)ⁿ⁻¹/(n + 1), n ≥ 1.",
            "(b) −2, 1, 4, 7, 10, … là cấp số cộng (Arithmetic Progression): aₙ = −2 + 3(n − 1) = 3n − 5.",
            "(c) 1, 2, 2, 3, 3, 3, …: aₙ = ⌈(√(8n + 1) − 1)/2⌉, n ≥ 1. Căn bao trùm toàn bộ 8n + 1.",
            "(d) 1, 1, 2, 3, 5, 8, … là dãy Fibonacci: a₁ = a₂ = 1; aₙ = aₙ₋₁ + aₙ₋₂ với n ≥ 3."
          ]
        },
        {
          "type": "theorem",
          "title": "Ký hiệu tổng (Summations)",
          "content": [
            "Ký hiệu: Σᵢ₌ₘⁿ aᵢ = aₘ + aₘ₊₁ + … + aₙ, với m ≤ n.",
            "Tính tuyến tính: các tổng bên dưới dùng cùng cận và cùng chỉ số.",
            "Σᵢ₌ₘⁿ (aᵢ + bᵢ) = Σᵢ₌ₘⁿ aᵢ + Σᵢ₌ₘⁿ bᵢ.",
            "Σᵢ₌ₘⁿ kaᵢ = k Σᵢ₌ₘⁿ aᵢ, với k là hằng số."
          ]
        },
        {
          "type": "formula",
          "title": "Các công thức tổng quan trọng",
          "content": [
            "Σᵢ₌₁ⁿ i = n(n+1)/2",
            "Σᵢ₌₁ⁿ i² = n(n+1)(2n+1)/6",
            "Σᵢ₌₁ⁿ i³ = [n(n+1)/2]²",
            "Σᵢ₌₀ⁿ arⁱ = a(r^(n+1)−1)/(r−1), nếu r ≠ 1.",
            "Nếu r = 1: Σᵢ₌₀ⁿ arⁱ = a(n+1)."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Tính tổng",
          "content": [
            "1. Tổng cấp số nhân — Σᵢ₌₁¹⁰⁰ 3ⁱ/4^(i+1)\n= (1/4) Σᵢ₌₁¹⁰⁰ (3/4)ⁱ\n= (1/4) × (3/4)[1−(3/4)¹⁰⁰]/(1−3/4)\n= (3/4)[1−(3/4)¹⁰⁰].",
            "2. Tổng khử liên tiếp — Σᵢ₌₁¹⁰⁰ 1/[i(i+1)]\n1/[i(i+1)] = 1/i − 1/(i+1).\nTổng = (1−1/2) + (1/2−1/3) + … + (1/100−1/101)\n= 1−1/101 = 100/101.",
            "3. Tổng kép — Σᵢ₌₁² Σⱼ₌₀² (i+2j)\nTổng bên trong = i + (i+2) + (i+4) = 3i+6.\nTổng bên ngoài = 9+12 = 21."
          ]
        },
        {
          "type": "note",
          "title": "📘 Bài tập: Dãy số lặp (k xuất hiện k lần)",
          "content": [
            "Dãy: 1, 2, 2, 3, 3, 3, 4, 4, 4, 4, ...",
            "Công thức: Tìm k sao cho k(k-1)/2 < n ≤ k(k+1)/2",
            "Ước lượng nhanh: k ≈ √(2n)"
          ]
        },
        {
          "type": "table",
          "title": "Giải bài toán tìm aₙ",
          "content": {
            "headers": [
              "Tìm",
              "Tính √(2n)",
              "Kiểm tra k",
              "Tổng tích lũy",
              "Kết quả"
            ],
            "rows": [
              [
                "a₅₀₀",
                "√1000 ≈ 31.6",
                "k=31, k=32",
                "31→496, 32→528",
                "a₅₀₀ = 32"
              ],
              [
                "a₃₁₅",
                "√630 ≈ 25.1",
                "k=24, k=25",
                "24→300, 25→325",
                "a₃₁₅ = 25"
              ]
            ]
          }
        },
        {
          "type": "note",
          "title": "📘 Bài tập: Dãy 0-1 luân phiên",
          "content": [
            "Dãy: 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, ...",
            "Quy tắc: Khối k chứa k phần tử",
            "Giá trị: 0 nếu k lẻ, 1 nếu k chẵn"
          ]
        },
        {
          "type": "table",
          "title": "Giải bài toán tìm a₁₁₀, a₁₁₁",
          "content": {
            "headers": [
              "Bước",
              "Chi tiết"
            ],
            "rows": [
              [
                "1. Ước lượng k",
                "√(2×110) ≈ 14.8 → Kiểm tra k=14, k=15"
              ],
              [
                "2. Tổng khối 14",
                "1+2+...+14 = 14×15/2 = 105"
              ],
              [
                "3. Tổng khối 15",
                "105 + 15 = 120"
              ],
              [
                "4. Xác định vị trí",
                "105 < 110,111 ≤ 120 → Khối 15"
              ],
              [
                "5. Kết luận",
                "k=15 (lẻ) → a₁₁₀ = a₁₁₁ = 0"
              ]
            ]
          }
        },
        {
          "type": "note",
          "title": "📘 Bài tập: Dãy nhị phân",
          "content": [
            "Dãy: 1, 10, 11, 100, 101, 110, 111, 1000, ...",
            "Quy tắc: aₙ = biểu diễn nhị phân của n"
          ]
        },
        {
          "type": "example",
          "title": "Tìm a₅₀",
          "content": [
            "50 = 32 + 16 + 2 = 2⁵ + 2⁴ + 2¹",
            "50₁₀ = 110010₂",
            "→ a₅₀ = 110010"
          ]
        }
      ]
    },
    {
      "id": "matrices",
      "title": "Ma trận và phép toán Boolean (Matrices and Boolean Operations)",
      "content": [
        {
          "type": "text",
          "title": "Ma trận là bảng có thứ tự",
          "content": "Ma trận gom dữ liệu thành hàng và cột. Trong quan hệ hay đồ thị, ô (i,j) ghi có liên hệ từ đối tượng i tới j hay không. Phải cố định thứ tự hàng/cột trước khi lập bảng."
        },
        {
          "type": "theorem",
          "title": "Kích thước và các phép toán",
          "content": [
            "A = [aᵢⱼ] kích thước m × n có m hàng, n cột; aᵢⱼ là phần tử hàng i, cột j.",
            "A + B chỉ xác định khi cùng kích thước: cộng từng ô. Aᵀ là chuyển vị: đổi hàng thành cột.",
            "Nếu A cỡ m × k và B cỡ k × n, tích AB cỡ m × n có (AB)ᵢⱼ = Σₛ₌₁ᵏ aᵢₛbₛⱼ. Nhân hàng i của A với cột j của B rồi cộng. AB thường khác BA."
          ]
        },
        {
          "type": "example",
          "title": "Nhân thông thường và Boolean",
          "content": [
            "Cho A = [[1,1],[0,1]], B = [[1,0],[1,1]]. Ô (1,1) của AB bằng 1×1 + 1×1 = 2; AB = [[2,1],[1,1]].",
            "Tích Boolean A ⊙ B thay nhân bằng ∧, cộng bằng ∨. Khi đó A ⊙ B = [[1,1],[1,1]]. Tích thông thường đếm số lựa chọn trung gian; tích Boolean chỉ kiểm tra có ít nhất một lựa chọn."
          ]
        },
        {
          "type": "note",
          "title": "Lũy thừa ma trận và quan hệ",
          "content": [
            "Aʳ chỉ dùng cho ma trận vuông. A⁰ = I, với I có 1 trên đường chéo và 0 ở nơi khác.",
            "Ma trận quan hệ M có mᵢⱼ=1 ⇔ aᵢRaⱼ. Phản xạ: đường chéo toàn 1; đối xứng: M = Mᵀ; bắc cầu: mọi ô 1 của M ⊙ M cũng phải là ô 1 của M.",
            "Bao đóng bắc cầu (Transitive Closure) bổ sung các cặp nối được bằng ít nhất một bước. Trên tập n phần tử, dùng hợp Boolean M, M², …, Mⁿ để bao gồm cả chu trình."
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      "id": "q2-1",
      "question": "The set {1, 1, 2, 3} has 4 distinct elements.",
      "questionVi": "Tập {1, 1, 2, 3} có 4 phần tử phân biệt.",
      "answer": false,
      "explanation": "Tập hợp không đếm lặp: {1, 1, 2, 3} = {1, 2, 3}, có 3 phần tử."
    },
    {
      "id": "q2-2",
      "question": "The empty set (Ø) is a subset of every set.",
      "questionVi": "Tập rỗng Ø là tập con của mọi tập hợp.",
      "answer": true,
      "explanation": "Ø ⊆ A với mọi A, kể cả A = Ø."
    },
    {
      "id": "q2-3",
      "question": "If Set A has 3 elements, its Power Set P(A) has 6 elements.",
      "questionVi": "Nếu A có 3 phần tử thì tập lũy thừa P(A) có 6 phần tử.",
      "answer": false,
      "explanation": "|P(A)| = 2³ = 8, không phải 6."
    },
    {
      "id": "q2-4",
      "question": "For any two sets A and B, A × B = B × A.",
      "questionVi": "Với mọi tập A, B, ta có A × B = B × A.",
      "answer": false,
      "explanation": "Tích Descartes xét thứ tự: (1,2) ≠ (2,1). Hai tích chỉ bằng nhau nếu A = B hoặc ít nhất một tập rỗng."
    },
    {
      "id": "q2-5",
      "question": "A ∩ B is the set of elements that are in A OR in B.",
      "questionVi": "A ∩ B gồm các phần tử thuộc A hoặc thuộc B.",
      "answer": false,
      "explanation": "Giao đòi hỏi thuộc cả A và B; “hoặc” tương ứng với hợp A ∪ B."
    },
    {
      "id": "q2-6",
      "question": "If A ⊆ B, then A ∪ B = B.",
      "questionVi": "Nếu A ⊆ B thì A ∪ B = B.",
      "answer": true,
      "explanation": "Mọi phần tử A đã thuộc B nên phép hợp không thêm phần tử mới vào B."
    },
    {
      "id": "q2-7",
      "question": "The difference A - B contains elements found in B but not in A.",
      "questionVi": "Hiệu A − B gồm các phần tử thuộc B nhưng không thuộc A.",
      "answer": false,
      "explanation": "A − B gồm các phần tử thuộc A nhưng không thuộc B; câu hỏi mô tả B − A."
    },
    {
      "id": "q2-8",
      "question": "Double negation law states that the complement of the complement of A is A itself.",
      "questionVi": "Phần bù của phần bù của A bằng chính A.",
      "answer": true,
      "explanation": "Lấy phần bù hai lần trong cùng tập vũ trụ cho (Aᶜ)ᶜ = A."
    },
    {
      "id": "q2-9",
      "question": "For any finite sets A and B, |A ∪ B| = |A| + |B|.",
      "questionVi": "Với các tập hữu hạn A, B, |A ∪ B| = |A| + |B| luôn đúng.",
      "answer": false,
      "explanation": "Phải trừ phần giao: |A ∪ B| = |A| + |B| − |A ∩ B|. Công thức trong câu hỏi chỉ đúng khi hai tập rời nhau."
    },
    {
      "id": "q2-10",
      "question": "A function f: A→B is a relation where every element in A is assigned to exactly one element in B.",
      "questionVi": "Hàm f: A → B gán mỗi phần tử A với đúng một phần tử B.",
      "answer": true,
      "explanation": "Đây là định nghĩa của hàm số; các phần tử khác nhau của A có thể cùng ảnh."
    },
    {
      "id": "q2-11",
      "question": "f(x) = x² is a one-to-one function from integers to integers.",
      "questionVi": "f: ℤ → ℤ, f(x) = x² là đơn ánh.",
      "answer": false,
      "explanation": "f(1) = f(−1) = 1 dù 1 ≠ −1 nên không đơn ánh."
    },
    {
      "id": "q2-12",
      "question": "A bijection must be both one-to-one and onto.",
      "questionVi": "Song ánh phải vừa đơn ánh vừa toàn ánh.",
      "answer": true,
      "explanation": "Song ánh là hàm có đồng thời cả hai tính chất này."
    },
    {
      "id": "q2-13",
      "question": "The floor function ⌊-2.1⌋ equals -2.",
      "questionVi": "⌊−2.1⌋ = −2.",
      "answer": false,
      "explanation": "Hàm sàn lấy số nguyên lớn nhất ≤ −2,1, nên kết quả là −3."
    },
    {
      "id": "q2-14",
      "question": "The ceiling function ⌈0.5⌉ equals 1.",
      "questionVi": "⌈0.5⌉ = 1.",
      "answer": true,
      "explanation": "Số nguyên nhỏ nhất ≥ 0,5 là 1."
    },
    {
      "id": "q2-15",
      "question": "A sequence is an unordered list of elements.",
      "questionVi": "Dãy số là một danh sách không xét thứ tự.",
      "answer": false,
      "explanation": "Dãy số có thứ tự; vị trí của từng số hạng có ý nghĩa."
    },
    {
      "id": "q2-16",
      "question": "In a geometric progression with nonzero terms, the ratio of consecutive terms is constant.",
      "questionVi": "Trong cấp số nhân có các số hạng khác 0, tỉ số hai số hạng liên tiếp không đổi.",
      "answer": true,
      "explanation": "Tỉ số này là công bội r; điều kiện khác 0 giúp phép chia xác định."
    },
    {
      "id": "q2-17",
      "question": "The sum of the first n positive integers is n(n+1)/2.",
      "questionVi": "Tổng n số nguyên dương đầu tiên bằng n(n+1)/2.",
      "answer": true,
      "explanation": "1 + 2 + … + n = n(n+1)/2 với n nguyên dương."
    },
    {
      "id": "q2-18",
      "question": "∑(aᵢ + bᵢ) = ∑aᵢ × ∑bᵢ.",
      "questionVi": "∑(aᵢ + bᵢ) = ∑aᵢ × ∑bᵢ.",
      "answer": false,
      "explanation": "Với cùng cận tổng: ∑(aᵢ + bᵢ) = ∑aᵢ + ∑bᵢ, dùng phép cộng."
    },
    {
      "id": "q2-19",
      "question": "The function f: ℝ → ℝ, f(x) = x³ is surjective.",
      "questionVi": "Hàm f: ℝ → ℝ, f(x) = x³ là toàn ánh.",
      "answer": true,
      "explanation": "Với mỗi y ∈ ℝ, chọn x = ∛y thì f(x) = y."
    },
    {
      "id": "q2-20",
      "question": "The cardinality of the integers (ℤ) is Infinite.",
      "questionVi": "Tập số nguyên ℤ có lực lượng vô hạn.",
      "answer": true,
      "explanation": "ℤ là một tập vô hạn đếm được."
    },
    {
      "id": "q2-21",
      "question": "f: ℝ → ℝ, f(x) = x² is one-to-one (injective).",
      "questionVi": "f: ℝ → ℝ, f(x) = x² là đơn ánh.",
      "answer": false,
      "explanation": "f(1) = f(−1) = 1 là phản ví dụ."
    },
    {
      "id": "q2-22",
      "question": "f: ℝ⁺ → ℝ⁺, f(x) = x² is one-to-one (injective).",
      "questionVi": "f: ℝ⁺ → ℝ⁺, f(x) = x² là đơn ánh.",
      "answer": true,
      "explanation": "Hàm tăng nghiêm ngặt trên ℝ⁺ = (0, ∞), nên đầu vào khác nhau có ảnh khác nhau."
    },
    {
      "id": "q2-23",
      "question": "f: ℝ → ℝ, f(x) = x³ is a bijection.",
      "questionVi": "f: ℝ → ℝ, f(x) = x³ là song ánh.",
      "answer": true,
      "explanation": "Hàm tăng nghiêm ngặt nên đơn ánh; mọi y có nghịch ảnh ∛y nên toàn ánh."
    },
    {
      "id": "q2-24",
      "question": "f: ℝ → ℤ, f(x) = ⌊2x⌋ is onto (surjective).",
      "questionVi": "f: ℝ → ℤ, f(x) = ⌊2x⌋ là toàn ánh.",
      "answer": true,
      "explanation": "Với mỗi k ∈ ℤ, f(k/2) = k."
    },
    {
      "id": "q2-25",
      "question": "f: ℝ → ℤ, f(x) = 2⌊x⌋ is onto (surjective).",
      "questionVi": "f: ℝ → ℤ, f(x) = 2⌊x⌋ là toàn ánh.",
      "answer": false,
      "explanation": "Tập giá trị chỉ gồm các số nguyên chẵn, bỏ sót mọi số nguyên lẻ."
    },
    {
      "id": "q2-26",
      "question": "There exists a bijection from a set of 5 elements to a set of 7 elements.",
      "questionVi": "Tồn tại song ánh từ tập 5 phần tử đến tập 7 phần tử.",
      "answer": false,
      "explanation": "Hai tập hữu hạn chỉ có thể song ánh khi có cùng số phần tử."
    },
    {
      "id": "q2-27",
      "question": "f: ℤ×ℤ → ℤ, f(m,n) = m + n is onto (surjective).",
      "questionVi": "f: ℤ × ℤ → ℤ, f(m,n) = m + n là toàn ánh.",
      "answer": true,
      "explanation": "Với mọi k ∈ ℤ, chọn (m,n) = (k,0) thì f(m,n) = k."
    },
    {
      "id": "q2-28",
      "question": "f: ℤ×ℤ → ℤ, f(m,n) = m + n is one-to-one (injective).",
      "questionVi": "f: ℤ × ℤ → ℤ, f(m,n) = m + n là đơn ánh.",
      "answer": false,
      "explanation": "Hai đầu vào (1,2) và (0,3) khác nhau nhưng cùng ảnh 3."
    },
    {
      "id": "q2-29",
      "question": "There exists a bijection from the set of even integers to the set of odd integers.",
      "questionVi": "Tồn tại song ánh từ tập số nguyên chẵn đến tập số nguyên lẻ.",
      "answer": true,
      "explanation": "f(n) = n + 1 là song ánh; hàm ngược là g(n) = n − 1."
    },
    {
      "id": "q2-30",
      "question": "If f: A → B is a bijection, then f has an inverse function f⁻¹: B → A.",
      "questionVi": "Nếu f: A → B là song ánh thì tồn tại hàm ngược f⁻¹: B → A.",
      "answer": true,
      "explanation": "Mỗi y ∈ B có đúng một nghịch ảnh x ∈ A, nên f⁻¹(y) = x được xác định duy nhất."
    },
    {
      "id": "q2-31",
      "question": "A relation can be both symmetric and antisymmetric.",
      "questionVi": "Một quan hệ có thể vừa đối xứng vừa phản đối xứng.",
      "answer": true,
      "explanation": "Quan hệ bằng nhau chỉ gồm các cặp (a,a) thỏa cả hai tính chất."
    },
    {
      "id": "q2-32",
      "question": "The relation aRb iff a divides b is an equivalence relation on {1,2,3,6}.",
      "questionVi": "Quan hệ chia hết trên {1,2,3,6} là quan hệ tương đương.",
      "answer": false,
      "explanation": "Đây là thứ tự bộ phận. 1 là ước của 2 nhưng 2 không là ước của 1 nên không đối xứng."
    },
    {
      "id": "q2-33",
      "question": "For A = [[1,1],[0,1]], the (1,2) entry of A² is 2 under ordinary multiplication.",
      "questionVi": "Với A = [[1,1],[0,1]], ô (1,2) của A² bằng 2 khi nhân thông thường.",
      "answer": true,
      "explanation": "Ô (1,2) = 1×1 + 1×1 = 2; tích Boolean ở ô này chỉ bằng 1."
    }
  ]
};
