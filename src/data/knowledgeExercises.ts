export interface KnowledgeExercise {
  id: number;
  chapterId: number;
  title: string;
  prompt: string;
  options: string[];
  answer: string;
  explanation: { type: string; text?: string; rows?: string[][] }[];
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
        "text": "Chọn một người từ một trong hai nhóm rời nhau thì dùng quy tắc cộng: 18 + 14 = 32. A là 18 · 14 (số cách chọn một cặp, dùng quy tắc nhân), C là hiệu 18 − 14."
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
  }
];
