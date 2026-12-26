export interface KnowledgeExercise {
  id: number;
  chapterId: number;
  title: string;
  prompt: string;
  options: string[];
  answer: string;
  explanation: { type: string; text?: string; rows?: string[][] }[];
  diagram?: 'weighted-graph';
}

export const knowledgeExercises: KnowledgeExercise[] = [
  {
    "id": 1,
    "chapterId": 1,
    "title": "Propositions",
    "prompt": "Which of the following is a proposition?",
    "options": [
      "Close the door!",
      "What time is it?",
      "y − 2 = 7.",
      "2 + 3 = 6."
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Mệnh đề là câu khai báo mà đúng hoặc sai (không thể cả hai). A là câu mệnh lệnh, B là câu hỏi, C chứa biến y chưa gán giá trị nên chưa đúng/sai. D là mệnh đề (sai, nhưng một câu sai vẫn là mệnh đề)."
      }
    ]
  },
  {
    "id": 2,
    "chapterId": 1,
    "title": "Propositions and truth values",
    "prompt": "Which of the following is a proposition that is FALSE?",
    "options": [
      "n is an even number.",
      "7 is a prime number.",
      "The sum of two odd integers is an odd integer.",
      "What a wonderful day!"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "A chứa biến n nên không phải mệnh đề. B là mệnh đề đúng. D là câu cảm thán. C là mệnh đề sai vì 1 + 3 = 4 là số chẵn (chỉ cần một phản ví dụ)."
      }
    ]
  },
  {
    "id": 3,
    "chapterId": 1,
    "title": "Evaluating a compound proposition (precedence)",
    "prompt": "Let p = 1, q = 0, r = 1. How is A = p ∨ q → ¬r ⊕ p parenthesized by the operator precedence, and what is its value?",
    "options": [
      "((p ∨ q) → ¬r) ⊕ p, value 1",
      "(p ∨ q) → ((¬r) ⊕ p), value 1",
      "(p ∨ q) → ¬(r ⊕ p), value 0",
      "(p ∨ q) → ((¬r) ⊕ p), value 0"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Độ ưu tiên từ cao xuống thấp: ¬, ∧, ∨, ⊕, →, ↔. Vì ⊕ ưu tiên hơn → nên → là toán tử chính: A = (p ∨ q) → ((¬r) ⊕ p).\n(1 ∨ 0) → ((¬1) ⊕ 1) = 1 → (0 ⊕ 1) = 1 → 1 = 1\nA sai vì đặt ngoặc làm → trước ⊕. C sai cách đặt ngoặc (và giá trị thực cũng là 1). D đúng ngoặc nhưng sai giá trị."
      }
    ]
  },
  {
    "id": 4,
    "chapterId": 1,
    "title": "Evaluating a compound proposition (biconditional)",
    "prompt": "Let p = 1, q = 1, r = 0 and B = ¬p ∧ q ↔ (r → p ⊕ q). Which statement is correct?",
    "options": [
      "B = 0, because the left side is 0 and the right side is 1.",
      "B = 1, because both sides are 1.",
      "B = 0, because both sides are 0.",
      "B = 1, because both sides are 0."
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Thêm ngoặc: B = ((¬p) ∧ q) ↔ (r → (p ⊕ q)). Vế trái: (¬1) ∧ 1 = 0 ∧ 1 = 0. Vế phải: 0 → (1 ⊕ 1) = 0 → 0 = 1 (mệnh đề → có giả thiết sai thì luôn đúng). Vậy B = 0 ↔ 1 = 0."
      }
    ]
  },
  {
    "id": 5,
    "chapterId": 1,
    "title": "Translating to symbols (only if)",
    "prompt": "Let p: You get an A; q: You do all the homework; r: You pass the final exam. The sentence “You get an A only if you do all the homework and pass the final exam” is:",
    "options": [
      "(q ∧ r) → p",
      "p ↔ (q ∧ r)",
      "p → (q ∧ r)",
      "p → (q ∨ r)"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "“p only if q” nghĩa là p → q, ở đây q là cả cụm (q ∧ r). A là chiều ngược (nếu q ∧ r thì p, tức “if”). B là “if and only if”. D dùng ∨ nên sai nghĩa “và”."
      }
    ]
  },
  {
    "id": 6,
    "chapterId": 1,
    "title": "Translating to symbols (unless)",
    "prompt": "Let p: You pass the class; q: You miss more than 20% of lectures; r: You have a legitimate excuse. The sentence “You cannot pass this class if you miss more than 20% of lectures, unless you have a legitimate excuse” is:",
    "options": [
      "q → ¬p",
      "(q ∧ r) → ¬p",
      "¬p → (q ∧ ¬r)",
      "(q ∧ ¬r) → ¬p"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "“Unless r” nghĩa là “nếu không có r”. Điều kiện trở thành (q ∧ ¬r), kết quả là ¬p. A bỏ qua “unless”. B nhầm: có lý do chính đáng thì vẫn được qua, chứ không phải trượt. C đảo chiều kéo theo."
      }
    ]
  },
  {
    "id": 7,
    "chapterId": 1,
    "title": "Translating to symbols (whenever)",
    "prompt": "Let p: Grizzly bears have been seen in the area; q: Hiking is safe on the trail; r: Berries are ripe along the trail. The sentence “Hiking is not safe on the trail whenever grizzly bears have been seen in the area and berries are ripe along the trail” is:",
    "options": [
      "¬q → (p ∧ r)",
      "(p ∧ r) → ¬q",
      "(p ∨ r) → ¬q",
      "p ∧ r ∧ ¬q"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "“Whenever X, Y” nghĩa là X → Y, với X = p ∧ r và Y = ¬q. A đảo chiều. C dùng ∨ thay cho “và”. D khẳng định cả ba cùng xảy ra chứ không phải một quy tắc."
      }
    ]
  },
  {
    "id": 8,
    "chapterId": 1,
    "title": "Bit operations",
    "prompt": "Let A = 10110101 and B = 01101100 (bit strings). What is A ⊕ B?",
    "options": [
      "00100100",
      "11111101",
      "11011001",
      "01001010"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "XOR từng bit (khác nhau cho 1, giống nhau cho 0):\nA     = 1 0 1 1 0 1 0 1\nB     = 0 1 1 0 1 1 0 0\nA ⊕ B = 1 1 0 1 1 0 0 1  = 11011001\nCác phương án còn lại: A = A ∧ B, B = A ∨ B, D = ¬A."
      }
    ]
  },
  {
    "id": 9,
    "chapterId": 1,
    "title": "Number of rows in a truth table",
    "prompt": "How many rows does the truth table of (p ∧ q) ∨ (¬p ∧ ¬q) ∨ (r ↔ s) ∨ t have?",
    "options": [
      "10",
      "16",
      "25",
      "32"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Số dòng là 2ⁿ với n là số biến phân biệt. Biến p, q, r, s, t (mỗi biến đếm một lần) nên n = 5 và có 2⁵ = 32 dòng."
      }
    ]
  },
  {
    "id": 10,
    "chapterId": 1,
    "title": "Truth table and equivalence (2 variables)",
    "prompt": "The proposition (p → q) ∧ (q → ¬p) is logically equivalent to:",
    "options": [
      "¬p",
      "p",
      "q",
      "p ∧ q"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Lập bảng chân trị:"
      },
      {
        "type": "table",
        "rows": [
          [
            "p",
            "q",
            "p → q",
            "¬p",
            "q → ¬p",
            "(p → q) ∧ (q → ¬p)"
          ],
          [
            "T",
            "T",
            "T",
            "F",
            "F",
            "F"
          ],
          [
            "T",
            "F",
            "F",
            "F",
            "T",
            "F"
          ],
          [
            "F",
            "T",
            "T",
            "T",
            "T",
            "T"
          ],
          [
            "F",
            "F",
            "T",
            "T",
            "T",
            "T"
          ]
        ]
      },
      {
        "type": "text",
        "text": "Cột kết quả (F, F, T, T) giống hệt cột ¬p."
      }
    ]
  },
  {
    "id": 11,
    "chapterId": 1,
    "title": "Truth table (3 variables), tautology",
    "prompt": "The proposition [(p ∨ q) ∧ (¬p ∨ r)] → (q ∨ r) is:",
    "options": [
      "a contradiction",
      "a tautology",
      "a contingency",
      "equivalent to q ∧ r"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "3 biến nên 8 dòng. Gọi L = (p ∨ q) ∧ (¬p ∨ r)."
      },
      {
        "type": "table",
        "rows": [
          [
            "p",
            "q",
            "r",
            "L",
            "q ∨ r",
            "L → (q ∨ r)"
          ],
          [
            "T",
            "T",
            "T",
            "T",
            "T",
            "T"
          ],
          [
            "T",
            "T",
            "F",
            "F",
            "T",
            "T"
          ],
          [
            "T",
            "F",
            "T",
            "T",
            "T",
            "T"
          ],
          [
            "T",
            "F",
            "F",
            "F",
            "F",
            "T"
          ],
          [
            "F",
            "T",
            "T",
            "T",
            "T",
            "T"
          ],
          [
            "F",
            "T",
            "F",
            "T",
            "T",
            "T"
          ],
          [
            "F",
            "F",
            "T",
            "F",
            "T",
            "T"
          ],
          [
            "F",
            "F",
            "F",
            "F",
            "F",
            "T"
          ]
        ]
      },
      {
        "type": "text",
        "text": "Cột cuối toàn T. Mẹo: khi L = F thì mệnh đề → luôn đúng, chỉ cần xét các dòng L = T."
      }
    ]
  },
  {
    "id": 12,
    "chapterId": 1,
    "title": "Proving equivalence with laws",
    "prompt": "Using logical equivalence laws, ¬(p ∨ (¬p ∧ q)) is equivalent to:",
    "options": [
      "¬p ∨ ¬q",
      "p ∧ q",
      "¬p ∧ q",
      "¬p ∧ ¬q"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "¬(p ∨ (¬p ∧ q))\n≡ ¬p ∧ ¬(¬p ∧ q)        (De Morgan)\n≡ ¬p ∧ (¬¬p ∨ ¬q)       (De Morgan)\n≡ ¬p ∧ (p ∨ ¬q)         (phủ định kép)\n≡ (¬p ∧ p) ∨ (¬p ∧ ¬q)  (phân phối)\n≡ F ∨ (¬p ∧ ¬q)         (luật phủ định)\n≡ ¬p ∧ ¬q               (luật đồng nhất)"
      }
    ]
  },
  {
    "id": 13,
    "chapterId": 1,
    "title": "Tautology",
    "prompt": "Which of the following is a tautology?",
    "options": [
      "(p ∨ q) → (p ∧ q)",
      "(p → q) ∧ p",
      "(p ∧ q) → (p ∨ q)",
      "p ⊕ q"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Chứng minh bằng các luật:\n(p ∧ q) → (p ∨ q)\n≡ ¬(p ∧ q) ∨ (p ∨ q)       (a → b ≡ ¬a ∨ b)\n≡ (¬p ∨ ¬q) ∨ (p ∨ q)      (De Morgan)\n≡ (¬p ∨ p) ∨ (¬q ∨ q)      (giao hoán, kết hợp)\n≡ T ∨ T ≡ T\nCác phương án khác có phản ví dụ khi p = T, q = F: A cho F, B cho F, D cho T nhưng khi p = q = T cho F."
      }
    ]
  },
  {
    "id": 14,
    "chapterId": 1,
    "title": "Equivalence involving implications",
    "prompt": "p → (q → r) is logically equivalent to:",
    "options": [
      "(p ∧ q) → r",
      "(p → q) → r",
      "(p ∨ q) → r",
      "p ∧ (q → r)"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "p → (q → r)\n≡ ¬p ∨ (¬q ∨ r)      (a → b ≡ ¬a ∨ b, hai lần)\n≡ (¬p ∨ ¬q) ∨ r      (kết hợp)\n≡ ¬(p ∧ q) ∨ r       (De Morgan)\n≡ (p ∧ q) → r\nB sai: với p = F, r = F, vế trái đúng nhưng (p → q) → r có giả thiết đúng và kết luận sai nên sai. C sai: p = T, q = F, r = F cho vế trái đúng, vế phải sai. D sai: p = F thì vế trái đúng còn D sai."
      }
    ]
  },
  {
    "id": 15,
    "chapterId": 1,
    "title": "Contradiction",
    "prompt": "Which of the following is a contradiction?",
    "options": [
      "p ∨ (q ∧ ¬p)",
      "(p → q) ∧ p ∧ ¬q",
      "(p ↔ q) ∨ (p ⊕ q)",
      "p → p"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Nếu p = T và p → q = T thì q = T, trái với ¬q = T. Không có cách gán nào làm cả biểu thức đúng. A ≡ p ∨ q (contingency: đúng khi p = T, sai khi p = q = F). C là tautology vì p ↔ q và p ⊕ q luôn trái ngược nhau. D là tautology."
      }
    ]
  },
  {
    "id": 16,
    "chapterId": 1,
    "title": "Truth values of quantified statements (1)",
    "prompt": "The domain is ℝ. Which statement is TRUE?",
    "options": [
      "∀x((x > 0) → (x² ≥ x))",
      "∀x((x > 0) ∧ (x² ≥ x))",
      "∀x((x > 0) ∨ (x² ≥ x))",
      "∃x((x > 0) ∧ (x² < 0))"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Mệnh đề ∀ sai chỉ cần một phản ví dụ; mệnh đề ∃ đúng chỉ cần một ví dụ.\n• A sai: x = 1/2 có x > 0 nhưng x² = 0,25 < 0,5.\n• B sai: x = −1 làm x > 0 sai.\n• C đúng: nếu x > 0 thì vế đầu đúng; nếu x ≤ 0 thì x² ≥ 0 ≥ x nên vế sau đúng.\n• D sai: không có số thực nào có x² < 0.\nThêm: ∃x((x > 0) → (x² ≥ x)) đúng (x = −1), ∃x((x > 0) ∧ (x² ≥ x)) đúng (x = 2)."
      }
    ]
  },
  {
    "id": 17,
    "chapterId": 1,
    "title": "Truth values of quantified statements (2)",
    "prompt": "Which statement is TRUE?",
    "options": [
      "∃!x ∈ ℝ (x³ = 27)",
      "∃n ∈ ℤ (n² = 2)",
      "∀x ∈ ℝ (x² ≠ x)",
      "∃!n ∈ ℤ (n² = 4)"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "x³ = 27 chỉ có nghiệm x = 3 (x³ tăng nghiêm ngặt) nên tồn tại duy nhất. B sai vì √2 không là số nguyên. C sai vì x = 0 (hoặc 1) cho x² = x. D sai vì n² = 4 có hai nghiệm n = 2 và n = −2, không duy nhất."
      }
    ]
  },
  {
    "id": 18,
    "chapterId": 1,
    "title": "Negating a quantified statement (1)",
    "prompt": "Which statement is equivalent to ¬∀x(P(x) → Q(x))?",
    "options": [
      "∀x(P(x) ∧ ¬Q(x))",
      "∃x(¬P(x) → ¬Q(x))",
      "∃x(¬P(x) ∨ Q(x))",
      "∃x(P(x) ∧ ¬Q(x))"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "¬∀xA(x) ≡ ∃x¬A(x), rồi ¬(P → Q) ≡ P ∧ ¬Q. Vậy ¬∀x(P → Q) ≡ ∃x(P(x) ∧ ¬Q(x)). A sai vì không đổi ∀ thành ∃. C chính là ∃x(P → Q), không phải phủ định. B ≡ ∃x(P ∨ ¬Q) cũng sai."
      }
    ]
  },
  {
    "id": 19,
    "chapterId": 1,
    "title": "Negating a statement in English",
    "prompt": "Which sentence is the negation of “There is a student who has visited both Canada and Mexico”?",
    "options": [
      "Every student has either not visited Canada or not visited Mexico.",
      "No student has visited Canada.",
      "There is a student who has visited neither Canada nor Mexico.",
      "Every student has visited Canada or Mexico."
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Câu gốc là ∃x(C(x) ∧ M(x)). Phủ định: ¬∃x(C(x) ∧ M(x)) ≡ ∀x¬(C(x) ∧ M(x)) ≡ ∀x(¬C(x) ∨ ¬M(x)) (De Morgan), tức là không ai đã đến cả hai nơi. B, C, D đều mạnh hơn hoặc khác nghĩa."
      }
    ]
  },
  {
    "id": 20,
    "chapterId": 1,
    "title": "Translating to quantifiers (domain = all students)",
    "prompt": "Let Q(x): x is in class SE0000; P(x): x passed Calculus. The domain is all students. “Every student in SE0000 passed Calculus” is:",
    "options": [
      "∀x(Q(x) ∧ P(x))",
      "∀x(Q(x) → P(x))",
      "∃x(Q(x) → P(x))",
      "∀x(P(x) → Q(x))"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Quy tắc: ∀ đi với →, ∃ đi với ∧. A nghĩa là mọi sinh viên của trường đều thuộc SE0000 và qua Calculus. C luôn đúng chỉ cần có một người không thuộc SE0000. D đảo chiều."
      }
    ]
  },
  {
    "id": 21,
    "chapterId": 1,
    "title": "Translating to quantifiers (several predicates)",
    "prompt": "The domain is all people. S(x): x is a student; K(x): x knows Python; J(x): x knows Java. “No student knows both Python and Java” is:",
    "options": [
      "∃x(S(x) ∧ ¬(K(x) ∧ J(x)))",
      "∀x(S(x) ∧ ¬K(x) ∧ ¬J(x))",
      "¬∀x(S(x) → (K(x) ∧ J(x)))",
      "∀x(S(x) → ¬(K(x) ∧ J(x)))"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Cũng tương đương ¬∃x(S(x) ∧ K(x) ∧ J(x)). A và C đều ≡ ∃x(S ∧ ¬(K ∧ J)), nghĩa là có sinh viên không biết cả hai, không phải “không ai biết cả hai”. B nói mọi người đều là sinh viên và không biết cả hai ngôn ngữ."
      }
    ]
  },
  {
    "id": 22,
    "chapterId": 1,
    "title": "Nested quantifiers: truth value (1)",
    "prompt": "The domain is ℝ. Which statement is TRUE?",
    "options": [
      "∀x∀y(x + y = 1)",
      "∀x∃y(x + y = 1)",
      "∃x∀y(x + y = 1)",
      "∃y∀x(x + y = 1)"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Với mỗi x chọn y = 1 − x. A sai: x = y = 0 cho tổng 0. C và D sai: với x (hoặc y) cố định, chọn số còn lại sao cho tổng là 2 thì tổng khác 1. Thứ tự ∀∃ và ∃∀ cho kết quả khác nhau."
      }
    ]
  },
  {
    "id": 23,
    "chapterId": 1,
    "title": "Nested quantifiers: truth value (2)",
    "prompt": "Which statement is TRUE? (The domain is ℝ.)",
    "options": [
      "∀x∃y(xy = 1)",
      "∃y∀x(y < x)",
      "∃y∀x(xy = 0)",
      "∀y∃x(x² = y)"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Chọn y = 0 thì xy = 0 với mọi x. A sai: x = 0 không có y để 0·y = 1. B sai: lấy x = y thì y < x sai. D sai: y = −1 không có x thực nào có x² = −1."
      }
    ]
  },
  {
    "id": 24,
    "chapterId": 1,
    "title": "Reading a nested quantified statement",
    "prompt": "Let F(x, y): x and y are friends. What does ∃x∀y∀z[(F(x, y) ∧ F(x, z) ∧ y ≠ z) → ¬F(y, z)] say?",
    "options": [
      "There is a person x such that any two different friends of x are not friends with each other.",
      "Everyone has two friends who are not friends with each other.",
      "There is a person who has exactly two friends.",
      "No two friends of any person are friends with each other."
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Lượng từ ngoài cùng là ∃x: tồn tại một người x. Điều kiện: hai người bạn khác nhau y, z bất kỳ của x thì y, z không là bạn của nhau. D sai vì nói điều đó với mọi người (∀x). B và C nói về nội dung khác."
      }
    ]
  },
  {
    "id": 25,
    "chapterId": 1,
    "title": "Translating “exactly one”",
    "prompt": "H(x): x was born in Hanoi. “There is exactly one student born in Hanoi” is:",
    "options": [
      "∃x∃y(H(x) ∧ H(y))",
      "∀x∀y((H(x) ∧ H(y)) → x = y)",
      "∃xH(x) ∧ ∀yH(y)",
      "∃x(H(x) ∧ ∀y(H(y) → y = x))"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Có một người x sinh ở Hà Nội, và bất kỳ ai sinh ở Hà Nội thì chính là x. B chỉ nói “nhiều nhất một” (không khẳng định có tồn tại). A chỉ nói “có ít nhất một” (x, y có thể trùng). C nói mọi người đều sinh ở Hà Nội. Tương tự, “exactly two”: ∃x∃y[x ≠ y ∧ H(x) ∧ H(y) ∧ ∀z(H(z) → (z = x ∨ z = y))]."
      }
    ]
  },
  {
    "id": 26,
    "chapterId": 1,
    "title": "Negating nested quantifiers (with truth value)",
    "prompt": "Which statement is the negation of ∀ε > 0 ∀x ∈ ℝ ∃p ∈ ℚ (|p − x| < ε)?",
    "options": [
      "∀ε > 0 ∀x ∈ ℝ ∃p ∈ ℚ (|p − x| ≥ ε)",
      "∃ε > 0 ∃x ∈ ℝ ∀p ∈ ℚ (|p − x| ≥ ε)",
      "∃ε > 0 ∃x ∈ ℝ ∃p ∈ ℚ (|p − x| ≥ ε)",
      "∃ε > 0 ∀x ∈ ℝ ∀p ∈ ℚ (|p − x| < ε)"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Đổi lần lượt ∀ ↔ ∃ rồi phủ định vị từ cuối: ¬(|p − x| < ε) là |p − x| ≥ ε. Câu gốc đúng vì ℚ trù mật trong ℝ, nên phủ định (B) là sai. Tương tự, ∀x∃y(x = y³) đúng (y = ∛x) còn phủ định ∃x∀y(x ≠ y³) sai."
      }
    ]
  },
  {
    "id": 27,
    "chapterId": 1,
    "title": "Negating nested quantifiers (with implication)",
    "prompt": "¬∃x∀y(P(x, y) → Q(x, y)) is equivalent to:",
    "options": [
      "∃x∀y(P(x, y) ∧ ¬Q(x, y))",
      "∀x∀y(P(x, y) ∧ ¬Q(x, y))",
      "∀x∃y(P(x, y) ∧ ¬Q(x, y))",
      "∀x∃y(¬P(x, y) → ¬Q(x, y))"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "¬∃x∀y(P → Q) ≡ ∀x∃y¬(P → Q) ≡ ∀x∃y(P(x, y) ∧ ¬Q(x, y)). Mỗi lần đẩy dấu ¬ qua một lượng từ thì ∀ ↔ ∃; cuối cùng ¬(P → Q) ≡ P ∧ ¬Q."
      }
    ]
  },
  {
    "id": 28,
    "chapterId": 1,
    "title": "Identifying a rule of inference",
    "prompt": "“If it rains, the ground is wet. The ground is not wet. Therefore, it does not rain.” This argument uses:",
    "options": [
      "Modus tollens",
      "Modus ponens",
      "Hypothetical syllogism",
      "Disjunctive syllogism"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Modus tollens: p → q, ¬q ∴ ¬p. Các quy tắc khác: modus ponens (p, p → q ∴ q), hypothetical syllogism (p → q, q → r ∴ p → r), disjunctive syllogism (p ∨ q, ¬p ∴ q), simplification (p ∧ q ∴ p), addition (p ∴ p ∨ q)."
      }
    ]
  },
  {
    "id": 29,
    "chapterId": 1,
    "title": "Deriving a conclusion (1)",
    "prompt": "Hypotheses: “It is not sunny and it is cold.” “We go swimming only if it is sunny.” “If we do not go swimming, we play soccer.” “If we play soccer, we get home before sunset.” Which conclusion is VALID?",
    "options": [
      "We go swimming.",
      "It is sunny.",
      "We do not play soccer.",
      "We get home before sunset."
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Đặt s: nắng; c: lạnh; w: đi bơi; f: chơi bóng; h: về nhà trước hoàng hôn. Giả thiết: ¬s ∧ c; w → s; ¬w → f; f → h."
      },
      {
        "type": "table",
        "rows": [
          [
            "Bước",
            "Mệnh đề",
            "Lý do"
          ],
          [
            "1",
            "¬s ∧ c",
            "Giả thiết"
          ],
          [
            "2",
            "¬s",
            "Simplification (1)"
          ],
          [
            "3",
            "w → s",
            "Giả thiết"
          ],
          [
            "4",
            "¬w",
            "Modus tollens (2, 3)"
          ],
          [
            "5",
            "¬w → f",
            "Giả thiết"
          ],
          [
            "6",
            "f",
            "Modus ponens (4, 5)"
          ],
          [
            "7",
            "f → h",
            "Giả thiết"
          ],
          [
            "8",
            "h",
            "Modus ponens (6, 7)"
          ]
        ]
      },
      {
        "type": "text",
        "text": "A và B mâu thuẫn với bước 4 và 2. C mâu thuẫn với bước 6."
      }
    ]
  },
  {
    "id": 30,
    "chapterId": 1,
    "title": "Deriving a conclusion (2)",
    "prompt": "Hypotheses: “If you send the email, I will finish the program.” “If you do not send the email, I will go to bed early.” “If I go to bed early, I will jog tomorrow morning.” Which conclusion is VALID?",
    "options": [
      "If I finish the program, I will jog tomorrow morning.",
      "If you send the email, I will jog tomorrow morning.",
      "If I do not finish the program, I will jog tomorrow morning.",
      "If I jog tomorrow morning, you did not send the email."
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Đặt p: bạn gửi email; q: tôi viết xong chương trình; r: tôi đi ngủ sớm; s: tôi chạy bộ. Giả thiết: p → q; ¬p → r; r → s. Cần ¬q → s."
      },
      {
        "type": "table",
        "rows": [
          [
            "Bước",
            "Mệnh đề",
            "Lý do"
          ],
          [
            "1",
            "p → q",
            "Giả thiết"
          ],
          [
            "2",
            "¬q → ¬p",
            "Phản đảo của (1)"
          ],
          [
            "3",
            "¬p → r",
            "Giả thiết"
          ],
          [
            "4",
            "¬q → r",
            "Hypothetical syllogism (2, 3)"
          ],
          [
            "5",
            "r → s",
            "Giả thiết"
          ],
          [
            "6",
            "¬q → s",
            "Hypothetical syllogism (4, 5)"
          ]
        ]
      },
      {
        "type": "text",
        "text": "A, B, D không suy ra được từ giả thiết (chỉ chứng minh được chiều bắt đầu bằng ¬q hoặc ¬p)."
      }
    ]
  },
  {
    "id": 31,
    "chapterId": 1,
    "title": "Fallacies",
    "prompt": "“If it rains, the street is wet. The street is wet. Therefore, it rains.” This reasoning is:",
    "options": [
      "the fallacy of affirming the conclusion",
      "modus ponens",
      "modus tollens",
      "the fallacy of denying the hypothesis"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Dạng [(p → q) ∧ q] → p không phải tautology. Phản ví dụ: p = F, q = T thì giả thiết đúng nhưng kết luận sai (đường có thể ướt vì xe tưới nước). Ngụy biện phủ định giả thiết là dạng [(p → q) ∧ ¬p] → ¬q, cũng không hợp lệ (cùng phản ví dụ p = F, q = T)."
      }
    ]
  },
  {
    "id": 32,
    "chapterId": 1,
    "title": "Rules of inference with quantifiers",
    "prompt": "“Every SE0000 student must take Discrete Math. Jenifer is an SE0000 student. Therefore, Jenifer must take Discrete Math.” The rules used are:",
    "options": [
      "Existential instantiation, then modus ponens",
      "Universal instantiation, then modus ponens",
      "Existential generalization, then modus tollens",
      "Universal generalization, then simplification"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Đặt S(x): x thuộc SE0000; D(x): x phải học Toán rời rạc."
      },
      {
        "type": "table",
        "rows": [
          [
            "Bước",
            "Mệnh đề",
            "Lý do"
          ],
          [
            "1",
            "∀x(S(x) → D(x))",
            "Giả thiết"
          ],
          [
            "2",
            "S(Jenifer) → D(Jenifer)",
            "Universal instantiation (1)"
          ],
          [
            "3",
            "S(Jenifer)",
            "Giả thiết"
          ],
          [
            "4",
            "D(Jenifer)",
            "Modus ponens (2, 3)"
          ]
        ]
      },
      {
        "type": "text",
        "text": "Mở rộng: từ ∃x(S(x) ∧ ¬R(x)) và ∀x(S(x) → P(x)) suy ra ∃x(P(x) ∧ ¬R(x)) bằng: existential instantiation (S(c) ∧ ¬R(c)), universal instantiation (S(c) → P(c)), simplification, modus ponens (P(c)), conjunction (P(c) ∧ ¬R(c)), rồi existential generalization."
      }
    ]
  },
  {
    "id": 33,
    "chapterId": 2,
    "title": "Membership and subset",
    "prompt": "Which statement is TRUE?",
    "options": [
      "{a, b, c} ∈ {a, b, c}",
      "{a} ∈ {a, b}",
      "{a, b, c} ⊆ {a, b}",
      "{a, b} ∈ {a, b, {a, b}, c}"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "∈ hỏi “có là một phần tử không”, còn ⊆ hỏi “mọi phần tử của vế trái có nằm trong vế phải không”. D đúng vì {a, b} là một phần tử của tập bên phải. A sai: các phần tử của {a, b, c} chỉ là a, b, c. B sai: {a} không phải phần tử của {a, b}. C sai: c ∉ {a, b}. Ghi nhớ thêm: Ø ⊆ {Ø} và Ø ∈ {Ø} đều đúng; x ∈ {x} đúng."
      }
    ]
  },
  {
    "id": 34,
    "chapterId": 2,
    "title": "Proper subset",
    "prompt": "In this course A ⊂ B means A is a proper subset of B (A ⊆ B and A ≠ B). The statement {{Ø}} ⊂ {{Ø}, {Ø}} is:",
    "options": [
      "true, because the right side has two elements",
      "true, because {{Ø}} ⊆ {{Ø}, {Ø}}",
      "false, because the two sets are equal",
      "false, because {{Ø}} is not a subset of {{Ø}, {Ø}}"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Tập hợp không đếm phần tử lặp nên {{Ø}, {Ø}} = {{Ø}}. Hai tập bằng nhau nên {{Ø}} ⊆ {{Ø}, {Ø}} đúng nhưng ⊂ (tập con thực sự) sai. Để so sánh: Ø ⊂ {Ø} đúng, {Ø} ⊂ {Ø, {Ø}} đúng, Ø ⊂ Ø sai."
      }
    ]
  },
  {
    "id": 35,
    "chapterId": 2,
    "title": "Cardinality, power set, Cartesian product",
    "prompt": "Let A = {1, 2, 3} and B = {a, b}. How many subsets does A × B have?",
    "options": [
      "64",
      "36",
      "12",
      "6"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "|A × B| = |A| · |B| = 3 · 2 = 6, nên số tập con là 2⁶ = 64. Phương án D là |A × B|, còn B và C do nhầm công thức. Ghi nhớ: |P(A)| = 2^|A|; P(Ø) = {Ø}; P(P(Ø)) = {Ø, {Ø}}; một tập có 1024 tập con thì có 10 phần tử."
      }
    ]
  },
  {
    "id": 36,
    "chapterId": 2,
    "title": "Set operations",
    "prompt": "Let U = {1, 2, …, 10}, A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7}. What is A ⊕ B (symmetric difference)?",
    "options": [
      "{4, 5}",
      "{1, 2, 3, 6, 7}",
      "{1, 2, 3}",
      "{1, 2, 3, 4, 5, 6, 7}"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "A ⊕ B = (A − B) ∪ (B − A) = {1, 2, 3} ∪ {6, 7} = {1, 2, 3, 6, 7}. Các phương án còn lại: A = A ∩ B, C = A − B, D = A ∪ B. Thêm: Ā = U − A = {6, 7, 8, 9, 10} và |A ∪ B| = 5 + 4 − 2 = 7."
      }
    ]
  },
  {
    "id": 37,
    "chapterId": 2,
    "title": "Proving set equality (definition method)",
    "prompt": "Which set equals A − (B ∪ C) for all sets A, B, C?",
    "options": [
      "(A − B) ∪ (A − C)",
      "A − (B ∩ C)",
      "(A ∩ B) − C",
      "(A − B) ∩ (A − C)"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Chứng minh bằng chuỗi tương đương (mỗi bước ⇔ nên được cả hai chiều ⊆ và ⊇):\nx ∈ A − (B ∪ C)\n⇔ x ∈ A ∧ x ∉ (B ∪ C)\n⇔ x ∈ A ∧ ¬(x ∈ B ∨ x ∈ C)\n⇔ x ∈ A ∧ (x ∉ B ∧ x ∉ C)         (De Morgan)\n⇔ (x ∈ A ∧ x ∉ B) ∧ (x ∈ A ∧ x ∉ C)\n⇔ x ∈ (A − B) ∩ (A − C)\nA và B là cùng một tập, bằng A − (B ∩ C), khác với A − (B ∪ C)."
      }
    ]
  },
  {
    "id": 38,
    "chapterId": 2,
    "title": "Proving set equality (membership table)",
    "prompt": "A membership table shows that A ⊕ B equals:",
    "options": [
      "(A ∪ B) ∩ (A ∩ B)",
      "(A ∩ B) − (A ∪ B)",
      "(A ∪ B) − (A ∩ B)",
      "A ∪ B"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Viết 1 nếu phần tử thuộc tập, 0 nếu không:\nA\nB\nA ∪ B\nA ∩ B\n(A ∪ B) − (A ∩ B)\nA ⊕ B\n1\n1\n1\n1\n0\n0\n1\n0\n1\n0\n1\n1\n0\n1\n1\n0\n1\n1\n0\n0\n0\n0\n0\n0\nHai cột cuối giống nhau. Phương án A bằng A ∩ B, B là tập rỗng, D là A ∪ B nên đều khác."
      }
    ]
  },
  {
    "id": 39,
    "chapterId": 2,
    "title": "Sets as bit strings",
    "prompt": "Let U = {1, 2, …, 8}, A = {1, 3, 4, 6}, B = {2, 3, 4, 7}. The bit string of A ∪ B is:",
    "options": [
      "11110110",
      "00110000",
      "11000110",
      "01001011"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Bit thứ i bằng 1 nếu i thuộc tập. Hợp tương ứng phép OR từng bit.\nA      = 10110100\nB      = 01110010\nA ∪ B  = 11110110  → {1, 2, 3, 4, 6, 7}\nA ∩ B  = 00110000  → {3, 4}          (AND)\nA ⊕ B  = 11000110  → {1, 2, 6, 7}    (XOR)\nĀ      = 01001011  → {2, 5, 7, 8}    (đảo bit)\nB, C, D lần lượt là A ∩ B, A ⊕ B, Ā."
      }
    ]
  },
  {
    "id": 40,
    "chapterId": 2,
    "title": "Image and preimage",
    "prompt": "Let f: ℤ → ℤ, f(x) = x². What is f⁻¹({4, 9}) (the preimage)?",
    "options": [
      "{2, 3}",
      "{16, 81}",
      "Ø",
      "{−3, −2, 2, 3}"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "f⁻¹({4, 9}) = {x ∈ ℤ : x² ∈ {4, 9}} = {−3, −2, 2, 3}. A quên các số âm. B nhầm với ảnh (bình phương 4 và 9). Thêm: với S = {−2, −1, 0, 1, 2} thì f(S) = {0, 1, 4}; f⁻¹({2}) = Ø; miền giá trị f(ℤ) là các số chính phương. Với g(x) = 2x + 1 trên ℝ: g([0, 1]) = [1, 3] và g⁻¹([3, 5]) = [1, 2]."
      }
    ]
  },
  {
    "id": 41,
    "chapterId": 2,
    "title": "Floor and ceiling",
    "prompt": "Which equality holds for ALL real numbers?",
    "options": [
      "⌈x + y⌉ = ⌈x⌉ + ⌈y⌉",
      "⌈x + 3⌉ = ⌈x⌉ + 3",
      "⌊x + y⌋ = ⌊x⌋ + ⌊y⌋",
      "⌊2x⌋ = 2⌊x⌋"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Cộng một số nguyên vào x thì phần làm tròn tăng đúng số đó. A sai: x = y = 0,5 cho ⌈1⌉ = 1 ≠ 1 + 1 = 2. C sai: x = y = 0,5 cho ⌊1⌋ = 1 ≠ 0 + 0 = 0. D sai: x = 0,5 cho ⌊1⌋ = 1 ≠ 0. Giá trị cần nhớ: ⌊3,7⌋ = 3, ⌈3,2⌉ = 4, ⌊−2,5⌋ = −3, ⌈−2,5⌉ = −2."
      }
    ]
  },
  {
    "id": 42,
    "chapterId": 2,
    "title": "One-to-one functions",
    "prompt": "Which function is one-to-one (injective)?",
    "options": [
      "f: ℝ → ℝ, f(x) = x²",
      "f: ℤ → ℤ, f(n) = ⌊(n + 1)/2⌋",
      "f: ℝ → ℝ, f(x) = 3x − 5",
      "f: ℤ × ℤ → ℤ, f(m, n) = m + n"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Đơn ánh: f(a₁) = f(a₂) thì a₁ = a₂. Với C: 3x − 5 = 3y − 5 ⇒ x = y. Bác bỏ các phương án khác bằng một cặp phản ví dụ: A có f(1) = f(−1) = 1; B có f(1) = f(2) = 1; D có f(1, 2) = f(2, 1) = 3."
      }
    ]
  },
  {
    "id": 43,
    "chapterId": 2,
    "title": "Onto functions",
    "prompt": "Which function is onto (surjective)?",
    "options": [
      "f: ℝ → ℤ, f(x) = ⌊2x⌋",
      "f: ℝ → ℤ, f(x) = 2⌊x⌋",
      "f: ℝ → ℝ, f(x) = x²",
      "f: ℝ → ℝ, f(x) = eˣ"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Toàn ánh: mọi phần tử của tập đích đều có tạo ảnh. Với k ∈ ℤ, chọn x = k/2 thì ⌊2x⌋ = k. B chỉ nhận giá trị chẵn (1 không có tạo ảnh). C không nhận giá trị âm. D chỉ nhận giá trị dương."
      }
    ]
  },
  {
    "id": 44,
    "chapterId": 2,
    "title": "Bijections",
    "prompt": "Which function is a bijection?",
    "options": [
      "f: ℝ → ℝ, f(x) = x²",
      "f: ℝ → ℝ, f(x) = x³",
      "f: ℤ × ℤ → ℤ, f(m, n) = m + n",
      "f: ℝ → ℤ, f(x) = ⌊2x⌋"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Song ánh = đơn ánh + toàn ánh. x³ tăng nghiêm ngặt nên đơn ánh, và với mọi y thực có x = ∛y nên toàn ánh. A không đơn ánh và không toàn ánh. C và D toàn ánh nhưng không đơn ánh (f(1, 2) = f(2, 1); f(0) = f(0,1) = 0). Một ví dụ song ánh khác: f(m, n) = (m, m + n) trên ℤ × ℤ, hàm ngược (a, b) ↦ (a, b − a)."
      }
    ]
  },
  {
    "id": 45,
    "chapterId": 2,
    "title": "Existence of bijections",
    "prompt": "Which statement is TRUE?",
    "options": [
      "There is a bijection from a 7-element set to a 5-element set.",
      "There is a one-to-one function from a 7-element set to a 5-element set.",
      "There is an onto function from a 5-element set to a 7-element set.",
      "There is a bijection from the set of even integers to the set of odd integers."
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "f(n) = n + 1 là song ánh từ số nguyên chẵn sang số nguyên lẻ. A sai: song ánh giữa hai tập hữu hạn cần cùng số phần tử. B sai theo nguyên lý chuồng bồ câu (7 phần tử không thể đơn ánh vào 5 phần tử). C sai: 5 phần tử có nhiều nhất 5 ảnh nên không phủ hết 7 phần tử. Thêm: f(2k + 1) = k là song ánh từ số lẻ sang ℤ; f(x) = eˣ là song ánh từ ℝ sang ℝ⁺."
      }
    ]
  },
  {
    "id": 46,
    "chapterId": 2,
    "title": "Composition of functions",
    "prompt": "Let f(x) = 2x + 1 and g(x) = x² on ℝ. What is (g ∘ f)(x)?",
    "options": [
      "2x² + 1",
      "2x³ + x²",
      "4x² + 4x + 1",
      "4x² + 1"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "(g ∘ f)(x) = g(f(x)) = (2x + 1)² = 4x² + 4x + 1. Phương án A là (f ∘ g)(x) = f(x²) = 2x² + 1. Hợp hàm không giao hoán: ví dụ h(x) = ⌊x⌋, k(x) = x/2 cho (h ∘ k)(5) = ⌊2,5⌋ = 2 còn (k ∘ h)(5) = 5/2 = 2,5."
      }
    ]
  },
  {
    "id": 47,
    "chapterId": 2,
    "title": "Inverse functions",
    "prompt": "The inverse of a bijection f: ℝ → ℝ is f⁻¹(y) = (y + 7)/3. Which function is f?",
    "options": [
      "f(x) = 3x − 7",
      "f(x) = 3x + 7",
      "f(x) = (x − 7)/3",
      "f(x) = x/3 − 7"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Từ y = 3x − 7 suy ra x = (y + 7)/3. Kiểm tra: f⁻¹(f(x)) = (3x − 7 + 7)/3 = x. Hàm ngược của B là (y − 7)/3, của C là 3y + 7, của D là 3(y + 7). Hàm có ngược khi và chỉ khi là song ánh: f(x) = x³ + 1 có ngược ∛(y − 1); f(x) = x² trên ℝ và f(n) = 2n trên ℤ không có ngược (không đơn ánh/toàn ánh)."
      }
    ]
  },
  {
    "id": 48,
    "chapterId": 2,
    "title": "Sequences: general term",
    "prompt": "Which formula gives the sequence 1/2, −2/3, 3/4, −4/5, …?",
    "options": [
      "aₙ = (−1)ⁿ · n/(n + 1)",
      "aₙ = (−1)ⁿ⁺¹ · n/(n + 1)",
      "aₙ = (−1)ⁿ⁺¹ · n/(n + 2)",
      "aₙ = (−1)ⁿ⁺¹ · (n + 1)/n"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Tử là n, mẫu là n + 1, dấu dương ở n lẻ nên dùng (−1)ⁿ⁺¹. Kiểm tra: a₁ = 1/2, a₂ = −2/3. A cho a₁ = −1/2; C cho a₁ = 1/3; D cho a₁ = 2. Các dạng khác: −2, 1, 4, 7, … là aₙ = 3n − 5; 3, 6, 12, 24, … là aₙ = 3 · 2ⁿ⁻¹; 1, 2, 2, 3, 3, 3, … là aₙ = ⌈(√(8n + 1) − 1)/2⌉; Fibonacci là aₙ = aₙ₋₁ + aₙ₋₂ với a₁ = a₂ = 1."
      }
    ]
  },
  {
    "id": 49,
    "chapterId": 2,
    "title": "Summations (telescoping)",
    "prompt": "Compute Σᵢ₌₁¹⁰⁰ 1/(i(i + 1)).",
    "options": [
      "1",
      "99/100",
      "101/100",
      "100/101"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Tách 1/(i(i + 1)) = 1/i − 1/(i + 1). Các số hạng triệt tiêu liên tiếp: (1 − 1/2) + (1/2 − 1/3) + … + (1/100 − 1/101) = 1 − 1/101 = 100/101. Các tổng hay gặp khác: Σᵢ₌₁⁵⁰(2i − 1) = 2500; Σᵢ₌₁¹⁰ i² = 10·11·21/6 = 385; Σᵢ₌₀¹⁰ 2ⁱ = 2¹¹ − 1 = 2047; Σᵢ₌₁¹⁰⁰ 3ⁱ/4ⁱ⁺¹ = (3/4)(1 − (3/4)¹⁰⁰)."
      }
    ]
  },
  {
    "id": 50,
    "chapterId": 2,
    "title": "Double sums",
    "prompt": "Compute Σᵢ₌₁² Σⱼ₌₀² (i + 2j).",
    "options": [
      "15",
      "18",
      "21",
      "24"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Tính tổng trong trước. Với i cố định: Σⱼ₌₀² (i + 2j) = 3i + 2(0 + 1 + 2) = 3i + 6. Sau đó Σᵢ₌₁² (3i + 6) = 9 + 12 = 21. Thêm: khi các biến độc lập thì tổng kép là tích, ví dụ Σᵢ₌₁¹⁰ Σⱼ₌₁¹⁰⁰ ij = 55 · 5050 = 277 750; khi cận trong phụ thuộc i, ví dụ Σᵢ₌₁³ Σⱼ₌₁ⁱ j = 1 + 3 + 6 = 10."
      }
    ]
  },
  {
    "id": 51,
    "chapterId": 2,
    "title": "One-to-one functions (the domain matters)",
    "prompt": "Which function is one-to-one?",
    "options": [
      "f: ℤ → ℤ, f(n) = n²",
      "f: ℝ → ℝ, f(x) = |x|",
      "f: ℝ⁺ → ℝ, f(x) = x² + 1",
      "f: ℤ → ℤ, f(n) = ⌈n/2⌉"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Trên ℝ⁺ (x, y > 0): x² + 1 = y² + 1 ⇒ x² = y² ⇒ x = y. A và B có f(1) = f(−1). D có f(1) = f(2) = 1. Cùng công thức x² nhưng đổi miền từ ℝ sang ℝ⁺ thì thành đơn ánh, nên luôn xét kỹ miền xác định."
      }
    ]
  },
  {
    "id": 52,
    "chapterId": 2,
    "title": "Proving that a function is a bijection",
    "prompt": "To prove that f: ℝ → ℝ, f(x) = 2x + 5 is a bijection, which argument is correct?",
    "options": [
      "If f(x₁) = f(x₂) then x₁ = x₂; and for every y, x = (y − 5)/2 satisfies f(x) = y.",
      "Check that f(0) ≠ f(1).",
      "Show that f(x) > 0 for every x.",
      "Show that f(f(x)) = x for every x."
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Đơn ánh: 2x₁ + 5 = 2x₂ + 5 ⇒ x₁ = x₂. Toàn ánh: với mọi y, x = (y − 5)/2 cho f(x) = y. Vậy f là song ánh với f⁻¹(y) = (y − 5)/2. B chỉ kiểm tra một cặp nên không chứng minh được. C sai vì f nhận cả giá trị âm (f(−3) = −1). D sai vì f(f(x)) = 4x + 15."
      }
    ]
  },
  {
    "id": 53,
    "chapterId": 2,
    "title": "Set identities (De Morgan)",
    "prompt": "Which set equals the complement of A ∪ (B ∩ C)?",
    "options": [
      "Ā ∪ (B̄ ∩ C̄)",
      "Ā ∩ (B̄ ∪ C̄)",
      "Ā ∩ (B̄ ∩ C̄)",
      "Ā ∪ (B̄ ∪ C̄)"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "complement(A ∪ (B ∩ C))\n= Ā ∩ complement(B ∩ C)    (De Morgan: bù của hợp = giao của các bù)\n= Ā ∩ (B̄ ∪ C̄)             (De Morgan: bù của giao = hợp của các bù)\nQuy tắc: bù đổi ∪ thành ∩ và ∩ thành ∪, đồng thời lấy bù từng tập."
      }
    ]
  },
  {
    "id": 54,
    "chapterId": 2,
    "title": "Membership table with three sets",
    "prompt": "A membership table is used to prove A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C). How many rows does it need, and what is the value of A ∩ (B ∪ C) in the row (A, B, C) = (1, 0, 1)?",
    "options": [
      "4 rows, value 0",
      "8 rows, value 0",
      "4 rows, value 1",
      "8 rows, value 1"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Ba tập nên có 2³ = 8 dòng. Với (1, 0, 1): B ∪ C = 0 ∪ 1 = 1 nên A ∩ (B ∪ C) = 1 ∩ 1 = 1. Vế phải ở dòng này: (1 ∩ 0) ∪ (1 ∩ 1) = 0 ∪ 1 = 1, khớp."
      }
    ]
  },
  {
    "id": 55,
    "chapterId": 2,
    "title": "Composition of functions on finite sets",
    "prompt": "Let f: {1, 2, 3} → {a, b, c} with f(1) = b, f(2) = c, f(3) = a, and g: {a, b, c} → {x, y, z} with g(a) = z, g(b) = x, g(c) = y. What is (g ∘ f)(2)?",
    "options": [
      "y",
      "x",
      "z",
      "c"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "(g ∘ f)(2) = g(f(2)) = g(c) = y. Tính tương tự: (g ∘ f)(1) = g(b) = x và (g ∘ f)(3) = g(a) = z. D là f(2), chưa áp dụng g."
      }
    ]
  },
  {
    "id": 56,
    "chapterId": 2,
    "title": "Finding an inverse function",
    "prompt": "Let f: ℝ → ℝ, f(x) = 5 − 2x. What is f⁻¹(y)?",
    "options": [
      "(y − 5)/2",
      "(y + 5)/2",
      "2y − 5",
      "(5 − y)/2"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Giải x theo y: y = 5 − 2x ⇒ 2x = 5 − y ⇒ x = (5 − y)/2. Kiểm tra: f(f⁻¹(y)) = 5 − 2 · (5 − y)/2 = y. Hàm là song ánh nên có ngược."
      }
    ]
  },
  {
    "id": 57,
    "chapterId": 2,
    "title": "Recurrence relations",
    "prompt": "A sequence is defined by a₁ = 2 and aₙ = 3aₙ₋₁ − 1 for n ≥ 2. What is a₄?",
    "options": [
      "26",
      "38",
      "41",
      "44"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Tính lần lượt: a₂ = 3 · 2 − 1 = 5; a₃ = 3 · 5 − 1 = 14; a₄ = 3 · 14 − 1 = 41."
      }
    ]
  },
  {
    "id": 58,
    "chapterId": 2,
    "title": "Geometric and arithmetic sequences",
    "prompt": "What is the 8th term of the geometric sequence 3, 6, 12, 24, …?",
    "options": [
      "192",
      "384",
      "768",
      "48"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Cấp số nhân có số hạng đầu 3, công bội 2: aₙ = 3 · 2ⁿ⁻¹, nên a₈ = 3 · 2⁷ = 384. Với cấp số cộng thì aₙ = a₁ + (n − 1)d, ví dụ 5, 8, 11, … có aₙ = 3n + 2."
      }
    ]
  },
  {
    "id": 59,
    "chapterId": 2,
    "title": "Summation with a different starting index",
    "prompt": "Compute Σᵢ₌₅²⁰ (2i + 1).",
    "options": [
      "400",
      "416",
      "432",
      "441"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Lấy tổng từ 1 đến 20 trừ tổng từ 1 đến 4. Σᵢ₌₁²⁰ (2i + 1) = 2 · 210 + 20 = 440. Σᵢ₌₁⁴ (2i + 1) = 2 · 10 + 4 = 24. Vậy kết quả là 440 − 24 = 416. Cách kiểm tra: có 16 số hạng (i = 5, …, 20), tổng i = 200 nên 2 · 200 + 16 = 416."
      }
    ]
  },
  {
    "id": 60,
    "chapterId": 2,
    "title": "Double sums with dependent bounds",
    "prompt": "Compute Σᵢ₌₁³ Σⱼ₌ᵢ³ j.",
    "options": [
      "10",
      "12",
      "18",
      "14"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Tính tổng trong trước, cận dưới phụ thuộc i: i = 1 cho 1 + 2 + 3 = 6; i = 2 cho 2 + 3 = 5; i = 3 cho 3. Tổng: 6 + 5 + 3 = 14."
      }
    ]
  },
  {
    "id": 61,
    "chapterId": 2,
    "title": "Cartesian product of three sets",
    "prompt": "Let A = {0, 1}, B = {a, b, c}, C = {x, y}. How many elements does A × B × C have, and how many of them have first coordinate 0?",
    "options": [
      "12 elements, 6 with first coordinate 0",
      "12 elements, 4 with first coordinate 0",
      "7 elements, 3 with first coordinate 0",
      "12 elements, 12 with first coordinate 0"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "|A × B × C| = 2 · 3 · 2 = 12. Các phần tử có tọa độ đầu bằng 0 là {0} × B × C, có 1 · 3 · 2 = 6 phần tử. C nhầm tích thành tổng (2 + 3 + 2 = 7)."
      }
    ]
  },
  {
    "id": 62,
    "chapterId": 2,
    "title": "Counting with inclusion–exclusion",
    "prompt": "In a class of 40 students, 25 take Math, 20 take Physics and 8 take neither. How many take both?",
    "options": [
      "5",
      "8",
      "13",
      "17"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Số học ít nhất một môn là |M ∪ P| = 40 − 8 = 32. Từ |M ∪ P| = |M| + |P| − |M ∩ P| suy ra |M ∩ P| = 25 + 20 − 32 = 13."
      }
    ]
  },
  {
    "id": 63,
    "chapterId": 5,
    "title": "Sum rule",
    "prompt": "A club has 18 juniors and 14 seniors, and nobody is in both groups. In how many ways can one member be chosen as the club representative?",
    "options": [
      "252",
      "32",
      "4",
      "14"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Dùng quy tắc cộng vì chọn đúng một người từ hai nhóm rời nhau: 18 + 14 = 32."
      },
      {
        "type": "text",
        "text": "A = 18 · 14 đếm số cách chọn một cặp (một người ở mỗi nhóm), nên dùng quy tắc nhân."
      },
      {
        "type": "text",
        "text": "C = 18 − 14 là hiệu số thành viên, không phải số cách chọn."
      }
    ]
  },
  {
    "id": 64,
    "chapterId": 5,
    "title": "Product rule",
    "prompt": "A set menu consists of one appetizer, one main course and one dessert. There are 5 appetizers, 4 main courses and 3 desserts. How many different set menus are possible?",
    "options": [
      "12",
      "20",
      "60",
      "15"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Ba lựa chọn độc lập nối tiếp nhau nên nhân: 5 · 4 · 3 = 60. A là tổng 5 + 4 + 3 (nhầm với quy tắc cộng), B và D chỉ nhân hai trong ba số."
      }
    ]
  },
  {
    "id": 65,
    "chapterId": 5,
    "title": "Inclusion–exclusion: neither",
    "prompt": "In a survey of 120 people, 70 like tea, 65 like coffee and 30 like both. How many people like neither?",
    "options": [
      "15",
      "35",
      "55",
      "105"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Số người thích ít nhất một loại: |T ∪ C| = 70 + 65 − 30 = 105. Số người không thích loại nào: 120 − 105 = 15. D là số người thích ít nhất một loại, chưa trừ ra khỏi 120."
      }
    ]
  },
  {
    "id": 66,
    "chapterId": 5,
    "title": "Counting multiples",
    "prompt": "How many positive integers not exceeding 2026 are divisible by 7?",
    "options": [
      "290",
      "288",
      "286",
      "289"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Số bội của 7 không vượt quá n là ⌊n/7⌋: ⌊2026/7⌋ = ⌊289,43…⌋ = 289 (kiểm tra: 7 · 289 = 2023 ≤ 2026 còn 7 · 290 = 2030 > 2026). A là kết quả làm tròn lên."
      }
    ]
  },
  {
    "id": 67,
    "chapterId": 5,
    "title": "Counting multiples in an interval",
    "prompt": "How many three-digit positive integers (100 to 999) are divisible by 7?",
    "options": [
      "142",
      "128",
      "129",
      "127"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Đếm các bội của 7 từ 1 đến 999 rồi trừ các bội từ 1 đến 99: ⌊999/7⌋ − ⌊99/7⌋ = 142 − 14 = 128. A quên trừ các số có ít hơn ba chữ số. C và D lệch một đơn vị do xử lý sai cận."
      }
    ]
  },
  {
    "id": 68,
    "chapterId": 5,
    "title": "Divisible by either number",
    "prompt": "How many positive integers not exceeding 500 are divisible by 6 or by 15?",
    "options": [
      "116",
      "99",
      "100",
      "83"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Bao hàm – loại trừ. Chia hết cho cả 6 và 15 nghĩa là chia hết cho BCNN(6, 15) = 30."
      },
      {
        "type": "text",
        "text": "|A| = ⌊500/6⌋  = 83   (chia hết cho 6)\n|B| = ⌊500/15⌋ = 33   (chia hết cho 15)\n|A ∩ B| = ⌊500/30⌋ = 16\n|A ∪ B| = 83 + 33 − 16 = 100"
      },
      {
        "type": "text",
        "text": "A = 83 + 33 quên trừ phần chung; D chỉ đếm bội của 6."
      }
    ]
  },
  {
    "id": 69,
    "chapterId": 5,
    "title": "Divisible by one but not the other",
    "prompt": "How many positive integers not exceeding 300 are divisible by 6 but not by 9?",
    "options": [
      "34",
      "50",
      "16",
      "66"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Số chia hết cho 6 là ⌊300/6⌋ = 50. Trong đó, các số cũng chia hết cho 9 là các số chia hết cho BCNN(6, 9) = 18, có ⌊300/18⌋ = 16 số. Vậy đáp án là 50 − 16 = 34. B chưa loại các số chia hết cho 9, D cộng thay vì trừ."
      }
    ]
  },
  {
    "id": 70,
    "chapterId": 5,
    "title": "Bit strings with fixed positions",
    "prompt": "How many bit strings of length 10 start with 11 and end with 0?",
    "options": [
      "1024",
      "256",
      "64",
      "128"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Ba bit đã cố định (hai bit đầu và bit cuối), còn 10 − 3 = 7 bit tự do, mỗi bit 2 lựa chọn: 2⁷ = 128."
      }
    ]
  },
  {
    "id": 71,
    "chapterId": 5,
    "title": "Bit strings: inclusion–exclusion",
    "prompt": "How many bit strings of length 8 start with 1 or end with 01?",
    "options": [
      "192",
      "160",
      "128",
      "32"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Gọi A: chuỗi bắt đầu bằng 1; B: chuỗi kết thúc bằng 01."
      },
      {
        "type": "text",
        "text": "|A|     = 2⁷ = 128   (cố định 1 bit)\n|B|     = 2⁶ = 64    (cố định 2 bit)\n|A ∩ B| = 2⁵ = 32    (cố định 3 bit)\n|A ∪ B| = 128 + 64 − 32 = 160"
      },
      {
        "type": "text",
        "text": "A = 128 + 64 quên trừ phần chung; D chỉ là |A ∩ B|."
      }
    ]
  },
  {
    "id": 72,
    "chapterId": 5,
    "title": "Counting functions",
    "prompt": "How many functions are there from a set with 4 elements to a set with 3 elements?",
    "options": [
      "64",
      "12",
      "81",
      "24"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Mỗi trong 4 phần tử của tập nguồn có 3 lựa chọn ảnh, các lựa chọn độc lập nên có 3⁴ = 81 hàm. A = 4³ là nhầm vai trò hai tập, B = 4 · 3, D = 4!."
      }
    ]
  },
  {
    "id": 73,
    "chapterId": 5,
    "title": "Counting injective functions",
    "prompt": "How many one-to-one functions are there from a set with 3 elements to a set with 6 elements?",
    "options": [
      "120",
      "216",
      "18",
      "720"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Phần tử thứ nhất có 6 lựa chọn ảnh, phần tử thứ hai còn 5 (khác ảnh trước), phần tử thứ ba còn 4: 6 · 5 · 4 = 120. B = 6³ là số hàm bất kỳ (cho phép trùng ảnh), không phải hàm đơn ánh."
      }
    ]
  },
  {
    "id": 74,
    "chapterId": 5,
    "title": "Impossible injection",
    "prompt": "How many one-to-one functions are there from a set with 6 elements to a set with 4 elements?",
    "options": [
      "360",
      "4096",
      "24",
      "0"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Một hàm đơn ánh cần các ảnh đôi một khác nhau, nhưng tập đích chỉ có 4 phần tử cho 6 phần tử nguồn, nên theo nguyên lý chuồng bồ câu không tồn tại hàm đơn ánh. Khi m > n, số hàm đơn ánh bằng 0; công thức n!/(n−m)! chỉ áp dụng khi m ≤ n. B = 4⁶ là số hàm bất kỳ."
      }
    ]
  },
  {
    "id": 75,
    "chapterId": 5,
    "title": "Sum and product rules",
    "prompt": "A password is either one letter followed by two digits, or two letters followed by one digit. There are 26 letters and 10 digits, and repetition is allowed. How many passwords are possible?",
    "options": [
      "6,760",
      "9,360",
      "2,600",
      "676,000"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Hai dạng mật khẩu rời nhau nên dùng quy tắc cộng; mỗi dạng dùng quy tắc nhân:"
      },
      {
        "type": "text",
        "text": "Dạng 1: 26 · 10 · 10 = 2,600\nDạng 2: 26 · 26 · 10 = 6,760\nTổng:   2,600 + 6,760 = 9,360"
      },
      {
        "type": "text",
        "text": "A và C chỉ tính một dạng."
      }
    ]
  },
  {
    "id": 76,
    "chapterId": 5,
    "title": "License plates with repetition",
    "prompt": "A license plate has three letters followed by three digits. Letters and digits may repeat. How many plates are possible?",
    "options": [
      "17,576",
      "1,000,000",
      "17,576,000",
      "15,600,000"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "26³ · 10³ = 17,576 · 1,000 = 17,576,000. A chỉ tính phần chữ, B chỉ tính phần số. D là kết quả khi chữ cái không được lặp (26 · 25 · 24 · 1000), trái với đề."
      }
    ]
  },
  {
    "id": 77,
    "chapterId": 5,
    "title": "Subsets containing a fixed element",
    "prompt": "How many subsets of a 9-element set contain a particular element x?",
    "options": [
      "256",
      "512",
      "128",
      "9"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Mỗi tập con tương ứng một chuỗi bit độ dài 9 (bit thứ i bằng 1 nếu phần tử thứ i thuộc tập). Tập con chứa x thì bit của x cố định bằng 1, còn 8 bit còn lại tự do: 2⁸ = 256. B = 2⁹ là tổng số tập con (kể cả không chứa x)."
      }
    ]
  },
  {
    "id": 78,
    "chapterId": 1,
    "title": "Mệnh đề kéo theo",
    "prompt": "When is the proposition p → q false?",
    "options": ["p đúng, q đúng", "p đúng, q sai", "p sai, q đúng", "p sai, q sai"],
    "answer": "B",
    "explanation": [{ "type": "text", "text": "p → q chỉ sai khi giả thiết p đúng nhưng kết luận q sai." }]
  },
  {
    "id": 79,
    "chapterId": 1,
    "title": "Định luật De Morgan",
    "prompt": "Which expression is equivalent to ¬(p ∧ q) by De Morgan’s law?",
    "options": ["¬p ∧ ¬q", "¬p ∨ ¬q", "p ∨ q", "p ∧ q"],
    "answer": "B",
    "explanation": [{ "type": "text", "text": "Theo định luật De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q." }]
  },
  {
    "id": 80,
    "chapterId": 2,
    "title": "Tập lũy thừa",
    "prompt": "If |A| = 4, how many elements are in the power set P(A)?",
    "options": ["4", "8", "16", "32"],
    "answer": "C",
    "explanation": [{ "type": "text", "text": "|P(A)| = 2^|A| = 2^4 = 16." }]
  },
  {
    "id": 81,
    "chapterId": 2,
    "title": "Số hàm từ A đến B",
    "prompt": "For f: A → B with |A| = 3 and |B| = 5, how many functions from A to B exist?",
    "options": ["15", "60", "125", "243"],
    "answer": "C",
    "explanation": [{ "type": "text", "text": "Số hàm = n^m = 5^3 = 125." }]
  },
  {
    "id": 82,
    "chapterId": 2,
    "title": "Số hàm đơn ánh",
    "prompt": "For f: A → B with |A| = 4 and |B| = 6, how many injective functions exist?",
    "options": ["24", "360", "720", "1296"],
    "answer": "B",
    "explanation": [{ "type": "text", "text": "Số đơn ánh = n!/(n−m)! = 6!/2! = 720/2 = 360." }]
  },
  {
    "id": 83,
    "chapterId": 3,
    "title": "Độ phức tạp Big-O",
    "prompt": "For f(n) = 5n³ + 2n² + 7, which is the tightest Big-O upper bound among the choices?",
    "options": ["O(n)", "O(n²)", "O(n³)", "O(n⁴)"],
    "answer": "C",
    "explanation": [{ "type": "text", "text": "Hạng tử bậc cao nhất chi phối khi n đủ lớn. Vì vậy f(n) = O(n³), là cận chặt nhất trong các lựa chọn." }]
  },
  {
    "id": 84,
    "chapterId": 3,
    "title": "Phép modulo",
    "prompt": "What is 17 mod 5?",
    "options": ["2", "3", "4", "5"],
    "answer": "A",
    "explanation": [{ "type": "text", "text": "17 = 5 × 3 + 2, nên 17 mod 5 = 2." }]
  },
  {
    "id": 85,
    "chapterId": 3,
    "title": "Thuật toán Euclid",
    "prompt": "What is gcd(48, 18)?",
    "options": ["2", "3", "6", "9"],
    "answer": "C",
    "explanation": [{ "type": "text", "text": "Dùng thuật toán Euclid: gcd(48, 18) = gcd(18, 12) = gcd(12, 6) = gcd(6, 0) = 6." }]
  },
  {
    "id": 86,
    "chapterId": 7,
    "title": "Dãy Fibonacci",
    "prompt": "What is the seventh Fibonacci number, with F₁ = F₂ = 1?",
    "options": ["8", "13", "21", "34"],
    "answer": "B",
    "explanation": [{ "type": "text", "text": "F₁=1, F₂=1, F₃=2, F₄=3, F₅=5, F₆=8, F₇=13." }]
  },
  {
    "id": 87,
    "chapterId": 5,
    "title": "Tổ hợp",
    "prompt": "What is C(5,2)?",
    "options": ["5", "10", "20", "25"],
    "answer": "B",
    "explanation": [{ "type": "text", "text": "C(5,2) = 5!/(2!×3!) = 120/(2×6) = 10." }]
  },
  {
    "id": 88,
    "chapterId": 9,
    "title": "Đồ thị đầy đủ",
    "prompt": "How many edges does the complete graph K₅ have?",
    "options": ["5", "8", "10", "15"],
    "answer": "C",
    "explanation": [{ "type": "text", "text": "Số cạnh của Kₙ là n(n−1)/2. Với n=5, số cạnh = 5×4/2 = 10." }]
  },
  {
    "id": 89,
    "chapterId": 9,
    "title": "Định lý bắt tay",
    "prompt": "A finite undirected graph has 6 vertices and a total degree sum of 14. How many edges does it have?",
    "options": ["6", "7", "8", "14"],
    "answer": "B",
    "explanation": [{ "type": "text", "text": "Theo định lý bắt tay: tổng bậc các đỉnh bằng 2|E|. Do đó 14 = 2|E|, suy ra |E| = 7." }]
  },
  {
    "id": 90,
    "chapterId": 9,
    "title": "Chu trình Euler",
    "prompt": "When does a finite connected undirected graph with at least one edge have an Euler circuit?",
    "options": ["Có chính xác 2 đỉnh bậc lẻ", "Tất cả các đỉnh có bậc chẵn", "Có ít nhất 1 đỉnh bậc lẻ", "Mọi đỉnh có bậc bằng nhau"],
    "answer": "B",
    "explanation": [{ "type": "text", "text": "Đồ thị vô hướng liên thông có chu trình Euler khi và chỉ khi mọi đỉnh đều có bậc chẵn." }]
  },
  {
    "id": 91,
    "chapterId": 10,
    "title": "Số cạnh của cây",
    "prompt": "How many edges does a tree with 10 vertices have?",
    "options": ["8", "9", "10", "11"],
    "answer": "B",
    "explanation": [{ "type": "text", "text": "Cây có n đỉnh thì có n−1 cạnh. Với n=10, số cạnh là 9." }]
  },
  {
    "id": 92,
    "chapterId": 10,
    "title": "Số lá của cây nhị phân đầy đủ",
    "prompt": "How many leaves does a full binary tree with 15 vertices have?",
    "options": ["7", "8", "9", "10"],
    "answer": "B",
    "explanation": [{ "type": "text", "text": "Với cây nhị phân đầy đủ, n = 2i + 1. Do đó 15 = 2i + 1 nên i = 7 đỉnh trong. Số lá = 15 − 7 = 8." }]
  },
  {
    "id": 93,
    "chapterId": 3,
    "title": "Algorithm properties",
    "prompt": "Which property requires an algorithm to stop after a finite number of steps?",
    "options": [
      "Definiteness",
      "Finiteness",
      "Generality",
      "Correctness"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Finiteness: dừng sau hữu hạn bước."
      },
      {
        "type": "text",
        "text": "Phương án khác: A: bước được định nghĩa rõ; C: dùng cho mọi bộ dữ liệu cùng dạng; D: cho kết quả đúng."
      }
    ]
  },
  {
    "id": 94,
    "chapterId": 3,
    "title": "Maximum comparisons",
    "prompt": "Using the slide analysis, how many comparisons does Max use on 50 integers?",
    "options": [
      "49",
      "50",
      "99",
      "100"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "2n−1 = 99."
      },
      {
        "type": "text",
        "text": "Phương án khác: 49 là số lần lặp; 50 là số phần tử; 100 = 2n, thừa 1."
      }
    ]
  },
  {
    "id": 95,
    "chapterId": 3,
    "title": "Linear search",
    "prompt": "Linear search finds x at position 7. Total comparisons?",
    "options": [
      "15",
      "14",
      "16",
      "7"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "2i+1 = 15."
      },
      {
        "type": "text",
        "text": "Phương án khác: 14 = 2i; 16 = 2i+2 là công thức khi không tìm thấy; 7 là vị trí."
      }
    ]
  },
  {
    "id": 96,
    "chapterId": 3,
    "title": "Linear search",
    "prompt": "Linear search on 20 elements, x not in the list. Total comparisons?",
    "options": [
      "40",
      "41",
      "21",
      "42"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "2n+2 = 42."
      },
      {
        "type": "text",
        "text": "Phương án khác: 40 bỏ hai phép so sánh khi thoát và sau vòng lặp; 41 bỏ một; 21 chỉ đếm khoảng một phép mỗi phần tử."
      }
    ]
  },
  {
    "id": 97,
    "chapterId": 3,
    "title": "Binary search",
    "prompt": "Binary search on 64 elements uses how many comparisons?",
    "options": [
      "12",
      "14",
      "13",
      "64"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "n = 2^6 nên 2·6+2 = 14."
      },
      {
        "type": "text",
        "text": "Phương án khác: 12 thiếu 2 phép ngoài; 13 thiếu 1; 64 là kiểu tuyến tính."
      }
    ]
  },
  {
    "id": 98,
    "chapterId": 3,
    "title": "Binary search bounds",
    "prompt": "Binary search for 12 in 1,3,4,7,9,12,15,20. The pairs (i, j) after each loop are:",
    "options": [
      "(5,8), (5,6), (6,6)",
      "(4,8), (6,8), (6,6)",
      "(5,8), (7,8), (7,7)",
      "(1,4), (3,4), (4,4)"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "m=4: a4=7<12 nên i=5; m=6: a6=12, không lớn hơn nên j=6; m=5: a5=9<12 nên i=6."
      },
      {
        "type": "text",
        "text": "Phương án khác: B bắt đầu i=4, trong khi i=m+1; C loại mất vị trí 6; D đi sang nửa trái dù 12>7."
      }
    ]
  },
  {
    "id": 99,
    "chapterId": 3,
    "title": "Bubble sort",
    "prompt": "List 3,2,4,1,5 after the first pass of bubble sort:",
    "options": [
      "2,3,4,1,5",
      "2,1,3,4,5",
      "2,3,1,4,5",
      "1,2,3,4,5"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Đổi (3,2), giữ (3,4), đổi (4,1), giữ (4,5)."
      },
      {
        "type": "text",
        "text": "Phương án khác: A chưa đổi (4,1); B là sau lượt 2; D là khi đã sắp xong."
      }
    ]
  },
  {
    "id": 100,
    "chapterId": 3,
    "title": "Bubble sort",
    "prompt": "Starting with the list 3, 2, 4, 1, 5, what is the list after the second pass of bubble sort?",
    "options": [
      "2,3,1,4,5",
      "2,1,3,4,5",
      "1,2,3,4,5",
      "3,1,2,4,5"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Từ 2,3,1,4,5 đổi (3,1)."
      },
      {
        "type": "text",
        "text": "Phương án khác: A là sau lượt 1; C cần thêm lượt 3; D không xuất hiện."
      }
    ]
  },
  {
    "id": 101,
    "chapterId": 3,
    "title": "Insertion sort",
    "prompt": "Insertion sort on 5,2,4,1. After the third element is inserted:",
    "options": [
      "2,5,4,1",
      "1,2,4,5",
      "4,2,5,1",
      "2,4,5,1"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "2,5 rồi chèn 4 được 2,4,5, số 1 giữ nguyên."
      },
      {
        "type": "text",
        "text": "Phương án khác: A chưa chèn 4; B đã chèn cả phần tử thứ tư; C sai thứ tự."
      }
    ]
  },
  {
    "id": 102,
    "chapterId": 3,
    "title": "Greedy change",
    "prompt": "Greedy change for 87 cents (25, 10, 5, 1) uses how many coins?",
    "options": [
      "6",
      "5",
      "7",
      "8"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "25×3 + 10 + 1×2 = 87, tức 6 đồng."
      },
      {
        "type": "text",
        "text": "Phương án khác: 5 đồng không tạo được 87; 7 và 8 không tối ưu."
      }
    ]
  },
  {
    "id": 103,
    "chapterId": 3,
    "title": "Big-O",
    "prompt": "The best big-O estimate of x^5 − 2x^2 + 7 is:",
    "options": [
      "O(x^2)",
      "O(x^4)",
      "O(x^5)",
      "O(x^7)"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Đa thức bậc 5."
      },
      {
        "type": "text",
        "text": "Phương án khác: A, B nhỏ hơn bậc nên không chặn được; D đúng là chặn trên nhưng không tốt nhất."
      }
    ]
  },
  {
    "id": 104,
    "chapterId": 3,
    "title": "Big-O products",
    "prompt": "Best estimate of (n^3 + 2n)(n! + n^2·5^n):",
    "options": [
      "O(n^5·5^n)",
      "O(n^3·n!)",
      "O(n!)",
      "O(n·n!)"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Lấy số hạng lớn nhất mỗi ngoặc: n^3 và n!."
      },
      {
        "type": "text",
        "text": "Phương án khác: n! lớn hơn n^2·5^n nên A sai; C, D thiếu lũy thừa n^3."
      }
    ]
  },
  {
    "id": 105,
    "chapterId": 3,
    "title": "Big-O powers",
    "prompt": "Smallest integer n with x^3 + x^5·log x = O(x^n):",
    "options": [
      "5",
      "3",
      "4",
      "6"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "x^5·log x lớn hơn x^5 nên cần n=6."
      },
      {
        "type": "text",
        "text": "Phương án khác: 5 không chặn được log x; 3 và 4 còn nhỏ hơn."
      }
    ]
  },
  {
    "id": 106,
    "chapterId": 3,
    "title": "Logarithmic growth",
    "prompt": "Smallest integer n with x^5 + x^3(log x)^4 = O(x^n):",
    "options": [
      "5",
      "6",
      "7",
      "4"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "x^3(log x)^4 nhỏ hơn x^5 nên bậc là 5."
      },
      {
        "type": "text",
        "text": "Phương án khác: 6, 7 không nhỏ nhất; 4 không chặn được x^5."
      }
    ]
  },
  {
    "id": 107,
    "chapterId": 3,
    "title": "Growth order",
    "prompt": "Which list is in increasing order of growth?",
    "options": [
      "n^100, log n, 2^n, n!",
      "log n, 2^n, n^100, n!",
      "log n, n^100, n!, 2^n",
      "log n, n^100, 2^n, n!"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "log < đa thức < mũ < giai thừa."
      },
      {
        "type": "text",
        "text": "Phương án khác: A đặt n^100 trước log; B đặt 2^n trước n^100; C đặt n! trước 2^n."
      }
    ]
  },
  {
    "id": 108,
    "chapterId": 3,
    "title": "Theta bound",
    "prompt": "(n^2 + 1)(n + log n) is:",
    "options": [
      "Θ(n^2)",
      "Θ(n^3)",
      "Θ(n^2 log n)",
      "Θ(n^4)"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "n^2 · n = n^3."
      },
      {
        "type": "text",
        "text": "Phương án khác: A bỏ thừa số sau; C coi log n lớn hơn n; D thừa một bậc."
      }
    ]
  },
  {
    "id": 109,
    "chapterId": 3,
    "title": "Theta bound",
    "prompt": "Which function is NOT Θ(x^3)?",
    "options": [
      "x^2·log x + 3x + 1",
      "2x^3 + x^2 + 3",
      "x^3 − x",
      "x^3 + x·log x"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "x^2 log x nhỏ hơn hẳn x^3."
      },
      {
        "type": "text",
        "text": "Phương án khác: B, C, D đều có số hạng trội bậc 3."
      }
    ]
  },
  {
    "id": 110,
    "chapterId": 3,
    "title": "Bubble sort complexity",
    "prompt": "Worst-case complexity of bubble sort:",
    "options": [
      "O(n)",
      "O(n log n)",
      "O(n^2)",
      "O(2^n)"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Khoảng n(n−1)/2 lần so sánh."
      },
      {
        "type": "text",
        "text": "Phương án khác: O(n), O(n log n) quá nhỏ; O(2^n) không phải chặn sát."
      }
    ]
  },
  {
    "id": 111,
    "chapterId": 3,
    "title": "Division algorithm",
    "prompt": "Quotient and remainder when −23 is divided by 7:",
    "options": [
      "−3, −2",
      "−4, 5",
      "−3, 2",
      "4, −5"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "−23 = 7·(−4)+5."
      },
      {
        "type": "text",
        "text": "Phương án khác: A, D có số dư âm (phải 0 ≤ r < 7); C ứng với −19."
      }
    ]
  },
  {
    "id": 112,
    "chapterId": 3,
    "title": "Negative modulo",
    "prompt": "−125 mod 11 equals:",
    "options": [
      "4",
      "−4",
      "8",
      "7"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "−125 = 11·(−12)+7."
      },
      {
        "type": "text",
        "text": "Phương án khác: 4 = 125 mod 11; −4 âm; 8 tính sai."
      }
    ]
  },
  {
    "id": 113,
    "chapterId": 3,
    "title": "Modular arithmetic",
    "prompt": "If a ≡ 4 and b ≡ 5 (mod 7), then (ab + a) mod 7 is:",
    "options": [
      "3",
      "6",
      "2",
      "4"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "4·5+4 = 24 ≡ 3."
      },
      {
        "type": "text",
        "text": "Phương án khác: 6 = 20 mod 7 (quên cộng a); 2 = (a+b) mod 7; 4 là a."
      }
    ]
  },
  {
    "id": 114,
    "chapterId": 3,
    "title": "Modular recurrence",
    "prompt": "x(n) = (3x(n−1) + 4) mod 7, x(0) = 2. Find x(3).",
    "options": [
      "3",
      "6",
      "1",
      "0"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "x1=3, x2=6, x3=22 mod 7=1."
      },
      {
        "type": "text",
        "text": "Phương án khác: 3 là x1; 6 là x2; 0 không xuất hiện."
      }
    ]
  },
  {
    "id": 115,
    "chapterId": 3,
    "title": "Caesar cipher",
    "prompt": "Caesar encryption (shift 3) of MATH:",
    "options": [
      "OCVJ",
      "PDWK",
      "JXQE",
      "PDVK"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "M→P, A→D, T→W, H→K."
      },
      {
        "type": "text",
        "text": "Phương án khác: A dịch 2; C dịch lùi 3; D đổi H thành V."
      }
    ]
  },
  {
    "id": 116,
    "chapterId": 3,
    "title": "Relatively prime sets",
    "prompt": "Which set is pairwise relatively prime?",
    "options": [
      "{14, 23, 35}",
      "{6, 35, 9}",
      "{10, 17, 25}",
      "{13, 24, 49}"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Mọi cặp của 13, 24, 49 có gcd 1."
      },
      {
        "type": "text",
        "text": "Phương án khác: gcd(14,35)=7; gcd(6,9)=3; gcd(10,25)=5."
      }
    ]
  },
  {
    "id": 117,
    "chapterId": 3,
    "title": "Prime factorization gcd",
    "prompt": "gcd(2^3·3^5·7, 2^5·3^2·5) equals:",
    "options": [
      "72",
      "36",
      "7776",
      "210"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Lấy mũ nhỏ nhất: 2^3·3^2 = 72."
      },
      {
        "type": "text",
        "text": "Phương án khác: 36 thiếu một thừa số 2; 7776 = 2^5·3^5 lấy mũ lớn; 210 = 2·3·5·7."
      }
    ]
  },
  {
    "id": 118,
    "chapterId": 3,
    "title": "GCD and LCM",
    "prompt": "gcd(a,b) = 12, lcm(a,b) = 360, a = 72. Then b =",
    "options": [
      "30",
      "60",
      "120",
      "5"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "b = 12·360/72 = 60."
      },
      {
        "type": "text",
        "text": "Phương án khác: 30, 120 làm tích ab sai; 5 = 360/72."
      }
    ]
  },
  {
    "id": 119,
    "chapterId": 3,
    "title": "Binary expansion",
    "prompt": "Binary expansion of 35:",
    "options": [
      "110001",
      "100101",
      "100011",
      "101001"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "32+2+1 = 35."
      },
      {
        "type": "text",
        "text": "Phương án khác: 110001=49; 100101=37; 101001=41."
      }
    ]
  },
  {
    "id": 120,
    "chapterId": 3,
    "title": "Base conversion",
    "prompt": "(132) in base 5 written in hexadecimal:",
    "options": [
      "24",
      "42",
      "A2",
      "2A"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "25+15+2 = 42 = 2·16+10 = 2A."
      },
      {
        "type": "text",
        "text": "Phương án khác: 24 đảo chữ số; 42 là thập phân; A2 = 162."
      }
    ]
  },
  {
    "id": 121,
    "chapterId": 3,
    "title": "Euclidean algorithm",
    "prompt": "How many divisions does the Euclidean algorithm use for gcd(662, 414)?",
    "options": [
      "5",
      "4",
      "6",
      "3"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "662→414→248→166→82→2, 5 phép chia."
      },
      {
        "type": "text",
        "text": "Phương án khác: 4 dừng sớm; 6 thừa; 3 quá ít."
      }
    ]
  },
  {
    "id": 122,
    "chapterId": 3,
    "title": "Modular exponentiation",
    "prompt": "3^71 mod 13 equals:",
    "options": [
      "1",
      "9",
      "3",
      "12"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "3^3≡1, 71=3·23+2 nên còn 3^2=9."
      },
      {
        "type": "text",
        "text": "Phương án khác: 1 bỏ phần dư mũ; 3 ứng với dư 1; 12 không là lũy thừa của 3 mod 13."
      }
    ]
  },
  {
    "id": 123,
    "chapterId": 4,
    "title": "Induction basis",
    "prompt": "To prove 2^n > n^2 for all n > 4, the basis step is:",
    "options": [
      "P(1)",
      "P(4)",
      "P(5)",
      "P(0)"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "n>4 nên bắt đầu ở 5."
      },
      {
        "type": "text",
        "text": "Phương án khác: P(1), P(0) ngoài phạm vi; P(4): 16>16 sai."
      }
    ]
  },
  {
    "id": 124,
    "chapterId": 4,
    "title": "Inductive hypothesis",
    "prompt": "The inductive hypothesis in ordinary induction is:",
    "options": [
      "P(k) is true for some positive integer k",
      "P(k) is true for all k",
      "P(k+1) is true",
      "P(1) is true"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Giả sử đúng với một k."
      },
      {
        "type": "text",
        "text": "Phương án khác: B là điều cần chứng minh; C là đích của bước quy nạp; D là bước cơ sở."
      }
    ]
  },
  {
    "id": 125,
    "chapterId": 4,
    "title": "Inductive step",
    "prompt": "Proving 1^2 + … + n^2 = n(n+1)(2n+1)/6, the step from k to k+1 adds:",
    "options": [
      "k^2",
      "k+1",
      "2k+1",
      "(k+1)^2"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Số hạng mới là (k+1)^2."
      },
      {
        "type": "text",
        "text": "Phương án khác: k^2 đã có; k+1 chưa bình phương; 2k+1 là hiệu hai bình phương."
      }
    ]
  },
  {
    "id": 126,
    "chapterId": 4,
    "title": "Sum of squares",
    "prompt": "1^2 + 2^2 + … + 10^2 =",
    "options": [
      "355",
      "385",
      "3025",
      "100"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "10·11·21/6 = 385."
      },
      {
        "type": "text",
        "text": "Phương án khác: 355 cộng sai; 3025 là tổng lập phương; 100 chỉ là 10^2."
      }
    ]
  },
  {
    "id": 127,
    "chapterId": 4,
    "title": "Divisibility",
    "prompt": "The largest integer dividing n^3 − n for every n ≥ 2 is:",
    "options": [
      "3",
      "2",
      "6",
      "12"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Tích ba số liên tiếp chia hết cho 6; n=2 cho đúng 6."
      },
      {
        "type": "text",
        "text": "Phương án khác: 2, 3 chưa lớn nhất; 12 không chia hết 6."
      }
    ]
  },
  {
    "id": 128,
    "chapterId": 4,
    "title": "Induction inequality",
    "prompt": "Smallest N such that 2^n > n^2 for all n ≥ N:",
    "options": [
      "5",
      "2",
      "4",
      "6"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Từ 5 trở đi luôn đúng."
      },
      {
        "type": "text",
        "text": "Phương án khác: 2, 4: tại n=4 thì 16>16 sai; 6 không nhỏ nhất."
      }
    ]
  },
  {
    "id": 129,
    "chapterId": 4,
    "title": "Factorial growth",
    "prompt": "Smallest N such that n! > 2^n for all n ≥ N:",
    "options": [
      "3",
      "4",
      "5",
      "2"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "4!=24>16."
      },
      {
        "type": "text",
        "text": "Phương án khác: 2, 3: 3!=6<8; 5 không nhỏ nhất."
      }
    ]
  },
  {
    "id": 130,
    "chapterId": 4,
    "title": "Geometric sum",
    "prompt": "1 + 2 + 4 + … + 2^n =",
    "options": [
      "2^n − 1",
      "2^(n+1)",
      "2^n + 1",
      "2^(n+1) − 1"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Tổng cấp số nhân 2^(n+1)−1."
      },
      {
        "type": "text",
        "text": "Phương án khác: A thiếu số hạng 2^n; B thừa 1; C sai với n=2."
      }
    ]
  },
  {
    "id": 131,
    "chapterId": 4,
    "title": "Strong induction",
    "prompt": "Strong induction differs because the hypothesis assumes:",
    "options": [
      "only P(k)",
      "P(k+1)",
      "P(1), …, P(k) are all true",
      "nothing"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Giả sử đúng tất cả từ P(1) đến P(k)."
      },
      {
        "type": "text",
        "text": "Phương án khác: A là quy nạp thường; B là điều cần chứng minh; D sai."
      }
    ]
  },
  {
    "id": 132,
    "chapterId": 4,
    "title": "Stamp problem",
    "prompt": "Largest postage that cannot be formed with 4-cent and 5-cent stamps:",
    "options": [
      "11",
      "7",
      "12",
      "19"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "11 không viết được, còn 12–15 đều được."
      },
      {
        "type": "text",
        "text": "Phương án khác: 7 nhỏ hơn 11; 12=4·3; 19=4+5·3."
      }
    ]
  },
  {
    "id": 133,
    "chapterId": 4,
    "title": "Strong induction basis",
    "prompt": "To prove postage ≥ 12 using P(k−3) → P(k+1), the basis cases are:",
    "options": [
      "P(12)",
      "P(12) to P(15)",
      "P(12), P(13)",
      "P(4), P(5)"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Bước lùi 4 đơn vị nên cần bốn cơ sở 12–15."
      },
      {
        "type": "text",
        "text": "Phương án khác: A, C thiếu; D ngoài phạm vi."
      }
    ]
  },
  {
    "id": 134,
    "chapterId": 4,
    "title": "Well-ordering principle",
    "prompt": "The well-ordering property states that:",
    "options": [
      "every set of integers has a least element",
      "every finite set is ordered",
      "every set of reals has a minimum",
      "every nonempty set of nonnegative integers has a least element"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Đúng phát biểu."
      },
      {
        "type": "text",
        "text": "Phương án khác: A: số nguyên âm không có min; B không phải tính chất này; C: khoảng (0,1) không có min."
      }
    ]
  },
  {
    "id": 135,
    "chapterId": 4,
    "title": "Recursive sequence",
    "prompt": "x(1) = 5, x(n) = 3x(n−1). Find x(4).",
    "options": [
      "45",
      "135",
      "405",
      "60"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "5,15,45,135."
      },
      {
        "type": "text",
        "text": "Phương án khác: 45 là x3; 405 là x5; 60 = 5·3·4."
      }
    ]
  },
  {
    "id": 136,
    "chapterId": 4,
    "title": "Recursive sequence",
    "prompt": "x(0) = 2, x(n) = x(n−1) + 1. Find x(10).",
    "options": [
      "11",
      "10",
      "12",
      "20"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "x10 = 2+10."
      },
      {
        "type": "text",
        "text": "Phương án khác: 11, 10 đếm thiếu bước; 20 là nhân."
      }
    ]
  },
  {
    "id": 137,
    "chapterId": 4,
    "title": "Recursive definition",
    "prompt": "A recursive definition of x(n) = 7·5^n, n ≥ 1:",
    "options": [
      "x(1) = 35, x(n) = 5x(n−1)",
      "x(1) = 7, x(n) = 5x(n−1)",
      "x(1) = 35, x(n) = 7x(n−1)",
      "x(1) = 5, x(n) = 7x(n−1)"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "x1=35, công bội 5."
      },
      {
        "type": "text",
        "text": "Phương án khác: B có x1 sai; C, D sai công bội."
      }
    ]
  },
  {
    "id": 138,
    "chapterId": 4,
    "title": "Recursive factorial",
    "prompt": "A recursive definition of x(n) = n!:",
    "options": [
      "x(1) = 1, x(n) = x(n−1) + n",
      "x(1) = 1, x(n) = (n−1)x(n−1)",
      "x(1) = 0, x(n) = n·x(n−1)",
      "x(1) = 1, x(n) = n·x(n−1)"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "n! = n·(n−1)!."
      },
      {
        "type": "text",
        "text": "Phương án khác: A là tổng; B cho (n−1) sai hệ số; C cho toàn 0."
      }
    ]
  },
  {
    "id": 139,
    "chapterId": 4,
    "title": "Arithmetic sequence",
    "prompt": "A recursive definition of x(n) = 2n − 6:",
    "options": [
      "x(1) = −6, x(n) = x(n−1) + 2",
      "x(1) = −4, x(n) = x(n−1) + 2",
      "x(1) = −4, x(n) = 2x(n−1)",
      "x(1) = 2, x(n) = x(n−1) − 6"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "x1=−4, công sai 2."
      },
      {
        "type": "text",
        "text": "Phương án khác: A lấy x0 làm x1; C là cấp số nhân; D sai công thức."
      }
    ]
  },
  {
    "id": 140,
    "chapterId": 4,
    "title": "Fibonacci sequence",
    "prompt": "With F(0) = 0, F(1) = 1, F(7) equals:",
    "options": [
      "8",
      "21",
      "13",
      "11"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "0,1,1,2,3,5,8,13."
      },
      {
        "type": "text",
        "text": "Phương án khác: 8 là F6; 21 là F8; 11 không là số Fibonacci."
      }
    ]
  },
  {
    "id": 141,
    "chapterId": 4,
    "title": "Recursive set",
    "prompt": "3 ∈ S; if x, y ∈ S then x+y ∈ S. S is:",
    "options": [
      "positive multiples of 3",
      "powers of 3",
      "all integers ≥ 3",
      "odd multiples of 3"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "3, 6, 9, …"
      },
      {
        "type": "text",
        "text": "Phương án khác: B thiếu 6; C có 4 không thuộc S; D thiếu 6."
      }
    ]
  },
  {
    "id": 142,
    "chapterId": 4,
    "title": "Recursive set definition",
    "prompt": "Which defines the positive integers not divisible by 3?",
    "options": [
      "1 ∈ S; x+3 ∈ S",
      "2 ∈ S; x+3 ∈ S",
      "1, 2 ∈ S; x+3 ∈ S",
      "1, 2 ∈ S; x+y ∈ S"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Hai lớp dư 1 và 2."
      },
      {
        "type": "text",
        "text": "Phương án khác: A chỉ dư 1; B chỉ dư 2; D cho 1+2=3."
      }
    ]
  },
  {
    "id": 143,
    "chapterId": 4,
    "title": "Full binary tree",
    "prompt": "A full binary tree with 10 leaves has how many vertices?",
    "options": [
      "20",
      "19",
      "21",
      "11"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "n = 2l−1 = 19."
      },
      {
        "type": "text",
        "text": "Phương án khác: 20 = 2l; 21 = 2l+1; 11 = l+1."
      }
    ]
  },
  {
    "id": 144,
    "chapterId": 4,
    "title": "Tree height",
    "prompt": "Maximum number of vertices of a full binary tree of height 4:",
    "options": [
      "16",
      "15",
      "32",
      "31"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "2^5−1 = 31."
      },
      {
        "type": "text",
        "text": "Phương án khác: 16 là số lá; 15 ứng với cao 3; 32 thừa 1."
      }
    ]
  },
  {
    "id": 145,
    "chapterId": 4,
    "title": "Tree height recurrence",
    "prompt": "For a full binary tree T = T1·T2, the height h(T) is:",
    "options": [
      "1 + max(h(T1), h(T2))",
      "h(T1) + h(T2)",
      "max(h(T1), h(T2))",
      "1 + h(T1) + h(T2)"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Gốc mới thêm 1 mức trên cây con cao hơn."
      },
      {
        "type": "text",
        "text": "Phương án khác: B, D cộng hai chiều cao; C quên gốc mới."
      }
    ]
  },
  {
    "id": 146,
    "chapterId": 4,
    "title": "Leaf recurrence",
    "prompt": "For T = T1·T2, the number of leaves l(T) is:",
    "options": [
      "1 + l(T1) + l(T2)",
      "l(T1) + l(T2)",
      "max(l(T1), l(T2))",
      "2·l(T1)"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Lá của T là lá hai cây con."
      },
      {
        "type": "text",
        "text": "Phương án khác: A tính gốc là lá; C, D chỉ đúng trường hợp riêng hoặc sai."
      }
    ]
  },
  {
    "id": 147,
    "chapterId": 4,
    "title": "Recursive function",
    "prompt": "Given a(m,n) = m + n(n+1)/2, find a(2,3).",
    "options": [
      "5",
      "9",
      "8",
      "11"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "2+3·4/2 = 8."
      },
      {
        "type": "text",
        "text": "Phương án khác: 5 = m+n; 9 và 11 do tính sai n(n+1)/2 (đúng là 6)."
      }
    ]
  },
  {
    "id": 148,
    "chapterId": 4,
    "title": "Recursive multiplication",
    "prompt": "power(n) = power(n−1)·5, power(0) = 1. Multiplications used by power(6):",
    "options": [
      "6",
      "5",
      "7",
      "36"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Mỗi mức một phép nhân, 6 mức."
      },
      {
        "type": "text",
        "text": "Phương án khác: 5, 7 lệch một; 36 sai."
      }
    ]
  },
  {
    "id": 149,
    "chapterId": 4,
    "title": "Recursive GCD",
    "prompt": "A correct recursive gcd(a,b) is:",
    "options": [
      "if b = 0 then 0 else gcd(b, a mod b)",
      "if a = b then 1 else gcd(a−1, b)",
      "if b = 0 then a else gcd(a, a mod b)",
      "if b = 0 then a else gcd(b, a mod b)"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Thuật toán Euclid."
      },
      {
        "type": "text",
        "text": "Phương án khác: A trả về 0; B trả về 1 sai; C không giảm đúng tham số."
      }
    ]
  },
  {
    "id": 150,
    "chapterId": 4,
    "title": "Recursive Fibonacci",
    "prompt": "Additions used by the recursive Fib(5):",
    "options": [
      "4",
      "7",
      "5",
      "12"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "A(n)=A(n−1)+A(n−2)+1: 0,0,1,2,4,7."
      },
      {
        "type": "text",
        "text": "Phương án khác: 4 là Fib(4); 5 là giá trị F5; 12 là Fib(6)."
      }
    ]
  },
  {
    "id": 151,
    "chapterId": 4,
    "title": "Iterative Fibonacci",
    "prompt": "Additions used by the iterative Fib(n), n ≥ 1:",
    "options": [
      "n",
      "2n",
      "n−1",
      "2^n"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Vòng lặp chạy n−1 lần."
      },
      {
        "type": "text",
        "text": "Phương án khác: n, 2n đếm thừa; 2^n là kiểu đệ quy."
      }
    ]
  },
  {
    "id": 152,
    "chapterId": 4,
    "title": "Merge sort comparisons",
    "prompt": "Number of comparisons of merge sort on n elements:",
    "options": [
      "O(n log n)",
      "O(n)",
      "O(n^2)",
      "O(log n)"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Định lý trên slide."
      },
      {
        "type": "text",
        "text": "Phương án khác: O(n), O(log n) quá nhỏ; O(n^2) không sát."
      }
    ]
  },
  {
    "id": 153,
    "chapterId": 7,
    "title": "Annual compounding recurrence",
    "prompt": "A customer deposits $10,000 in a bank account that earns 11% interest compounded once per year. There are no further deposits or withdrawals. Let P(n) be the balance, in dollars, after n years, so P(0) = 10,000. Which recurrence models the balance?",
    "options": [
      "P(n) = P(n−1) + 0.11",
      "P(n) = 1.11·P(n−1)",
      "P(n) = 0.11·P(n−1)",
      "P(n) = P(n−1) + 1100"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Mỗi năm, số dư mới bằng số dư năm trước cộng 11% tiền lãi. Vì vậy P(n)=P(n−1)+0.11P(n−1)=1.11P(n−1), với P(0)=10,000."
      },
      {
        "type": "text",
        "text": "Phương án khác: A, D cộng lượng cố định (lãi đơn); C mất tiền gốc."
      }
    ]
  },
  {
    "id": 154,
    "chapterId": 7,
    "title": "Compound balance after 30 years",
    "prompt": "A customer deposits $10,000 in a bank account earning 11% interest compounded once per year. No further deposits or withdrawals are made. Which expression gives the account balance after 30 years?",
    "options": [
      "P(30) = 10000·(1 + 30·0.11)",
      "P(30) = 10000·0.11^30",
      "P(30) = 10000·1.11^30",
      "P(30) = 10000·1.11·30"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Tiền được nhân với 1.11 mỗi năm, nên P(30)=10,000·1.11³⁰≈$228,922.97."
      },
      {
        "type": "text",
        "text": "Phương án khác: A là lãi đơn; B mất gốc; D nhân 30 thay vì lũy thừa."
      }
    ]
  },
  {
    "id": 155,
    "chapterId": 7,
    "title": "Rabbit recurrence",
    "prompt": "A newborn pair of rabbits (one male and one female) is released into a garden. Each pair takes one month to mature; starting in its second month, each mature pair produces one new pair every month. No rabbits die.\nLet f(n) be the total number of pairs after n months, with f(0)=f(1)=1. Which recurrence describes the rabbit population?",
    "options": [
      "f(n) = f(n−1) + f(n−2)",
      "f(n) = 2f(n−1)",
      "f(n) = f(n−1) + 2",
      "f(n) = 2f(n−2)"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Số cặp cũ cộng số cặp mới sinh từ các cặp đủ 2 tháng."
      },
      {
        "type": "text",
        "text": "Phương án khác: B coi mọi cặp đều sinh; C sinh cố định 2; D thiếu cặp tháng trước."
      }
    ]
  },
  {
    "id": 156,
    "chapterId": 7,
    "title": "Rabbit population",
    "prompt": "A newborn pair of rabbits (one male and one female) is released into a garden. Each pair takes one month to mature; starting in its second month, each mature pair produces one new pair every month. No rabbits die.\nInitially there is one pair, so f(0)=f(1)=1. According to this rule, how many pairs are in the garden after 12 months?",
    "options": [
      "233",
      "144",
      "89",
      "377"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Mỗi tháng, số đôi mới sinh bằng số đôi đã trưởng thành từ tháng trước; do đó f(n)=f(n−1)+f(n−2). Từ f(0)=1, f(1)=1, suy ra f(12)=233."
      },
      {
        "type": "text",
        "text": "Phương án khác: 144 là số đôi sau 11 tháng; 89 là số đôi sau 10 tháng; 377 là số đôi sau 13 tháng."
      }
    ]
  },
  {
    "id": 157,
    "chapterId": 7,
    "title": "Generalized rabbit recurrence",
    "prompt": "A newborn pair of rabbits (one male and one female) is released into a garden. Each pair takes one month to mature; starting in its second month, each mature pair produces k new pairs every month. No rabbits die. Let f(n) be the total number of pairs after n months, with f(0)=f(1)=1. Which recurrence describes the rabbit population?",
    "options": [
      "f(n) = f(n−1) + kf(n−2)",
      "f(n) = kf(n−1) + f(n−2)",
      "f(n) = f(n−1) + k",
      "f(n) = kf(n−2)"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "f(n−1) đếm các đôi đã có; các đôi đủ tuổi sinh sản là những đôi đã có ở tháng n−2, mỗi đôi sinh k đôi con. Vì vậy f(n)=f(n−1)+kf(n−2)."
      },
      {
        "type": "text",
        "text": "Phương án khác: B áp dụng k cho cả các đôi mới sinh tháng trước; C chỉ cộng k đôi mỗi tháng; D bỏ qua các đôi đã có."
      }
    ]
  },
  {
    "id": 158,
    "chapterId": 7,
    "title": "Tower of Hanoi",
    "prompt": "The Tower of Hanoi recurrence is:",
    "options": [
      "H(n) = H(n−1) + 1",
      "H(n) = 2H(n−1) + 1",
      "H(n) = 2H(n−1)",
      "H(n) = H(n−1) + H(n−2)"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Chuyển n−1 đĩa, chuyển đĩa lớn, chuyển lại n−1 đĩa."
      },
      {
        "type": "text",
        "text": "Phương án khác: A, C thiếu bước; D là Fibonacci."
      }
    ]
  },
  {
    "id": 159,
    "chapterId": 7,
    "title": "Tower of Hanoi",
    "prompt": "Minimum moves for 5 disks:",
    "options": [
      "31",
      "32",
      "25",
      "15"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "2^5−1."
      },
      {
        "type": "text",
        "text": "Phương án khác: 32 quên trừ 1; 25 là 5^2; 15 ứng với 4 đĩa."
      }
    ]
  },
  {
    "id": 160,
    "chapterId": 7,
    "title": "Tower of Hanoi",
    "prompt": "Minimum moves for 64 disks:",
    "options": [
      "2^64",
      "2^63 − 1",
      "2^64 − 1",
      "64^2"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "2^n−1."
      },
      {
        "type": "text",
        "text": "Phương án khác: 2^64 thừa 1; 2^63−1 ứng với 63 đĩa; 64^2 sai."
      }
    ]
  },
  {
    "id": 161,
    "chapterId": 7,
    "title": "Bit strings without 00",
    "prompt": "Bit strings of length n with no two consecutive 0s:",
    "options": [
      "a(n) = 2a(n−1)",
      "a(n) = a(n−1) + a(n−2), a(1) = 1, a(2) = 2",
      "a(n) = 2a(n−1) − 1",
      "a(n) = a(n−1) + a(n−2), a(1) = 2, a(2) = 3"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Xâu kết thúc bằng 1 (a(n−1)) hoặc bằng 10 (a(n−2))."
      },
      {
        "type": "text",
        "text": "Phương án khác: A, C không loại được 00 đúng cách; B sai điều kiện đầu vì a(1)=2, a(2)=3."
      }
    ]
  },
  {
    "id": 162,
    "chapterId": 7,
    "title": "Bit string count",
    "prompt": "How many binary strings of length 10 contain no two consecutive 0s?",
    "options": [
      "89",
      "144",
      "233",
      "512"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "2^10=1024 đếm mọi xâu 10 bit, kể cả xâu có hai số 0 liền nhau. Gọi a(n) là số xâu hợp lệ độ dài n. Xâu kết thúc bằng 1 có a(n−1) cách; xâu kết thúc bằng 10 có a(n−2) cách. Vì vậy a(n)=a(n−1)+a(n−2), với a(1)=2 và a(2)=3."
      },
      {
        "type": "text",
        "text": "Do đó a(10)=a(9)+a(8)=89+55=144. 89 là số xâu hợp lệ dài 9; 233 là số xâu hợp lệ dài 11; 512=2^9 đếm mọi xâu dài 9."
      }
    ]
  },
  {
    "id": 163,
    "chapterId": 7,
    "title": "Bit strings containing 00",
    "prompt": "How many bit strings of length 5 contain two consecutive 0s?",
    "options": [
      "19",
      "13",
      "16",
      "24"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Gọi a(n) là số xâu độ dài n không có hai số 0 liền nhau. Theo công thức tổng quát a(n)=a(n−1)+a(n−2), với a(1)=2 và a(2)=3, ta có a(5)=13."
      },
      {
        "type": "text",
        "text": "Tổng số xâu bit độ dài 5 là 2^5=32. Vậy số xâu có chứa 00 là 32−13=19. Phương án 13 đếm xâu không có 00; 16 và 24 không khớp với phép đếm này."
      }
    ]
  },
  {
    "id": 164,
    "chapterId": 7,
    "title": "Linear recurrence",
    "prompt": "Solve a(n) = 3a(n−1), a(0) = 2.",
    "options": [
      "3·2^n",
      "6^n",
      "2·3^n",
      "3^n + 1"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Cấp số nhân đầu 2, bội 3."
      },
      {
        "type": "text",
        "text": "Phương án khác: A đảo cơ số; B cho a(0)=1; D sai công thức truy hồi."
      }
    ]
  },
  {
    "id": 165,
    "chapterId": 7,
    "title": "Linear recurrence",
    "prompt": "Solve a(n) = a(n−1) + 4, a(0) = 1.",
    "options": [
      "n + 4",
      "4n + 1",
      "4^n",
      "4n − 1"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Cấp số cộng 1+4n."
      },
      {
        "type": "text",
        "text": "Phương án khác: A đảo công sai; C là cấp số nhân; D cho a(0)=−1."
      }
    ]
  },
  {
    "id": 166,
    "chapterId": 7,
    "title": "Recurrence relation",
    "prompt": "Which satisfies a(n) = 2a(n−1) − a(n−2)?",
    "options": [
      "2^n",
      "n^2",
      "3^n",
      "3n"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "2·3(n−1) − 3(n−2) = 3n."
      },
      {
        "type": "text",
        "text": "Phương án khác: 2^n, 3^n, n^2 thử n=2 đều không thỏa."
      }
    ]
  },
  {
    "id": 167,
    "chapterId": 7,
    "title": "Second-order recurrence",
    "prompt": "a(n) = a(n−1) + 2a(n−2), a(0) = 2, a(1) = 1. Find a(4).",
    "options": [
      "17",
      "7",
      "19",
      "31"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "a2=5, a3=7, a4=17."
      },
      {
        "type": "text",
        "text": "Phương án khác: 7 là a3; 19, 31 tính sai."
      }
    ]
  },
  {
    "id": 168,
    "chapterId": 7,
    "title": "Climbing stairs",
    "prompt": "Ways to climb 8 stairs taking 1 or 2 steps at a time:",
    "options": [
      "21",
      "55",
      "34",
      "16"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "1,2,3,5,8,13,21,34."
      },
      {
        "type": "text",
        "text": "Phương án khác: 21 ứng với 7 bậc; 55 ứng với 9; 16 sai."
      }
    ]
  },
  {
    "id": 169,
    "chapterId": 7,
    "title": "Divide and conquer",
    "prompt": "A divide-and-conquer recurrence has the form:",
    "options": [
      "f(n) = a·f(n−b) + g(n)",
      "f(n) = a·f(n/b) + g(n)",
      "f(n) = f(n−1) + f(n−2)",
      "f(n) = n·f(n−1)"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Bài toán con có kích thước n/b."
      },
      {
        "type": "text",
        "text": "Phương án khác: A, D giảm theo hiệu hoặc từng bước; C là Fibonacci."
      }
    ]
  },
  {
    "id": 170,
    "chapterId": 7,
    "title": "Divide-and-conquer recurrence",
    "prompt": "f(1) = 2, f(n) = f(n/3) + 1. Find f(81).",
    "options": [
      "5",
      "4",
      "27",
      "6"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "f(1)=2, cộng 4 lần được 6."
      },
      {
        "type": "text",
        "text": "Phương án khác: 5, 4 quên giá trị đầu; 27 = 81/3."
      }
    ]
  },
  {
    "id": 171,
    "chapterId": 7,
    "title": "Divide-and-conquer recurrence",
    "prompt": "If f(1)=2 and f(n)=f(n/3)+1, what is f(3^k)?",
    "options": [
      "k + 2",
      "k + 1",
      "3k",
      "2k"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "k lần cộng 1 vào 2."
      },
      {
        "type": "text",
        "text": "Phương án khác: k+1 coi f(1)=1; 3k, 2k sai dạng."
      }
    ]
  },
  {
    "id": 172,
    "chapterId": 7,
    "title": "Merge sort recurrence",
    "prompt": "The slide’s merge sort recurrence is:",
    "options": [
      "f(n) = f(n/2) + 2",
      "f(n) = 2f(n−1) + n",
      "f(n) = 2f(n/2) + n",
      "f(n) = 3f(n/2) + n"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Hai nửa cộng n phép trộn."
      },
      {
        "type": "text",
        "text": "Phương án khác: A là tìm kiếm nhị phân; B giảm n−1; D có ba bài toán con."
      }
    ]
  },
  {
    "id": 173,
    "chapterId": 7,
    "title": "Merge sort recurrence",
    "prompt": "f(1) = 1, f(n) = 2f(n/2) + n. Find f(8).",
    "options": [
      "24",
      "32",
      "20",
      "36"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "f2=4, f4=12, f8=32."
      },
      {
        "type": "text",
        "text": "Phương án khác: 24, 20, 36 do tính sai một bước."
      }
    ]
  },
  {
    "id": 174,
    "chapterId": 7,
    "title": "Divide-and-conquer recurrence",
    "prompt": "f(1) = 1, f(n) = 3f(n/2) + 4. Find f(4).",
    "options": [
      "25",
      "21",
      "29",
      "13"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "f2=7, f4=25."
      },
      {
        "type": "text",
        "text": "Phương án khác: 21 quên cộng 4 ở bước cuối; 29, 13 sai."
      }
    ]
  },
  {
    "id": 175,
    "chapterId": 7,
    "title": "Binary search recurrence",
    "prompt": "A recurrence for the comparisons of binary search:",
    "options": [
      "f(n) = 2f(n/2) + 2",
      "f(n) = f(n−1) + 2",
      "f(n) = 2f(n/2) + n",
      "f(n) = f(n/2) + 2"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Chỉ tiếp tục một nửa, tốn 2 phép."
      },
      {
        "type": "text",
        "text": "Phương án khác: A xét cả hai nửa; B là tuyến tính; C là merge sort."
      }
    ]
  },
  {
    "id": 176,
    "chapterId": 7,
    "title": "Master theorem",
    "prompt": "f(n) = 8f(n/2) + n^2 is:",
    "options": [
      "O(n^2)",
      "O(n^2 log n)",
      "O(n^3)",
      "O(n^8)"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "a=8 > 2^2 nên n^(log₂ 8)=n^3."
      },
      {
        "type": "text",
        "text": "Phương án khác: A, B là trường hợp a≤4; D lấy a làm mũ."
      }
    ]
  },
  {
    "id": 177,
    "chapterId": 7,
    "title": "Master theorem",
    "prompt": "f(n) = 2f(n/2) + 5n is:",
    "options": [
      "O(n log n)",
      "O(n)",
      "O(n^2)",
      "O(log n)"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "a=2=2^1."
      },
      {
        "type": "text",
        "text": "Phương án khác: O(n) cần a<2; O(n^2) không sát; O(log n) quá nhỏ."
      }
    ]
  },
  {
    "id": 178,
    "chapterId": 7,
    "title": "Master theorem",
    "prompt": "f(n) = f(n/2) + 2 is:",
    "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n log n)"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "a=1=2^0."
      },
      {
        "type": "text",
        "text": "Phương án khác: O(1) bỏ số mức đệ quy; O(n), O(n log n) không sát."
      }
    ]
  },
  {
    "id": 179,
    "chapterId": 7,
    "title": "Master theorem",
    "prompt": "f(n) = 4f(n/2) + n^2 is:",
    "options": [
      "O(n^2)",
      "O(n^4)",
      "O(n log n)",
      "O(n^2 log n)"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "a=4=2^2."
      },
      {
        "type": "text",
        "text": "Phương án khác: A thiếu log; B lấy a làm mũ; C sai bậc."
      }
    ]
  },
  {
    "id": 180,
    "chapterId": 7,
    "title": "Master theorem",
    "prompt": "f(n) = 2f(n/4) + n is:",
    "options": [
      "O(n^0.5)",
      "O(n log n)",
      "O(n)",
      "O(n^2)"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "a=2 < 4^1 nên O(n)."
      },
      {
        "type": "text",
        "text": "Phương án khác: n^0.5 bỏ phần n; n log n cần a=4; n^2 không sát."
      }
    ]
  },
  {
    "id": 181,
    "chapterId": 7,
    "title": "Master theorem",
    "prompt": "f(n) = 7f(n/2) + n^2 is:",
    "options": [
      "O(n^2)",
      "O(n^(log₂ 7))",
      "O(n^7)",
      "O(n^2 log n)"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "a=7 > 4."
      },
      {
        "type": "text",
        "text": "Phương án khác: A, D cần a≤4; C lấy a làm mũ."
      }
    ]
  },
  {
    "id": 182,
    "chapterId": 7,
    "title": "Karatsuba multiplication",
    "prompt": "The fast multiplication algorithm, f(2n) = 3f(n) + Cn, has complexity about:",
    "options": [
      "O(n^1.6)",
      "O(n^2)",
      "O(n log n)",
      "O(n^3)"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "log₂ 3 ≈ 1.585."
      },
      {
        "type": "text",
        "text": "Phương án khác: n^2 là thuật toán thường; n log n quá nhỏ; n^3 quá lớn."
      }
    ]
  },
  {
    "id": 183,
    "chapterId": 7,
    "title": "Master theorem",
    "prompt": "In the Master Theorem, f(n) = O(n^d) when:",
    "options": [
      "a = b^d",
      "a > b^d",
      "a < b^d",
      "a = b"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Phần ghép chiếm ưu thế."
      },
      {
        "type": "text",
        "text": "Phương án khác: A thêm log; B cho n^(logᵦ a); D không phải điều kiện của định lý."
      }
    ]
  },
  {
    "id": 184,
    "chapterId": 9,
    "title": "Pseudograph",
    "prompt": "A graph that may have both multiple edges and loops is a:",
    "options": [
      "simple graph",
      "multigraph",
      "pseudograph",
      "complete graph"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Giả đồ thị cho cả cạnh bội và khuyên."
      },
      {
        "type": "text",
        "text": "Phương án khác: A cấm cả hai; B cấm khuyên; D là đơn đồ thị đầy đủ."
      }
    ]
  },
  {
    "id": 185,
    "chapterId": 9,
    "title": "Multigraph",
    "prompt": "A multigraph has:",
    "options": [
      "multiple edges but no loops",
      "loops but no multiple edges",
      "neither",
      "only directed edges"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Đúng định nghĩa."
      },
      {
        "type": "text",
        "text": "Phương án khác: B ngược; C là đơn đồ thị; D: đa đồ thị ở đây vô hướng."
      }
    ]
  },
  {
    "id": 186,
    "chapterId": 9,
    "title": "Handshaking lemma",
    "prompt": "An undirected graph has 15 edges. The sum of all degrees is:",
    "options": [
      "15",
      "30",
      "7.5",
      "225"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Tổng bậc = 2e = 30."
      },
      {
        "type": "text",
        "text": "Phương án khác: 15 quên nhân 2; 7.5 chia 2; 225 bình phương."
      }
    ]
  },
  {
    "id": 187,
    "chapterId": 9,
    "title": "Degree sum",
    "prompt": "A graph has 6 vertices, each of degree 4. Number of edges:",
    "options": [
      "24",
      "10",
      "15",
      "12"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "6·4/2 = 12."
      },
      {
        "type": "text",
        "text": "Phương án khác: 24 quên chia 2; 10, 15 sai."
      }
    ]
  },
  {
    "id": 188,
    "chapterId": 9,
    "title": "Graphical degree sequence",
    "prompt": "Which degree sequence belongs to a simple graph?",
    "options": [
      "1,2,3,3,4",
      "1,1,1,1,1",
      "1,2,3,4,4",
      "1,2,3,3,3"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Tổng 12 chẵn và dựng được đồ thị."
      },
      {
        "type": "text",
        "text": "Phương án khác: A, B có tổng lẻ; C: hai đỉnh bậc 4 nối mọi đỉnh nên không thể có đỉnh bậc 1."
      }
    ]
  },
  {
    "id": 189,
    "chapterId": 9,
    "title": "In-degree sum",
    "prompt": "A directed graph has 9 edges. The sum of all in-degrees is:",
    "options": [
      "9",
      "18",
      "4",
      "81"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Mỗi cạnh góp 1 bậc vào."
      },
      {
        "type": "text",
        "text": "Phương án khác: 18 là tổng cả vào lẫn ra; 4, 81 sai."
      }
    ]
  },
  {
    "id": 190,
    "chapterId": 9,
    "title": "Complete graph",
    "prompt": "Number of edges of K7:",
    "options": [
      "14",
      "42",
      "21",
      "49"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "7·6/2 = 21."
      },
      {
        "type": "text",
        "text": "Phương án khác: 42 quên chia 2; 14, 49 sai."
      }
    ]
  },
  {
    "id": 191,
    "chapterId": 9,
    "title": "Wheel graph",
    "prompt": "Number of edges of the wheel W6:",
    "options": [
      "6",
      "12",
      "7",
      "15"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Wₙ có 2n cạnh."
      },
      {
        "type": "text",
        "text": "Phương án khác: 6 chỉ tính vành; 7 là số đỉnh; 15 là số cạnh K6."
      }
    ]
  },
  {
    "id": 192,
    "chapterId": 9,
    "title": "Hypercube",
    "prompt": "Number of edges of the cube Q4:",
    "options": [
      "16",
      "64",
      "24",
      "32"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "n·2^(n−1) = 32."
      },
      {
        "type": "text",
        "text": "Phương án khác: 16 là số đỉnh; 64 quên chia 2; 24 sai."
      }
    ]
  },
  {
    "id": 193,
    "chapterId": 9,
    "title": "Complete bipartite graph",
    "prompt": "Number of edges of K3,5:",
    "options": [
      "15",
      "8",
      "28",
      "30"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "m·n = 15."
      },
      {
        "type": "text",
        "text": "Phương án khác: 8 là số đỉnh; 28 là K8; 30 nhân đôi."
      }
    ]
  },
  {
    "id": 194,
    "chapterId": 9,
    "title": "Bipartite graph",
    "prompt": "Which graph is bipartite?",
    "options": [
      "K3",
      "C5",
      "W4",
      "C6"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Chu trình độ dài chẵn."
      },
      {
        "type": "text",
        "text": "Phương án khác: K3, C5 là chu trình lẻ; W4 chứa tam giác."
      }
    ]
  },
  {
    "id": 195,
    "chapterId": 9,
    "title": "Hypercube bipartition",
    "prompt": "The cube Qₙ is bipartite:",
    "options": [
      "only for n = 1",
      "for all n ≥ 1",
      "only for even n",
      "never"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Chia theo số bit 1 chẵn hay lẻ."
      },
      {
        "type": "text",
        "text": "Phương án khác: A, C, D trái với cách chia này."
      }
    ]
  },
  {
    "id": 196,
    "chapterId": 9,
    "title": "Adjacency matrix",
    "prompt": "The adjacency matrix of a simple undirected graph is always:",
    "options": [
      "diagonal",
      "triangular",
      "symmetric with zero diagonal",
      "invertible"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Vô hướng nên đối xứng, không khuyên nên đường chéo 0."
      },
      {
        "type": "text",
        "text": "Phương án khác: A, B sai dạng; D không chắc khả nghịch."
      }
    ]
  },
  {
    "id": 197,
    "chapterId": 9,
    "title": "Incidence matrix",
    "prompt": "The incidence matrix of a graph with 5 vertices and 8 edges has size:",
    "options": [
      "5×8",
      "8×8",
      "5×5",
      "13×13"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Đỉnh × cạnh."
      },
      {
        "type": "text",
        "text": "Phương án khác: B, C là ma trận vuông sai cỡ; D cộng hai số."
      }
    ]
  },
  {
    "id": 198,
    "chapterId": 9,
    "title": "Adjacency matrix",
    "prompt": "A simple graph has 10 edges. The sum of all entries of its adjacency matrix is:",
    "options": [
      "10",
      "5",
      "100",
      "20"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Mỗi cạnh xuất hiện 2 lần."
      },
      {
        "type": "text",
        "text": "Phương án khác: 10 đếm một lần; 5, 100 sai."
      }
    ]
  },
  {
    "id": 199,
    "chapterId": 9,
    "title": "Graph isomorphism",
    "prompt": "Two graphs with the same numbers of vertices and edges and the same degrees:",
    "options": [
      "are always isomorphic",
      "may or may not be isomorphic",
      "are never isomorphic",
      "are equal"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Bất biến chỉ là điều kiện cần."
      },
      {
        "type": "text",
        "text": "Phương án khác: A, C khẳng định quá mức; D: chưa chắc bằng nhau."
      }
    ]
  },
  {
    "id": 200,
    "chapterId": 9,
    "title": "Graph connectivity",
    "prompt": "C6 and the union of two disjoint copies of C3 are not isomorphic because:",
    "options": [
      "vertex numbers differ",
      "edge numbers differ",
      "only one is connected",
      "degrees differ"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "C6 liên thông, 2C3 thì không."
      },
      {
        "type": "text",
        "text": "Phương án khác: Cả hai đều có 6 đỉnh, 6 cạnh, bậc 2."
      }
    ]
  },
  {
    "id": 201,
    "chapterId": 9,
    "title": "Cut vertices",
    "prompt": "The cut vertices of the path a–b–c–d are:",
    "options": [
      "b and c",
      "a and d",
      "all four",
      "none"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Xóa b hoặc c làm đồ thị rời."
      },
      {
        "type": "text",
        "text": "Phương án khác: a, d là đầu mút; vì vậy C, D sai."
      }
    ]
  },
  {
    "id": 202,
    "chapterId": 9,
    "title": "Cut edges",
    "prompt": "Number of cut edges in the cycle Cₙ:",
    "options": [
      "n",
      "n − 1",
      "1",
      "0"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Xóa một cạnh của chu trình vẫn liên thông."
      },
      {
        "type": "text",
        "text": "Phương án khác: n, n−1, 1 đều coi có cạnh cầu."
      }
    ]
  },
  {
    "id": 203,
    "chapterId": 9,
    "title": "Strongly connected components",
    "prompt": "Edges a→b, b→c, c→a, c→d. Number of strongly connected components:",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Hai thành phần {a,b,c} và {d}."
      },
      {
        "type": "text",
        "text": "Phương án khác: 1 sai vì từ d không đi ra; 3, 4 tách chu trình."
      }
    ]
  },
  {
    "id": 204,
    "chapterId": 9,
    "title": "Adjacency matrix walks",
    "prompt": "The number of paths of length r from vᵢ to vⱼ is:",
    "options": [
      "the (i,j) entry of A^r",
      "the (i,j) entry of rA",
      "det(A^r)",
      "the trace of A"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Định lý trên slide."
      },
      {
        "type": "text",
        "text": "Phương án khác: rA chỉ nhân hằng số; định thức và vết không cho số đường đi giữa hai đỉnh."
      }
    ]
  },
  {
    "id": 205,
    "chapterId": 9,
    "title": "Walks in K3",
    "prompt": "In K3, the number of paths of length 3 from a vertex to itself:",
    "options": [
      "1",
      "3",
      "2",
      "6"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Đi vòng tam giác theo 2 chiều."
      },
      {
        "type": "text",
        "text": "Phương án khác: 1 thiếu một chiều; 3, 6 đếm thừa."
      }
    ]
  },
  {
    "id": 206,
    "chapterId": 9,
    "title": "Walks in a cycle",
    "prompt": "In the cycle a–b–c–d–a, the number of paths of length 2 from a to c:",
    "options": [
      "1",
      "2",
      "4",
      "0"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "a-b-c và a-d-c."
      },
      {
        "type": "text",
        "text": "Phương án khác: 1 thiếu; 4 thừa; 0 sai."
      }
    ]
  },
  {
    "id": 207,
    "chapterId": 9,
    "title": "Euler circuit",
    "prompt": "A connected multigraph has an Euler circuit iff:",
    "options": [
      "exactly two vertices have odd degree",
      "it has a Hamilton circuit",
      "it is complete",
      "every vertex has even degree"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Điều kiện Euler."
      },
      {
        "type": "text",
        "text": "Phương án khác: A là đường đi Euler; B, C không liên quan."
      }
    ]
  },
  {
    "id": 208,
    "chapterId": 9,
    "title": "Euler circuit in Kn",
    "prompt": "For n ≥ 3, Kₙ has an Euler circuit iff:",
    "options": [
      "n is even",
      "n is odd",
      "n = 3 only",
      "always"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Bậc n−1 chẵn khi n lẻ."
      },
      {
        "type": "text",
        "text": "Phương án khác: n chẵn cho bậc lẻ; C quá hẹp; D sai với K4."
      }
    ]
  },
  {
    "id": 209,
    "chapterId": 9,
    "title": "Euler path",
    "prompt": "K2,3 has:",
    "options": [
      "an Euler path but no Euler circuit",
      "an Euler circuit",
      "neither",
      "a Hamilton circuit"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Đúng hai đỉnh bậc lẻ (bậc 3)."
      },
      {
        "type": "text",
        "text": "Phương án khác: B cần toàn bậc chẵn; C sai; D cần m=n."
      }
    ]
  },
  {
    "id": 210,
    "chapterId": 9,
    "title": "Hamilton circuit",
    "prompt": "K₍ₘ,ₙ₎ has a Hamilton circuit iff:",
    "options": [
      "m or n is even",
      "m + n is even",
      "m = n ≥ 2",
      "m, n ≥ 1"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Chu trình luân phiên hai phía nên cần bằng nhau."
      },
      {
        "type": "text",
        "text": "Phương án khác: A, B, D cho phép hai phía lệch."
      }
    ]
  },
  {
    "id": 211,
    "chapterId": 9,
    "title": "Hamilton circuit",
    "prompt": "Which graph has a Hamilton circuit but no Euler path?",
    "options": [
      "C5",
      "K5",
      "K2,3",
      "K4"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "K4 có 4 đỉnh bậc 3."
      },
      {
        "type": "text",
        "text": "Phương án khác: C5, K5 có chu trình Euler; K2,3 không có chu trình Hamilton."
      }
    ]
  },
  {
    "id": 212,
    "chapterId": 9,
    "title": "Shortest path",
    "prompt": "Use the weighted graph below. What is the length of the shortest path from A to Z?",
    "diagram": "weighted-graph",
    "options": [
      "13",
      "14",
      "15",
      "16"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "A-C-B-D-E-Z = 2+1+5+2+3 = 13."
      },
      {
        "type": "text",
        "text": "Phương án khác: 14 là đi D thẳng Z; 15, 16 là đường dài hơn."
      }
    ]
  },
  {
    "id": 213,
    "chapterId": 9,
    "title": "Dijkstra algorithm",
    "prompt": "Using the weighted graph below, starting at A, in what order does Dijkstra’s algorithm add vertices to S?",
    "diagram": "weighted-graph",
    "options": [
      "A,B,C,D,E,Z",
      "A,C,B,D,E,Z",
      "A,C,B,E,D,Z",
      "A,B,D,Z"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Theo nhãn C=2, B=3, D=8, E=10, Z=13."
      },
      {
        "type": "text",
        "text": "Phương án khác: A lấy B trước C; C lấy E trước D; D bỏ C."
      }
    ]
  },
  {
    "id": 214,
    "chapterId": 10,
    "title": "Tree definition",
    "prompt": "A tree is:",
    "options": [
      "any graph with n − 1 edges",
      "a connected graph with loops",
      "a connected undirected graph with no simple circuits",
      "a graph with no vertex of degree 1"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Định nghĩa."
      },
      {
        "type": "text",
        "text": "Phương án khác: A thiếu liên thông; B cây không có khuyên; D: cây có lá bậc 1."
      }
    ]
  },
  {
    "id": 215,
    "chapterId": 10,
    "title": "Tree edges",
    "prompt": "A tree with 50 vertices has how many edges?",
    "options": [
      "50",
      "49",
      "51",
      "25"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "n−1 = 49."
      },
      {
        "type": "text",
        "text": "Phương án khác: 50, 51, 25 trái định lý."
      }
    ]
  },
  {
    "id": 216,
    "chapterId": 10,
    "title": "Forest edges",
    "prompt": "A forest has 20 vertices and 3 connected components. Number of edges:",
    "options": [
      "19",
      "23",
      "16",
      "17"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Rừng có n−k = 17 cạnh."
      },
      {
        "type": "text",
        "text": "Phương án khác: 19 là một cây; 23 cộng; 16 sai."
      }
    ]
  },
  {
    "id": 217,
    "chapterId": 10,
    "title": "Full m-ary tree",
    "prompt": "A full 3-ary tree with 10 internal vertices has how many vertices?",
    "options": [
      "31",
      "30",
      "29",
      "21"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "n = 3·10+1."
      },
      {
        "type": "text",
        "text": "Phương án khác: 30 quên gốc; 29, 21 sai công thức."
      }
    ]
  },
  {
    "id": 218,
    "chapterId": 10,
    "title": "Tree leaves",
    "prompt": "A full 3-ary tree has 10 internal vertices. How many leaves does it have?",
    "options": [
      "20",
      "10",
      "21",
      "30"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "31−10 = 21."
      },
      {
        "type": "text",
        "text": "Phương án khác: 20 = 2i; 10 là đỉnh trong; 30 là số cạnh."
      }
    ]
  },
  {
    "id": 219,
    "chapterId": 10,
    "title": "Full m-ary tree",
    "prompt": "A full 4-ary tree with 80 leaves:",
    "options": [
      "has 27 internal vertices",
      "does not exist",
      "has 106 vertices",
      "has height 3"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "l = 3i+1 = 80 cho i không nguyên."
      },
      {
        "type": "text",
        "text": "Phương án khác: A, C, D đều giả sử cây tồn tại."
      }
    ]
  },
  {
    "id": 220,
    "chapterId": 10,
    "title": "Letter tree",
    "prompt": "Chain letter: each person sends to 4 others or to no one; 100 people do not send. How many people are in the game?",
    "options": [
      "400",
      "401",
      "125",
      "133"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "100 = 3i+1 nên i=33, n=133."
      },
      {
        "type": "text",
        "text": "Phương án khác: 400, 401 nhân 4 số lá; 125 sai."
      }
    ]
  },
  {
    "id": 221,
    "chapterId": 10,
    "title": "Internal vertices",
    "prompt": "In a chain-letter game, each sender sends the letter to 4 other people or to no one. If 100 people do not send the letter, how many people sent it?",
    "options": [
      "33",
      "25",
      "100",
      "32"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Số đỉnh trong 33."
      },
      {
        "type": "text",
        "text": "Phương án khác: 100 là người không gửi; 25, 32 sai."
      }
    ]
  },
  {
    "id": 222,
    "chapterId": 10,
    "title": "Balanced binary tree",
    "prompt": "The height of a balanced binary tree with 100 leaves is:",
    "options": [
      "6",
      "50",
      "7",
      "99"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "⌈log₂ 100⌉ = 7."
      },
      {
        "type": "text",
        "text": "Phương án khác: 6 chỉ chứa 64 lá; 50, 99 không cân bằng."
      }
    ]
  },
  {
    "id": 223,
    "chapterId": 10,
    "title": "Maximum leaves",
    "prompt": "Maximum number of leaves of a 3-ary tree of height 4:",
    "options": [
      "12",
      "81",
      "64",
      "27"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "3^4 = 81."
      },
      {
        "type": "text",
        "text": "Phương án khác: 12 = 3·4; 64 = 4^3; 27 ứng với cao 3."
      }
    ]
  },
  {
    "id": 224,
    "chapterId": 10,
    "title": "Binary search tree",
    "prompt": "Insert these words into a binary search tree in the given order: mathematics, physics, geography, zoology, meteorology, geology, psychology, chemistry. How many comparisons are needed to find “meteorology”?",
    "options": [
      "2",
      "4",
      "5",
      "3"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "mathematics, physics, meteorology."
      },
      {
        "type": "text",
        "text": "Phương án khác: 2 thiếu; 4, 5 đi quá."
      }
    ]
  },
  {
    "id": 225,
    "chapterId": 10,
    "title": "BST insertion",
    "prompt": "Insert these words into a binary search tree in the given order: mathematics, physics, geography, zoology, meteorology, geology, psychology, chemistry. Where would “oceanography” be inserted?",
    "options": [
      "the right child of meteorology",
      "the left child of physics",
      "the left child of psychology",
      "the right child of geology"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Lớn hơn mathematics, nhỏ hơn physics, lớn hơn meteorology."
      },
      {
        "type": "text",
        "text": "Phương án khác: B đã là meteorology; C, D sai nhánh."
      }
    ]
  },
  {
    "id": 226,
    "chapterId": 10,
    "title": "BST height",
    "prompt": "Insert these words into a binary search tree in the given order: mathematics, physics, geography, zoology, meteorology, geology, psychology, chemistry. What is the height of the resulting tree?",
    "options": [
      "2",
      "4",
      "3",
      "7"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "psychology ở mức 3."
      },
      {
        "type": "text",
        "text": "Phương án khác: 2 thiếu một mức; 4 thừa; 7 là số cạnh."
      }
    ]
  },
  {
    "id": 227,
    "chapterId": 10,
    "title": "Binary search comparisons",
    "prompt": "The least number of comparisons to locate an element in a list of 31 elements:",
    "options": [
      "5",
      "4",
      "6",
      "31"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "⌈log 32⌉ = 5."
      },
      {
        "type": "text",
        "text": "Phương án khác: 4, 6 lệch một; 31 là tuyến tính."
      }
    ]
  },
  {
    "id": 228,
    "chapterId": 10,
    "title": "Balance scale",
    "prompt": "Weighings needed to find one lighter coin among 8 coins:",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Mỗi lần cân có 3 kết quả, ⌈log₃ 8⌉=2."
      },
      {
        "type": "text",
        "text": "Phương án khác: 1 không đủ; 3, 4 không tối thiểu."
      }
    ]
  },
  {
    "id": 229,
    "chapterId": 10,
    "title": "Sorting comparisons",
    "prompt": "Minimum binary comparisons to sort 4 elements:",
    "options": [
      "4",
      "6",
      "8",
      "5"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "⌈log 24⌉ = 5."
      },
      {
        "type": "text",
        "text": "Phương án khác: 4 không đủ phân biệt 24 thứ tự; 6, 8 không tối thiểu."
      }
    ]
  },
  {
    "id": 230,
    "chapterId": 10,
    "title": "Prefix code",
    "prompt": "Which set is a prefix code?",
    "options": [
      "{0, 01, 11}",
      "{1, 10, 00}",
      "{0, 10, 110, 111}",
      "{00, 0, 1}"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Không mã nào là đầu của mã khác."
      },
      {
        "type": "text",
        "text": "Phương án khác: 0 đầu 01; 1 đầu 10; 0 đầu 00."
      }
    ]
  },
  {
    "id": 231,
    "chapterId": 10,
    "title": "Huffman decoding",
    "prompt": "With e = 0, a = 10, t = 11, the string 11010 decodes to:",
    "options": [
      "ate",
      "tea",
      "eat",
      "tae"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "11|0|10 = tea."
      },
      {
        "type": "text",
        "text": "Phương án khác: ate, eat, tae mã hóa ra chuỗi khác."
      }
    ]
  },
  {
    "id": 232,
    "chapterId": 10,
    "title": "Huffman code length",
    "prompt": "Huffman code for A:0.08, B:0.1, C:0.12, D:0.15, E:0.2, F:0.35. Average bits per letter:",
    "options": [
      "2.45",
      "3.00",
      "2.15",
      "2.65"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Độ dài mã: A, B, C, D là 3; E, F là 2."
      },
      {
        "type": "text",
        "text": "Phương án khác: 3.00 là mã cố định; 2.15, 2.65 sai."
      }
    ]
  },
  {
    "id": 233,
    "chapterId": 10,
    "title": "Huffman encoding cost",
    "prompt": "Total bits of a Huffman code for “goodmorning” (space ignored):",
    "options": [
      "33",
      "28",
      "30",
      "32"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Tổng trọng số các lần gộp: 2+2+4+4+7+11 = 30."
      },
      {
        "type": "text",
        "text": "Phương án khác: 33 là mã 3 bit; 28, 32 sai."
      }
    ]
  },
  {
    "id": 234,
    "chapterId": 10,
    "title": "Preorder traversal",
    "prompt": "A binary tree has root a, with left child b and right child c. Node b has children d and e; node c has children f and g. What is its preorder traversal?",
    "options": [
      "a,b,c,d,e,f,g",
      "d,b,e,a,f,c,g",
      "d,e,b,f,g,c,a",
      "a,b,d,e,c,f,g"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "Gốc, trái, phải."
      },
      {
        "type": "text",
        "text": "Phương án khác: A theo mức; B là inorder; C là postorder."
      }
    ]
  },
  {
    "id": 235,
    "chapterId": 10,
    "title": "Inorder traversal",
    "prompt": "A binary tree has root a, with left child b and right child c. Node b has children d and e; node c has children f and g. What is its inorder traversal?",
    "options": [
      "d,b,e,a,f,c,g",
      "a,b,d,e,c,f,g",
      "d,e,b,f,g,c,a",
      "d,b,a,e,f,c,g"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Trái, gốc, phải."
      },
      {
        "type": "text",
        "text": "Phương án khác: B là preorder; C là postorder; D đặt a, e sai chỗ."
      }
    ]
  },
  {
    "id": 236,
    "chapterId": 10,
    "title": "Postorder traversal",
    "prompt": "A binary tree has root a, with left child b and right child c. Node b has children d and e; node c has children f and g. What is its postorder traversal?",
    "options": [
      "a,c,g,f,b,e,d",
      "d,e,b,f,g,c,a",
      "d,b,e,f,c,g,a",
      "g,f,c,e,d,b,a"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Trái, phải, gốc."
      },
      {
        "type": "text",
        "text": "Phương án khác: A, D là thứ tự ngược; C sai vị trí."
      }
    ]
  },
  {
    "id": 237,
    "chapterId": 10,
    "title": "Prefix notation",
    "prompt": "Prefix notation of (x+y)^2 + (x−4)/3:",
    "options": [
      "xy+2↑x4−3/+",
      "+↑+xy2−/x43",
      "+↑+xy2/−x43",
      "↑++xy2/−x43"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "Toán tử đứng trước hai toán hạng."
      },
      {
        "type": "text",
        "text": "Phương án khác: A là postfix; B đặt / sau − sai; D sai gốc."
      }
    ]
  },
  {
    "id": 238,
    "chapterId": 10,
    "title": "Postfix evaluation",
    "prompt": "Value of the postfix expression 7 2 3 * − 4 ↑ 9 3 / + :",
    "options": [
      "4",
      "1",
      "3",
      "7"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "7−6=1, 1^4=1, 1+3=4."
      },
      {
        "type": "text",
        "text": "Phương án khác: 1 quên cộng; 3 chỉ là 9/3; 7 là số đầu."
      }
    ]
  },
  {
    "id": 239,
    "chapterId": 10,
    "title": "Prefix evaluation",
    "prompt": "Value of the prefix expression + − * 2 3 5 / ↑ 2 3 4 :",
    "options": [
      "1",
      "2",
      "5",
      "3"
    ],
    "answer": "D",
    "explanation": [
      {
        "type": "text",
        "text": "(6−5) + 8/4 = 3."
      },
      {
        "type": "text",
        "text": "Phương án khác: 1, 2 chỉ là một phần; 5 là toán hạng."
      }
    ]
  },
  {
    "id": 240,
    "chapterId": 10,
    "title": "Spanning tree",
    "prompt": "(10.4) A connected graph has 8 vertices and 15 edges. How many edges must be removed to get a spanning tree?",
    "options": [
      "7",
      "8",
      "9",
      "14"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "15−7 = 8."
      },
      {
        "type": "text",
        "text": "Phương án khác: 7 là số cạnh giữ lại; 9, 14 sai."
      }
    ]
  },
  {
    "id": 241,
    "chapterId": 10,
    "title": "Spanning trees of a cycle",
    "prompt": "(10.4) Number of spanning trees of the cycle C5:",
    "options": [
      "5",
      "1",
      "4",
      "10"
    ],
    "answer": "A",
    "explanation": [
      {
        "type": "text",
        "text": "Bỏ một trong 5 cạnh."
      },
      {
        "type": "text",
        "text": "Phương án khác: 1, 4, 10 sai số cách bỏ."
      }
    ]
  },
  {
    "id": 242,
    "chapterId": 10,
    "title": "Minimum spanning tree",
    "prompt": "(10.5) Weight of a minimum spanning tree of: AB=1, BC=2, AC=3, CD=4, BD=5:",
    "options": [
      "6",
      "10",
      "7",
      "8"
    ],
    "answer": "C",
    "explanation": [
      {
        "type": "text",
        "text": "AB+BC+CD = 1+2+4 = 7."
      },
      {
        "type": "text",
        "text": "Phương án khác: 6 không nối đủ 4 đỉnh; 8, 10 không nhỏ nhất."
      }
    ]
  },
  {
    "id": 243,
    "chapterId": 10,
    "title": "Kruskal algorithm",
    "prompt": "(10.5) Kruskal’s algorithm at each step adds:",
    "options": [
      "the lightest edge touching the current tree",
      "the lightest remaining edge that forms no circuit",
      "the heaviest edge in a circuit",
      "any edge from the root"
    ],
    "answer": "B",
    "explanation": [
      {
        "type": "text",
        "text": "Đúng Kruskal."
      },
      {
        "type": "text",
        "text": "Phương án khác: A là Prim; C, D không phải."
      }
    ]
  }
];
