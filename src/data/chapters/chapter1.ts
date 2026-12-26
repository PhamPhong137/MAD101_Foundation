import type { Chapter } from '../../types';

export const chapter1: Chapter = {
  id: 'chapter-1',
  number: 1,
  title: 'Logic and Proofs',
  titleVi: "Logic và chứng minh",
  description: "Nền tảng về logic mệnh đề, lượng từ, và các phương pháp chứng minh. Học ý tưởng → đọc ký hiệu → làm ví dụ → tự kiểm tra.",
  icon: '🧠',
  color: 'from-blue-500 to-cyan-500',
  topics: [
    {
      id: '1.1-propositional-logic',
      title: "1.1 Logic mệnh đề (Propositional Logic)",
      content: [
        {
          "type": "text",
          "title": "Hiểu ý tưởng trước",
          "content": "Logic giúp biến câu nói thành điều kiện có thể kiểm tra. Ví dụ p: “trời mưa”, q: “đường ướt”. Khi ghép p và q, ta quan tâm giá trị đúng/sai chứ không đo mức độ mưa."
        },
        {
          "type": "note",
          "title": "Ký hiệu cần đọc được",
          "content": [
            "p, q, r: các mệnh đề; T (True): đúng; F (False): sai.",
            "¬: không; ∧: và.",
            "∨: hoặc bao hàm; ⊕: đúng một trong hai.",
            "→: nếu…thì; ↔: khi và chỉ khi."
          ]
        },
        {
          "type": "text",
          "content": "Mệnh đề (Proposition) là một câu khẳng định có giá trị chân lý xác định: đúng hoặc sai."
        },
        {
          "type": "example",
          "title": "Ví dụ: Đâu là mệnh đề?",
          "content": [
            "❌ “Great!” (Tuyệt quá!) → Câu cảm thán, không phải mệnh đề.",
            "✅ “Tokyo is the capital of Japan” (Tokyo là thủ đô của Nhật Bản) → Mệnh đề đúng.",
            "❌ “What time is it?” (Bây giờ là mấy giờ?) → Câu hỏi, không phải mệnh đề.",
            "✅ “It is now 3pm” (Bây giờ là 3 giờ chiều) → Mệnh đề khi xác định thời điểm và ngữ cảnh.",
            "✅ “1 + 7 = 9” → Mệnh đề sai.",
            "❌ “x + 1 = 3” → Hàm mệnh đề có biến tự do; chưa phải mệnh đề nếu chưa gán giá trị hoặc lượng hóa x."
          ]
        },
        {
          "type": "theorem",
          "title": "Mệnh đề phức hợp (Compound Propositions)",
          "content": "Cho p, q là các mệnh đề. Ta có thể kết hợp chúng bằng các toán tử logic."
        },
        {
          "type": "table",
          "title": "Bảng toán tử logic",
          "content": {
            "headers": [
              "Toán tử",
              "Ký hiệu",
              "Định nghĩa"
            ],
            "rows": [
              [
                "Phủ định (Negation)",
                "¬p",
                "Đúng nếu p sai; sai nếu p đúng"
              ],
              [
                "Phép hội — Và (Conjunction)",
                "p ∧ q",
                "Đúng khi cả p và q đều đúng"
              ],
              [
                "Phép tuyển — Hoặc (Disjunction)",
                "p ∨ q",
                "Sai khi cả p và q đều sai; đúng trong các trường hợp còn lại"
              ],
              [
                "Phép tuyển loại — Hoặc loại trừ (Exclusive OR)",
                "p ⊕ q",
                "Đúng khi đúng một trong hai mệnh đề p, q đúng"
              ],
              [
                "Phép kéo theo (Conditional)",
                "p → q",
                "Sai khi p đúng và q sai; đúng trong các trường hợp còn lại"
              ],
              [
                "Phép tương đương (Biconditional)",
                "p ↔ q",
                "Đúng khi p và q có cùng giá trị chân lý"
              ]
            ]
          }
        },
        {
          "type": "table",
          "title": "Bảng chân trị đầy đủ — T: đúng (True), F: sai (False)",
          "content": {
            "headers": [
              "p",
              "q",
              "¬p",
              "p∧q",
              "p∨q",
              "p⊕q",
              "p→q",
              "p↔q"
            ],
            "rows": [
              [
                "T",
                "T",
                "F",
                "T",
                "T",
                "F",
                "T",
                "T"
              ],
              [
                "T",
                "F",
                "F",
                "F",
                "T",
                "T",
                "F",
                "F"
              ],
              [
                "F",
                "T",
                "T",
                "F",
                "T",
                "T",
                "T",
                "F"
              ],
              [
                "F",
                "F",
                "T",
                "F",
                "F",
                "F",
                "T",
                "T"
              ]
            ]
          }
        },
        {
          "type": "note",
          "title": "⭐ Các cách diễn đạt p → q",
          "content": [
            "If p then q — Nếu p thì q.",
            "q if p — q nếu p.",
            "p is sufficient for q — p là điều kiện đủ của q.",
            "q is necessary for p — q là điều kiện cần của p.",
            "p only if q — p chỉ khi q.",
            "q whenever p — q mỗi khi p.",
            "q follows from p — q suy ra từ p.",
            "q unless ¬p — q trừ khi ¬p; tương đương p → q."
          ]
        },
        {
          "type": "theorem",
          "title": "Các dạng liên quan của p → q",
          "content": [
            "Mệnh đề đảo (Converse): q → p",
            "Mệnh đề phản (Inverse): ¬p → ¬q",
            "Mệnh đề phản đảo (Contrapositive): ¬q → ¬p, tương đương với p → q"
          ]
        },
        {
          "type": "note",
          "title": "Vì sao tiền đề sai thì p → q vẫn đúng?",
          "content": "p → q chỉ cam kết: khi p đúng thì q phải đúng. Trường hợp p sai không phá vỡ cam kết. Đây là kéo theo vật chất (Material Implication), không tự khẳng định quan hệ nhân quả."
        },
        {
          "type": "table",
          "title": "Đọc biểu thức theo thứ tự (Precedence)",
          "content": {
            "headers": [
              "Mức ưu tiên",
              "Toán tử",
              "Cách tránh nhầm"
            ],
            "rows": [
              [
                "Cao nhất",
                "¬",
                "¬p ∧ q nghĩa là (¬p) ∧ q"
              ],
              [
                "Tiếp theo",
                "∧, rồi ∨",
                "p ∨ q ∧ r nghĩa là p ∨ (q ∧ r)"
              ],
              [
                "Sau đó",
                "→, rồi ↔",
                "p ∨ q → r nghĩa là (p ∨ q) → r"
              ],
              [
                "Khi có ⊕ hoặc nhiều phép → liên tiếp",
                "Dùng ngoặc tường minh",
                "Không mặc định một quy ước XOR hay tính kết hợp chung cho mọi tài liệu."
              ]
            ]
          }
        },
        {
          "type": "example",
          "title": "Lập bảng chân trị từng cột",
          "content": [
            "Với n biến mệnh đề độc lập, bảng có 2ⁿ hàng. Liệt kê mọi phép gán trước, rồi tính từ biểu thức trong ngoặc ra ngoài.",
            "Ví dụ (p ∨ q) → ¬p: lập cột p ∨ q, cột ¬p, cuối cùng cột →. Hàng p = T, q = F cho T → F = F."
          ]
        }
      ]
    },
    {
      id: '1.2-propositional-equivalences',
      title: "1.2 Tương đương logic (Propositional Equivalences)",
      content: [
        {
          "type": "theorem",
          "title": "Phân loại mệnh đề",
          "content": [
            "Hằng đúng (Tautology): đúng với mọi phép gán giá trị chân lý, ví dụ p ∨ ¬p",
            "Hằng sai (Contradiction): sai với mọi phép gán giá trị chân lý, ví dụ p ∧ ¬p",
            "Mệnh đề khả biến (Contingency): đúng với một số phép gán và sai với những phép gán khác"
          ]
        },
        {
          "type": "formula",
          "content": "Tương đương logic (Logical Equivalence): p ≡ q khi và chỉ khi p ↔ q là hằng đúng."
        },
        {
          "type": "table",
          "title": "Các luật tương đương logic (Logical Equivalences)",
          "content": {
            "headers": [
              "Tên luật",
              "Công thức"
            ],
            "rows": [
              [
                "Luật phủ định kép (Double negation)",
                "¬(¬p) ≡ p"
              ],
              [
                "Luật đồng nhất (Identity)",
                "p ∧ T ≡ p\np ∨ F ≡ p"
              ],
              [
                "Luật thống trị (Domination)",
                "p ∨ T ≡ T\np ∧ F ≡ F"
              ],
              [
                "Luật phủ định (Negation)",
                "p ∨ ¬p ≡ T\np ∧ ¬p ≡ F"
              ],
              [
                "Luật lũy đẳng (Idempotent)",
                "p ∨ p ≡ p\np ∧ p ≡ p"
              ],
              [
                "Luật giao hoán (Commutative)",
                "p ∨ q ≡ q ∨ p\np ∧ q ≡ q ∧ p"
              ],
              [
                "Luật kết hợp (Associative)",
                "(p ∨ q) ∨ r ≡ p ∨ (q ∨ r)\n(p ∧ q) ∧ r ≡ p ∧ (q ∧ r)"
              ],
              [
                "Luật phân phối (Distributive)",
                "p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)\np ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)"
              ],
              [
                "Luật De Morgan ⭐",
                "¬(p ∧ q) ≡ ¬p ∨ ¬q\n¬(p ∨ q) ≡ ¬p ∧ ¬q"
              ],
              [
                "Luật hấp thụ (Absorption)",
                "p ∨ (p ∧ q) ≡ p\np ∧ (p ∨ q) ≡ p"
              ]
            ]
          }
        },
        {
          "type": "note",
          "title": "📝 Các công thức quan trọng",
          "content": [
            "p → q ≡ ¬p ∨ q — Luật khử phép kéo theo (Implication Law).",
            "p ↔ q ≡ (p → q) ∧ (q → p) — Phép tương đương (Biconditional).",
            "p ⊕ q ≡ ¬(p ↔ q) — Phép tuyển loại (XOR).",
            "p → q ≡ ¬q → ¬p — Mệnh đề phản đảo (Contrapositive)."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ 1: Chứng minh ¬(p ∨ (¬p ∧ q)) ≡ ¬p ∧ ¬q",
          "content": [
            "1. Phủ định phép OR — De Morgan\n¬(p ∨ (¬p ∧ q)) ≡ ¬p ∧ ¬(¬p ∧ q).",
            "2. De Morgan và phủ định kép\n≡ ¬p ∧ (p ∨ ¬q).",
            "3. Phân phối và rút gọn\n≡ (¬p ∧ p) ∨ (¬p ∧ ¬q)\n≡ F ∨ (¬p ∧ ¬q)\n≡ ¬p ∧ ¬q."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ 2: Chứng minh (p ∧ q) → (p ∨ q) là hằng đúng",
          "content": [
            "1. Khử phép kéo theo\n(p ∧ q) → (p ∨ q) ≡ ¬(p ∧ q) ∨ (p ∨ q).",
            "2. De Morgan, giao hoán và kết hợp\n≡ (¬p ∨ ¬q) ∨ (p ∨ q)\n≡ (¬p ∨ p) ∨ (¬q ∨ q).",
            "3. Kết luận\n≡ T ∨ T ≡ T. Biểu thức luôn đúng."
          ]
        },
        {
          "type": "theorem",
          "title": "Tính thỏa được (Satisfiability)",
          "content": [
            "Biểu thức thỏa được nếu có ít nhất một phép gán làm nó đúng; không thỏa được nếu mọi phép gán đều sai.",
            "Hằng đúng thì thỏa được; thỏa được chưa chắc hằng đúng. Ví dụ p ∧ q chỉ đúng khi cả hai đúng."
          ]
        }
      ]
    },
    {
      id: '1.3-predicates-quantifiers',
      title: "1.3 Vị từ và lượng từ (Predicates and Quantifiers)",
      content: [
        {
          "type": "text",
          "title": "Hiểu ý tưởng trước",
          "content": "“Mọi người đều đạt” và “có ít nhất một người đạt” cần lượng từ khác nhau. Trước khi xét đúng/sai, phải biết đang nói về những đối tượng nào."
        },
        {
          "type": "note",
          "title": "Ký hiệu cần đọc được",
          "content": [
            "Miền xác định (Domain): tập các đối tượng mà biến được phép nhận. ℤ: số nguyên; ℝ: số thực; ∀: với mọi; ∃: tồn tại.",
            "∀x∈D P(x) nghĩa là xét tất cả x trong D; ∃x∈D P(x) chỉ cần tìm một nhân chứng."
          ]
        },
        {
          "type": "text",
          "content": "Câu “x > 3” chứa biến tự do nên chưa phải mệnh đề. Nó trở thành mệnh đề khi gán giá trị cho x hoặc dùng lượng từ với miền xác định."
        },
        {
          "type": "theorem",
          "title": "Hàm mệnh đề (Propositional Function)",
          "content": [
            "Hàm mệnh đề (Propositional Function) P(x) là phát biểu chứa biến x, ví dụ P(x): “x > 3”.",
            "x là biến (Variable); vị từ (Predicate) mô tả tính chất “lớn hơn 3”.",
            "Trên miền số thực: P(0) sai, P(5) đúng."
          ]
        },
        {
          "type": "note",
          "title": "Vị từ nhiều biến (Multi-variable Predicate)",
          "content": "Vị từ có thể có nhiều biến. Ví dụ R(x, y, z): “x + y < z”, với x, y, z là các biến."
        },
        {
          "type": "table",
          "title": "Lượng từ (Quantifiers)",
          "content": {
            "headers": [
              "Ký hiệu",
              "Tên",
              "Ý nghĩa",
              "Đúng khi"
            ],
            "rows": [
              [
                "∀x P(x)",
                "Lượng từ phổ dụng (Universal)",
                "Với mọi x, P(x) đúng",
                "P(x) đúng với mọi x trong miền xác định"
              ],
              [
                "∃x P(x)",
                "Lượng từ tồn tại (Existential)",
                "Tồn tại x sao cho P(x) đúng",
                "Có ít nhất một x trong miền xác định làm P(x) đúng"
              ]
            ]
          }
        },
        {
          "type": "theorem",
          "title": "Phủ định lượng từ ⭐",
          "content": [
            "¬∀x P(x) ≡ ∃x ¬P(x)",
            "¬∃x P(x) ≡ ∀x ¬P(x)"
          ]
        },
        {
          "type": "theorem",
          "title": "Phủ định biểu thức có lượng từ (Negating Quantified Expressions)",
          "content": [
            "Để phủ định biểu thức có lượng từ:",
            "1. Đổi ∀ thành ∃ và ngược lại.",
            "2. Phủ định vị từ bên trong."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Viết lại ¬∀x(P(x) → Q(x)) sao cho ¬ đứng trước các vị từ",
          "content": [
            "¬∀x(P(x) → Q(x))",
            "≡ ∃x ¬(P(x) → Q(x))  [Phủ định ∀ → ∃]",
            "≡ ∃x ¬(¬P(x) ∨ Q(x))  [p → q ≡ ¬p ∨ q]",
            "≡ ∃x (P(x) ∧ ¬Q(x))  [De Morgan] ✓"
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Cho x là số thực. Xác định giá trị chân lý:",
          "content": [
            "❌ (a) ∀x((x > 0) → (x² ≥ x)) = Sai (F) (phản ví dụ x = 0,5: x > 0 đúng nhưng x² = 0,25 < 0,5, nên phép kéo theo sai)",
            "❌ (b) ∀x((x > 0) ∧ (x² ≥ x)) = Sai (F) (x = -1 không thỏa)",
            "✅ (c) ∀x((x > 0) ∨ (x² ≥ x)) = Đúng (T) (mọi x đều thỏa ít nhất 1 vế)",
            "✅ (d) ∃x((x > 0) → (x² ≥ x)) = Đúng (T) (tồn tại x = 2 thỏa)",
            "✅ (e) ∃x((x > 0) ∧ (x² ≥ x)) = Đúng (T) (x = 2: 2 > 0 và 4 ≥ 2)",
            "✅ (f) ∃x((x > 0) ∨ (x² ≥ x)) = Đúng (T) (x = 1 thỏa)"
          ]
        },
        {
          "type": "example",
          "title": "Miền thay đổi làm đáp án thay đổi",
          "content": [
            "∃x (x² = 2) đúng trên ℝ vì x = √2, nhưng sai trên ℤ. Không được bỏ qua miền xác định.",
            "Trên miền số nguyên: ∀x (Even(x) → Even(x²)) nói “mọi số chẵn có bình phương chẵn”. Dùng ∧ sẽ buộc mọi số nguyên đều chẵn."
          ]
        },
        {
          "type": "note",
          "title": "Miền rỗng và biến tự do",
          "content": [
            "Trên miền rỗng, ∀x P(x) đúng theo quy ước, còn ∃x P(x) sai. Các ví dụ người học trong chương mặc định miền không rỗng trừ khi nói rõ.",
            "Một biểu thức có thể còn biến tự do sau lượng hóa. ∀x P(x,y) vẫn phụ thuộc y nếu y chưa được gán hoặc lượng hóa."
          ]
        }
      ]
    },
    {
      id: '1.4-nested-quantifiers',
      title: "1.4 Lượng từ lồng nhau (Nested Quantifiers)",
      content: [
        {
          "type": "table",
          "title": "📚 Ý nghĩa các lượng từ lồng nhau",
          "content": {
            "headers": [
              "Biểu thức",
              "Ý nghĩa"
            ],
            "rows": [
              [
                "∀x∀y P(x,y)",
                "Với mọi x và mọi y, P(x,y) đúng."
              ],
              [
                "∀x∃y P(x,y)",
                "Với mỗi x, tồn tại y (có thể phụ thuộc x) sao cho P(x,y) đúng."
              ],
              [
                "∃x∀y P(x,y)",
                "Tồn tại một x sao cho P(x,y) đúng với mọi y."
              ],
              [
                "∃x∃y P(x,y)",
                "Tồn tại x và y sao cho P(x,y) đúng."
              ]
            ]
          }
        },
        {
          "type": "note",
          "title": "⚠️ Thứ tự lượng từ rất quan trọng",
          "content": "Hai thứ tự lượng từ này không tương đương nói chung; một số vị từ cụ thể vẫn có thể khiến chúng cùng đúng hoặc cùng sai."
        },
        {
          "type": "image",
          "title": "Đổi thứ tự lượng từ — Chọn y riêng hay chung?",
          "imageSrc": "/images/chapter1/quantifier-grid.svg",
          "content": "Miền x = y = {1,2}; dấu ✓ biểu diễn x = y. Mỗi hàng có một ✓ nên ∀x∃y(x = y) đúng. Không cột nào toàn ✓ nên ∃y∀x(x = y) sai."
        },
        {
          "type": "table",
          "title": "Ví dụ: Giá trị chân lý với P(x,y) = \"x + y = 1\" trên ℝ",
          "content": {
            "headers": [
              "Biểu thức",
              "Giá trị",
              "Giải thích"
            ],
            "rows": [
              [
                "∀x∀y (x + y = 1)",
                "Sai (F)",
                "Không phải mọi cặp (x,y) có tổng = 1"
              ],
              [
                "∀x∃y (x + y = 1)",
                "Đúng (T)",
                "Với mỗi x, chọn y = 1 - x"
              ],
              [
                "∃x∀y (x + y = 1)",
                "Sai (F)",
                "Không tồn tại x cố định thỏa mọi y"
              ],
              [
                "∃x∃y (x + y = 1)",
                "Đúng (T)",
                "VD: x = 0, y = 1"
              ]
            ]
          }
        },
        {
          "type": "table",
          "title": "Dịch câu sang logic (Translate Sentences into Logic)",
          "content": {
            "headers": [
              "Câu tiếng Anh và nghĩa tiếng Việt",
              "Biểu thức logic"
            ],
            "rows": [
              [
                "Every student emails every other student.\nMỗi sinh viên gửi email cho mọi sinh viên khác.",
                "∀x∀y ((x ≠ y) → E(x,y))\nE(x,y): x gửi email cho y. Miền: sinh viên. Công thức không cấm cũng không bắt buộc email cho chính mình."
              ],
              [
                "Each student has a car or has a roommate who has a car.\nMỗi sinh viên có ô tô hoặc có một người cùng phòng có ô tô.",
                "∀x (C(x) ∨ ∃y(R(x,y) ∧ C(y)))\nC(x): x có ô tô; R(x,y): x và y cùng phòng."
              ],
              [
                "Exactly one student was born in Hanoi.\nCó đúng một sinh viên sinh tại Hà Nội.",
                "∃x (H(x) ∧ ∀y(H(y) → y = x))\nH(x): x sinh tại Hà Nội."
              ],
              [
                "Exactly two students were born in Hanoi.\nCó đúng hai sinh viên sinh tại Hà Nội.",
                "∃x∃y (x ≠ y ∧ H(x) ∧ H(y) ∧ ∀z(H(z) → (z = x ∨ z = y)))"
              ]
            ]
          }
        },
        {
          "type": "table",
          "title": "Phủ định lượng từ lồng nhau (Negating Nested Quantifiers)",
          "content": {
            "headers": [
              "Biểu thức gốc",
              "Phủ định"
            ],
            "rows": [
              [
                "∀x∀y P(x,y)",
                "∃x∃y ¬P(x,y)"
              ],
              [
                "∀x∃y P(x,y)",
                "∃x∀y ¬P(x,y)"
              ],
              [
                "∃x∀y P(x,y)",
                "∀x∃y ¬P(x,y)"
              ],
              [
                "∃x∃y P(x,y)",
                "∀x∀y ¬P(x,y)"
              ]
            ]
          }
        },
        {
          "type": "example",
          "title": "Ví dụ: Dịch và phủ định",
          "content": [
            "Câu: “For every real x, there is a real y such that x = y³.”",
            "Nghĩa: Với mọi số thực x, tồn tại số thực y sao cho x = y³.",
            "Dịch: ∀x∃y (x = y³), với x, y ∈ ℝ.",
            "Phủ định: ∃x∀y (x ≠ y³).",
            "Nghĩa phủ định: Tồn tại số thực x sao cho với mọi số thực y, x ≠ y³."
          ]
        }
      ]
    },
    {
      id: '1.5-rules-of-inference',
      title: "1.5 Quy tắc suy luận (Rules of Inference)",
      content: [
        {
          "type": "text",
          "content": "Một lập luận (Argument) gồm các tiền đề và một kết luận. Lập luận hợp lệ (Valid) khi không có trường hợp mọi tiền đề đều đúng mà kết luận sai; tương đương, phép kéo theo từ hội các tiền đề đến kết luận là hằng đúng. Suy luận sai dạng gọi là ngụy biện (Fallacy)."
        },
        {
          "type": "table",
          "title": "Bảng các quy tắc suy luận",
          "content": {
            "headers": [
              "Tên",
              "Quy tắc suy luận",
              "Hằng đúng (Tautology)"
            ],
            "rows": [
              [
                "Quy tắc thêm (Addition)",
                "p\n∴ p ∨ q",
                "p → (p ∨ q)"
              ],
              [
                "Quy tắc rút gọn (Simplification)",
                "p ∧ q\n∴ p",
                "(p ∧ q) → p"
              ],
              [
                "Modus Ponens ⭐",
                "p\np → q\n∴ q",
                "p ∧ (p → q) → q"
              ],
              [
                "Modus Tollens ⭐",
                "¬q\np → q\n∴ ¬p",
                "(¬q) ∧ (p → q) → ¬p"
              ],
              [
                "Tam đoạn luận giả định (Hypothetical Syllogism)",
                "p → q\nq → r\n∴ p → r",
                "(p → q) ∧ (q → r) → (p → r)"
              ],
              [
                "Tam đoạn luận tuyển (Disjunctive Syllogism)",
                "¬p\np ∨ q\n∴ q",
                "(p ∨ q) ∧ (¬p) → q"
              ],
              [
                "Quy tắc phân giải (Resolution)",
                "p ∨ q\n¬p ∨ r\n∴ q ∨ r",
                "(p ∨ q) ∧ (¬p ∨ r) → (q ∨ r)"
              ]
            ]
          }
        },
        {
          "type": "table",
          "title": "📚 Quy tắc suy luận với lượng từ (Quantified Statements)",
          "content": {
            "headers": [
              "Tên",
              "Quy tắc suy luận"
            ],
            "rows": [
              [
                "Thế phổ dụng (Universal Instantiation)",
                "∀x P(x)\n∴ P(c), với c là một phần tử bất kỳ của miền xác định."
              ],
              [
                "Khái quát hóa phổ dụng (Universal Generalization)",
                "Chứng minh P(c) với c tùy ý trong miền, không dùng giả thiết riêng về c.\n∴ ∀x P(x)."
              ],
              [
                "Thế tồn tại (Existential Instantiation)",
                "∃x P(x)\nDùng ký hiệu mới c cho một đối tượng thỏa P(c). Không được chọn c là đối tượng đã biết hoặc coi c là tùy ý."
              ],
              [
                "Khái quát hóa tồn tại (Existential Generalization)",
                "P(c) với một c thuộc miền xác định\n∴ ∃x P(x)."
              ]
            ]
          }
        },
        {
          "type": "note",
          "title": "⚠️ Ngụy biện (Fallacies) — Suy luận không hợp lệ",
          "content": [
            "Khẳng định hệ quả (Affirming the Consequent): từ p → q và q suy ra p là không hợp lệ.",
            "Phủ định tiền đề (Denying the Antecedent): từ p → q và ¬p suy ra ¬q là không hợp lệ."
          ]
        },
        {
          "type": "table",
          "title": "Ví dụ: Suy luận từ các giả thiết",
          "content": {
            "headers": [
              "Bước",
              "Mệnh đề",
              "Lý do"
            ],
            "rows": [
              [
                "Giả thiết",
                "“It is not sunny and it is cold.”\nTrời không nắng và trời lạnh.",
                "s: trời nắng; c: trời lạnh."
              ],
              [
                "Giả thiết",
                "“We go swimming only if it is sunny.”\nChúng tôi chỉ đi bơi khi trời nắng.",
                "w: đi bơi; w → s."
              ],
              [
                "Giả thiết",
                "“If we do not go swimming, we will play soccer.”\nNếu không đi bơi thì chúng tôi đá bóng.",
                "p: đá bóng; ¬w → p."
              ],
              [
                "Giả thiết",
                "“If we play soccer, we will go home by sunset.”\nNếu đá bóng thì chúng tôi về nhà trước hoặc lúc hoàng hôn.",
                "h: về nhà trước hoặc lúc hoàng hôn; p → h."
              ],
              [
                "1",
                "¬s ∧ c",
                "Giả thiết"
              ],
              [
                "2",
                "¬s",
                "Rút gọn từ (1)"
              ],
              [
                "3",
                "w → s",
                "Giả thiết"
              ],
              [
                "4",
                "¬w",
                "Modus Tollens từ (2), (3)"
              ],
              [
                "5",
                "¬w → p",
                "Giả thiết"
              ],
              [
                "6",
                "p",
                "Modus Ponens từ (4), (5)"
              ],
              [
                "7",
                "p → h",
                "Giả thiết"
              ],
              [
                "8",
                "h",
                "Modus Ponens từ (6), (7). Kết luận: chúng tôi về nhà trước hoặc lúc hoàng hôn."
              ]
            ]
          }
        },
        {
          "type": "note",
          "title": "Đừng nhầm hợp lệ và kết luận đúng",
          "content": [
            "∴ đọc là “do đó”; một quy tắc suy luận hợp lệ bảo toàn tính đúng khi mọi tiền đề đều đúng.",
            "Lập luận sai dạng vẫn có thể tình cờ kết luận đúng. Để bác tính hợp lệ, tìm một phép gán khiến mọi tiền đề đúng nhưng kết luận sai."
          ]
        }
      ]
    },
    {
      id: '1.6-introduction-to-proofs',
      title: "1.6 Nhập môn chứng minh (Introduction to Proofs)",
      content: [
        {
          type: 'text',
          content: 'Proof (Chứng minh) là một chuỗi các bước logic dẫn từ các tiền đề đến kết luận.'
        },
        {
          type: 'theorem',
          title: 'Các thành phần của chứng minh',
          content: [
            "Tiên đề (Axioms): các phát biểu được chấp nhận làm cơ sở",
            "Định nghĩa (Definitions): xác định nghĩa của các khái niệm",
            "Các định lý đã được chứng minh (Previously Proven Theorems)",
            "Quy tắc suy luận (Rules of Inference)"
          ]
        },
        {
          type: 'note',
          title: "Chứng minh trực tiếp (Direct Proof)",
          content: 'Để chứng minh p → q: Giả sử p đúng, sau đó dùng logic để chứng minh q đúng.'
        },
        {
          type: 'example',
          title: "Ví dụ: Chứng minh trực tiếp",
          content: [
            'CM: Nếu n lẻ thì n² lẻ',
            'Giả sử n lẻ → n = 2k + 1',
            'n² = (2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1',
            'Vậy n² có dạng 2m + 1 → n² lẻ ✓'
          ]
        }
      ]
    },
    {
      id: '1.7-proof-methods',
      title: "1.7 Phương pháp chứng minh (Proof Methods and Strategy)",
      content: [
        {
          "type": "theorem",
          "title": "Chứng minh bằng phản đảo (Proof by Contraposition)",
          "content": "Để CM p → q, ta CM ¬q → ¬p (vì p → q ≡ ¬q → ¬p)"
        },
        {
          "type": "theorem",
          "title": "Chứng minh bằng phản chứng (Proof by Contradiction)",
          "content": "Để CM p đúng, giả sử ¬p và chứng minh dẫn đến mâu thuẫn."
        },
        {
          "type": "example",
          "title": "VD: √2 là số vô tỉ",
          "content": [
            "1. Giả sử ngược lại\n√2 = a/b với a, b là số nguyên, b ≠ 0 và phân số tối giản.",
            "2. Suy ra a chẵn\na² = 2b² ⇒ a² chẵn ⇒ a chẵn. Đặt a = 2c.",
            "3. Suy ra b chẵn\n4c² = 2b² ⇒ b² = 2c² ⇒ b chẵn.",
            "4. Mâu thuẫn và kết luận\na, b cùng chẵn trái với giả thiết tối giản. Vậy √2 vô tỉ."
          ]
        },
        {
          "type": "theorem",
          "title": "Chứng minh theo trường hợp (Proof by Cases)",
          "content": "Chia vấn đề thành các trường hợp riêng biệt và chứng minh từng trường hợp."
        },
        {
          "type": "theorem",
          "title": "Chứng minh tồn tại (Existence Proofs)",
          "content": [
            "Chứng minh xây dựng (Constructive): chỉ ra một đối tượng cụ thể thỏa yêu cầu",
            "Chứng minh không xây dựng (Non-constructive): chứng minh tồn tại mà không chỉ ra đối tượng cụ thể"
          ]
        },
        {
          "type": "note",
          "title": "Phản ví dụ (Counterexample)",
          "content": "Để bác bỏ ∀x P(x), chỉ cần tìm MỘT x mà P(x) sai."
        },
        {
          "type": "table",
          "title": "Chọn cách chứng minh",
          "content": {
            "headers": [
              "Mục tiêu",
              "Cách làm",
              "Điểm cần kiểm tra"
            ],
            "rows": [
              [
                "∀x P(x)",
                "Lấy x tùy ý và chứng minh P(x)",
                "Thử vài x không đủ chứng minh"
              ],
              [
                "∃x P(x)",
                "Chỉ ra một nhân chứng hợp lệ",
                "Phải thuộc đúng miền"
              ],
              [
                "p ↔ q",
                "Chứng minh cả p → q và q → p",
                "Một chiều chưa đủ"
              ],
              [
                "p → q khó làm trực tiếp",
                "Thử phản đảo ¬q → ¬p hoặc phản chứng",
                "Phản đảo khác phản chứng"
              ],
              [
                "Chứng minh theo trường hợp",
                "Chia miền thành các trường hợp phủ hết",
                "Không bỏ sót trường hợp biên"
              ]
            ]
          }
        },
        {
          "type": "example",
          "title": "Phản đảo ngắn: n² chẵn ⇒ n chẵn",
          "content": [
            "Lấy n ∈ ℤ. Chứng minh phản đảo: n lẻ ⇒ n² lẻ.",
            "Nếu n = 2k + 1 với k ∈ ℤ thì n² = 2(2k² + 2k) + 1 là lẻ. Do đó mệnh đề ban đầu đúng."
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      "id": "q1-1",
      "question": "“What time is it?” is a proposition.",
      "questionVi": "“Bây giờ là mấy giờ?” là một mệnh đề.",
      "answer": false,
      "explanation": "Câu hỏi không có giá trị chân lý xác định nên không phải mệnh đề."
    },
    {
      "id": "q1-2",
      "question": "“1 + 7 = 9” is a proposition.",
      "questionVi": "\"1 + 7 = 9\" là một mệnh đề.",
      "answer": true,
      "explanation": "Mệnh đề có thể sai. 1 + 7 = 8 ≠ 9 nên đây là một mệnh đề sai."
    },
    {
      "id": "q1-3",
      "question": "p → q is false when p is true and q is false.",
      "questionVi": "p → q sai khi p đúng và q sai.",
      "answer": true,
      "explanation": "Phép kéo theo chỉ sai khi p đúng và q sai."
    },
    {
      "id": "q1-4",
      "question": "p ↔ q is true when p and q have the same truth value.",
      "questionVi": "p ↔ q đúng khi p và q có cùng giá trị chân lý.",
      "answer": true,
      "explanation": "Phép tương đương đúng khi cả hai cùng đúng hoặc cùng sai."
    },
    {
      "id": "q1-5",
      "question": "By De Morgan’s law, ¬(p ∧ q) ≡ ¬p ∧ ¬q.",
      "questionVi": "¬(p ∧ q) ≡ ¬p ∧ ¬q theo luật De Morgan.",
      "answer": false,
      "explanation": "Theo De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q; phép nối sau phủ định là ∨."
    },
    {
      "id": "q1-6",
      "question": "p → q is logically equivalent to ¬p ∨ q.",
      "questionVi": "p → q tương đương với ¬p ∨ q.",
      "answer": true,
      "explanation": "Luật khử phép kéo theo: p → q ≡ ¬p ∨ q."
    },
    {
      "id": "q1-7",
      "question": "∀x P(x) means “there exists x such that P(x) is true”.",
      "questionVi": "∀x P(x) có nghĩa là \"tồn tại x sao cho P(x) đúng\".",
      "answer": false,
      "explanation": "∀ là “với mọi”; ∃ mới là “tồn tại”."
    },
    {
      "id": "q1-8",
      "question": "¬∀x P(x) ≡ ∃x ¬P(x).",
      "questionVi": "¬∀x P(x) ≡ ∃x ¬P(x)",
      "answer": true,
      "explanation": "Phủ định “với mọi x” thành “tồn tại x” rồi phủ định P(x)."
    },
    {
      "id": "q1-9",
      "question": "Modus Ponens: from p and p → q, infer q.",
      "questionVi": "Modus Ponens: Từ p và p → q, suy ra q.",
      "answer": true,
      "explanation": "Nếu p đúng và p → q đúng thì q phải đúng."
    },
    {
      "id": "q1-10",
      "question": "The open sentence “x + 1 = 3”, with x unassigned and unquantified, is a proposition.",
      "questionVi": "Câu “x + 1 = 3”, khi x chưa được gán giá trị hoặc lượng hóa, là một mệnh đề.",
      "answer": false,
      "explanation": "Khi x còn tự do, giá trị chân lý chưa được xác định. Cần gán giá trị hoặc lượng hóa x."
    },
    {
      "id": "q1-11",
      "question": "∀x∃y P(x,y) and ∃y∀x P(x,y) are always equivalent.",
      "questionVi": "∀x∃y P(x,y) và ∃y∀x P(x,y) luôn tương đương.",
      "answer": false,
      "explanation": "Trên ℝ, ∀x∃y(x + y = 0) đúng (chọn y = −x); ∃y∀x(x + y = 0) sai."
    },
    {
      "id": "q1-12",
      "question": "The contrapositive of p → q is ¬q → ¬p.",
      "questionVi": "Mệnh đề phản đảo của p → q là ¬q → ¬p.",
      "answer": true,
      "explanation": "Mệnh đề phản đảo (Contrapositive) là ¬q → ¬p và tương đương với p → q."
    },
    {
      "id": "q1-13",
      "question": "p ∨ ¬p is a tautology.",
      "questionVi": "p ∨ ¬p là một hằng đúng (Tautology).",
      "answer": true,
      "explanation": "p ∨ ¬p đúng với mọi giá trị của p nên là hằng đúng (Tautology)."
    },
    {
      "id": "q1-14",
      "question": "p ∧ ¬p is a contradiction.",
      "questionVi": "p ∧ ¬p là một hằng sai (Contradiction).",
      "answer": true,
      "explanation": "p ∧ ¬p sai với mọi giá trị của p nên là hằng sai (Contradiction)."
    },
    {
      "id": "q1-15",
      "question": "Modus Tollens: from ¬q and p → q, infer ¬p.",
      "questionVi": "Modus Tollens: Từ ¬q và p → q, suy ra ¬p.",
      "answer": true,
      "explanation": "Nếu q sai mà p → q đúng thì p phải sai."
    },
    {
      "id": "q1-16",
      "question": "∀x∃y (x + y = 1) is false over the real numbers.",
      "questionVi": "∀x∃y (x + y = 1) là sai trên tập số thực.",
      "answer": false,
      "explanation": "Phát biểu đúng trên ℝ: với mỗi x, chọn y = 1 − x. Do đó khẳng định “sai” trong câu hỏi là sai."
    },
    {
      "id": "q1-17",
      "question": "∃x∀y (x + y = 1) is true over the real numbers.",
      "questionVi": "∃x∀y (x + y = 1) là đúng trên tập số thực.",
      "answer": false,
      "explanation": "Không có x cố định nào thỏa x + y = 1 với mọi y ∈ ℝ."
    },
    {
      "id": "q1-18",
      "question": "p ⊕ q is logically equivalent to ¬(p ↔ q).",
      "questionVi": "p ⊕ q tương đương với ¬(p ↔ q).",
      "answer": true,
      "explanation": "Phép tuyển loại (XOR) đúng khi p và q khác giá trị chân lý, ngược với phép tương đương."
    },
    {
      "id": "q1-19",
      "question": "Affirming the consequent, from p → q and q to p, is a valid inference rule.",
      "questionVi": "Khẳng định hệ quả: từ p → q và q suy ra p là một quy tắc suy luận hợp lệ.",
      "answer": false,
      "explanation": "Đây là ngụy biện khẳng định hệ quả. Phản ví dụ: p sai, q đúng thì hai tiền đề đều đúng nhưng kết luận p sai."
    },
    {
      "id": "q1-20",
      "question": "Universal instantiation: from ∀x P(x), infer P(c) for any c in the domain.",
      "questionVi": "Thế phổ dụng: Từ ∀xP(x), suy ra P(c) với c bất kỳ.",
      "answer": true,
      "explanation": "P(x) đúng với mọi phần tử của miền thì P(c) đúng với bất kỳ c thuộc miền đó."
    },
    {
      "id": "q1-21",
      "question": "A satisfiable proposition must be a tautology.",
      "questionVi": "Một biểu thức thỏa được nhất thiết là hằng đúng.",
      "answer": false,
      "explanation": "p ∧ q thỏa được khi p, q cùng đúng, nhưng không đúng với mọi phép gán."
    },
    {
      "id": "q1-22",
      "question": "∀x∃y(x = y) and ∃y∀x(x = y) are equivalent over {1,2}.",
      "questionVi": "Trên {1,2}, ∀x∃y(x = y) và ∃y∀x(x = y) tương đương.",
      "answer": false,
      "explanation": "Mỗi x chọn y = x được; không có một y bằng cả 1 lẫn 2."
    }
  ]
};
