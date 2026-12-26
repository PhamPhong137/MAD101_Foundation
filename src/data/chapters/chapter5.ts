import type { Chapter } from '../../types';

export const chapter5: Chapter = {
  id: 'chapter-5',
  number: 5,
  title: 'Counting',
  titleVi: 'Đếm',
  description: 'Nguyên lý đếm cơ bản, hoán vị, tổ hợp',
  icon: '🔢',
  color: 'from-yellow-500 to-orange-500',
  topics: [
    {
      id: 'basics-of-counting',
      title: "Các nguyên lý đếm cơ bản (Basics of Counting)",
      content: [
        {
          type: 'theorem',
          title: "Nguyên lý cộng (Sum Rule)",
          content: [
            "Với hai tập hữu hạn rời nhau A và B (A ∩ B = Ø): |A ∪ B| = |A| + |B|."
          ]
        },
        {
          type: 'theorem',
          title: "Nguyên lý bù trừ (Inclusion-Exclusion)",
          content: [
            "Với hai tập hữu hạn bất kỳ A và B: |A ∪ B| = |A| + |B| − |A ∩ B|. Phần giao đã được đếm hai lần nên phải trừ một lần."
          ]
        },
        {
          type: 'example',
          title: "Ví dụ 1: Chọn đại diện lớp",
          content: ["Lớp có 24 nam và 2 nữ. Chọn một sinh viên làm đại diện lớp: 24 + 2 = 26 cách. Hai nhóm rời nhau nên dùng nguyên lý cộng."]
        },
        {
          type: 'theorem',
          title: "Đếm số nguyên chia hết",
          content: "Với n là số nguyên không âm và k là số nguyên dương, có ⌊n/k⌋ số nguyên dương không vượt quá n chia hết cho k."
        },
        {
          type: 'example',
          title: "Ví dụ: Đếm số chia hết theo điều kiện",
          content: [
            "(a) Không vượt quá 1000, chia hết cho 12:\n⌊1000/12⌋ = 83 số.",
            "(b) Lớn hơn 100 và nhỏ hơn 1000, chia hết cho 12:\n⌊999/12⌋ − ⌊100/12⌋ = 83 − 8 = 75 số.",
            "(c) Không vượt quá 1000, chia hết cho 12 hoặc 8:\nBội chung của 12 và 8 là bội của lcm(12,8) = 24.\n⌊1000/12⌋ + ⌊1000/8⌋ − ⌊1000/24⌋ = 83 + 125 − 41 = 167 số.",
            "(d) Nhỏ hơn 1000, chia hết cho 12 nhưng không chia hết cho 8:\n⌊999/12⌋ − ⌊999/24⌋ = 83 − 41 = 42 số."
          ]
        },
        {
          type: 'theorem',
          title: "Nguyên lý nhân (Product Rule)",
          content: [
            "Với hai tập hữu hạn A, B: |A × B| = |A|·|B|.",
            "Tổng quát: nếu công đoạn i luôn có nᵢ lựa chọn cho mỗi cách hoàn thành các công đoạn trước, số cách hoàn thành toàn bộ là n₁n₂…nₖ. Không bắt buộc các lựa chọn độc lập; số lựa chọn ở từng công đoạn phải cố định."
          ]
        },
        {
          type: 'example',
          title: "Ví dụ 1: Chọn cặp thi khiêu vũ",
          content: ["Lớp có 24 nam và 2 nữ. Chọn một nam rồi một nữ thành cặp thi khiêu vũ: 24 × 2 = 48 cách."]
        },
        {
          type: 'example',
          title: "Ví dụ 2: Chuỗi bit (Bit Strings)",
          content: [
            "Có 2ⁿ chuỗi bit độ dài n, với n nguyên không âm.",
            "Mỗi vị trí có 2 lựa chọn (0 hoặc 1). Nhân số lựa chọn ở n vị trí được 2ⁿ; n = 0 có một chuỗi rỗng."
          ]
        },
        {
          type: 'example',
          title: "Ví dụ 3: Chuỗi bit có điều kiện",
          content: [
            "Đếm các chuỗi 7 bit bắt đầu bằng 0 hoặc kết thúc bằng 10.",
            "Gọi A là tập chuỗi bắt đầu bằng 0: |A| = 2⁶ = 64.",
            "Gọi B là tập chuỗi kết thúc bằng 10: |B| = 2⁵ = 32.",
            "A ∩ B gồm các chuỗi thỏa cả hai điều kiện: cố định 3 bit, còn 4 bit tự do; |A ∩ B| = 2⁴ = 16.",
            "Theo bù trừ: |A ∪ B| = 64 + 32 − 16 = 80."
          ]
        },
        {
          type: 'theorem',
          title: "Đếm hàm số (Counting Functions)",
          content: [
            'Xét hàm f: A → B, với A có m phần tử và B có n phần tử (m, n ≥ 1).\nA là tập nguồn: |A| = m. B là tập đích: |B| = n.'
          ]
        },
        {
          "type": "image",
          "title": "Mỗi phần tử nguồn chọn đúng một ảnh",
          "imageSrc": "/images/chapter5/function-counting.svg",
          "content": "A = {a,b,c}, B = {1,2,3}. Hàm bất kỳ cho phép hai đầu vào cùng ảnh. Đơn ánh phải chọn ảnh khác nhau. Hình cuối không phải hàm vì a có hai ảnh; đây không phải “thêm một loại hàm”."
        },
        {
          type: 'table',
          title: "Số hàm f: A → B, |A| = m, |B| = n",
          content: {
            headers: ["Loại", "Công thức", "Điều kiện"],
            rows: [
              ['Hàm bất kỳ', 'nᵐ', 'Mỗi phần tử A có n cách chọn ảnh'],
              ["Đơn ánh (Injective / One-to-one)", 'n!/(n−m)!', 'm ≤ n'],
              ["Đơn ánh (Injective / One-to-one)", '0', 'm > n'],
              ["Toàn ánh (Surjective / Onto)", 'Σᵢ₌₀ⁿ (−1)ⁱ C(n,i)(n−i)ᵐ', 'm ≥ n; nếu m < n thì có 0 hàm'],
              ['Song ánh (Bijective)', 'n! = m!', 'm = n; nếu m ≠ n thì có 0 hàm']
            ]
          }
        },
        {
          type: 'note',
          title: 'Cách chọn công thức đếm hàm',
          content: [
            "Hàm bất kỳ: mỗi phần tử nguồn có n lựa chọn ảnh, nên có nᵐ hàm.",
            "Đơn ánh (Injective / One-to-one): nếu m ≤ n, chọn m ảnh khác nhau theo thứ tự, được n!/(n−m)! hàm; nếu m > n thì không có.",
            "Toàn ánh (Surjective / Onto): cần m ≥ n. Dùng bù trừ: Σᵢ₌₀ⁿ (−1)ⁱ C(n,i)(n−i)ᵐ hàm.",
            "Song ánh (Bijection): cần m = n, khi đó có n! hàm.",
            "Ở đây m,n ≥ 1; C(n,i) = n!/[i!(n−i)!] đếm cách chọn i phần tử đích bị bỏ sót."
          ]
        },
        {
          type: 'example',
          title: "Ví dụ 4: Đếm các loại hàm số",
          content: [
            "(a) Hàm bất kỳ từ tập 5 phần tử đến tập 3 phần tử: 3⁵ = 243.",
            "(b) Đơn ánh từ tập 5 phần tử đến tập 3 phần tử: 0, vì 5 > 3.",
            "(c) Đơn ánh từ tập 3 phần tử đến tập 5 phần tử: 5!/(5−3)! = 60.",
            "(d) Toàn ánh từ tập 5 phần tử đến tập 3 phần tử:\n3⁵ − C(3,1)2⁵ + C(3,2)1⁵ − C(3,3)0⁵ = 243 − 96 + 3 = 150.",
            "(e) Toàn ánh từ tập 3 phần tử đến tập 5 phần tử: 0, vì không đủ phần tử nguồn để phủ hết tập đích.",
            "(f) Song ánh giữa hai tập cùng 3 phần tử: 3! = 6. Tập 5 phần tử và tập 3 phần tử không có song ánh."
          ]
        },
        {
          type: 'note',
          title: "💡 Điểm cần nhớ",
          content: [
            "Nguyên lý cộng: cộng các trường hợp rời nhau, tương ứng “hoặc”.",
            "Nguyên lý nhân: nhân số lựa chọn qua các công đoạn, tương ứng “và”; cần xác định đúng số lựa chọn ở mỗi công đoạn.",
            "Nguyên lý bù trừ: xử lý các trường hợp có giao nhau để tránh đếm trùng."
          ]
        }
      ]
    },
    {
      "id": "permutations-combinations",
      "title": "Hoán vị, chỉnh hợp và tổ hợp (Permutations and Combinations)",
      "content": [
        {
          "type": "theorem",
          "title": "Xác định bài toán trước khi đếm",
          "content": [
            "Có n phần tử phân biệt; chọn r phần tử, với 0 ≤ r ≤ n.",
            "Hỏi hai điều: thứ tự có quan trọng không, và có được chọn lặp không?"
          ]
        },
        {
          "type": "table",
          "title": "Bảng chọn công thức",
          "content": {
            "headers": [
              "Bài toán",
              "Công thức",
              "Điều kiện"
            ],
            "rows": [
              [
                "Sắp xếp toàn bộ n phần tử",
                "n!",
                "Mỗi phần tử dùng đúng một lần"
              ],
              [
                "Chọn r phần tử có thứ tự, không lặp",
                "P(n,r) = n!/(n−r)!",
                "0 ≤ r ≤ n"
              ],
              [
                "Chọn r phần tử không xét thứ tự, không lặp",
                "C(n,r) = n!/[r!(n−r)!]",
                "0 ≤ r ≤ n"
              ],
              [
                "Chọn r vị trí có thứ tự, được lặp",
                "nʳ",
                "n ≥ 1, r ≥ 0"
              ]
            ]
          }
        },
        {
          "type": "example",
          "title": "Ví dụ — Chọn 3 người từ 5 người",
          "content": [
            "(a) Chọn chủ tịch, phó chủ tịch, thư ký\nBa vai trò khác nhau, không ai giữ hai vai trò.\nP(5,3) = 5 × 4 × 3 = 60.",
            "(b) Chọn một nhóm 3 người ngang vai trò\nĐổi thứ tự không tạo nhóm mới.\nC(5,3) = P(5,3)/3! = 60/6 = 10.",
            "(c) Xếp cả 5 người thành một hàng\n5! = 120."
          ]
        },
        {
          "type": "note",
          "title": "Vì sao tổ hợp chia cho r!?",
          "content": [
            "Mỗi nhóm r người bị đếm r! lần nếu xét thứ tự. Vì vậy C(n,r) = P(n,r)/r!.",
            "Quy ước 0! = 1; C(n,0) = C(n,n) = 1. Công thức C(n,r) ở đây không dùng cho chọn lặp."
          ]
        },
        {
          "type": "theorem",
          "title": "Nguyên lý chuồng bồ câu (Pigeonhole Principle)",
          "content": [
            "Nếu đưa nhiều hơn n vật vào n hộp thì có ít nhất một hộp chứa ít nhất hai vật.",
            "Áp dụng vào đơn ánh: m > n thì không thể chọn m ảnh đôi một khác nhau trong tập chỉ có n phần tử."
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q5-1',
      question: 'If A and B are disjoint sets with |A| = 5 and |B| = 3, then |A ∪ B| = 8.',
      questionVi: "Nếu A, B rời nhau, |A| = 5 và |B| = 3 thì |A ∪ B| = 8.",
      answer: true,
      explanation: "Nguyên lý cộng: 5 + 3 = 8 vì không có phần tử chung."
    },
    {
      id: 'q5-2',
      question: 'The number of bit strings of length 5 is 32.',
      questionVi: "Có 32 chuỗi bit độ dài 5.",
      answer: true,
      explanation: "Mỗi vị trí có 2 lựa chọn, nên có 2⁵ = 32 chuỗi."
    },
    {
      id: 'q5-3',
      question: 'The number of positive integers not exceeding 100 and divisible by 7 is 14.',
      questionVi: "Có 14 số nguyên dương không vượt quá 100 chia hết cho 7.",
      answer: true,
      explanation: "Các số là 7, 14, …, 98; số lượng ⌊100/7⌋ = 14."
    },
    {
      id: 'q5-4',
      question: "For any finite sets A and B, |A ∪ B| = |A| + |B|.",
      questionVi: "Với mọi tập hữu hạn A, B: |A ∪ B| = |A| + |B|.",
      answer: false,
      explanation: "Cần trừ |A ∩ B| nếu hai tập có phần tử chung."
    },
    {
      id: 'q5-5',
      question: 'The number of functions from a 3-element set to a 4-element set is 64.',
      questionVi: "Có 64 hàm từ tập 3 phần tử đến tập 4 phần tử.",
      answer: true,
      explanation: "Mỗi phần tử nguồn có 4 cách chọn ảnh: 4³ = 64."
    },
    {
      id: 'q5-6',
      question: 'There exists a one-to-one function from a 5-element set to a 3-element set.',
      questionVi: "Tồn tại đơn ánh từ tập 5 phần tử đến tập 3 phần tử.",
      answer: false,
      explanation: "Theo nguyên lý chuồng bồ câu, không thể chọn 5 ảnh phân biệt từ 3 phần tử."
    },
    {
      id: 'q5-7',
      question: 'The number of one-to-one functions from a 3-element set to a 5-element set is 60.',
      questionVi: "Có 60 đơn ánh từ tập 3 phần tử đến tập 5 phần tử.",
      answer: true,
      explanation: "Chọn các ảnh phân biệt lần lượt: 5 × 4 × 3 = 60."
    },
    {
      id: 'q5-8',
      question: 'If |A| = 10 and |B| = 15, then |A × B| = 150.',
      questionVi: "Nếu |A| = 10, |B| = 15 thì |A × B| = 150.",
      answer: true,
      explanation: "Nguyên lý nhân: 10 × 15 = 150 cặp có thứ tự."
    },
    {
      id: 'q5-9',
      question: 'The sum rule applies when we make a sequence of choices.',
      questionVi: "Nguyên lý cộng dùng để đếm một chuỗi các công đoạn lựa chọn.",
      answer: false,
      explanation: "Nguyên lý cộng dùng cho các trường hợp rời nhau; chuỗi công đoạn thường dùng nguyên lý nhân."
    },
    {
      id: 'q5-10',
      question: "The product rule applies to sequential independent choices; it can also apply to dependent choices when each stage has a fixed number of options.",
      questionVi: "Nguyên lý nhân dùng cho các lựa chọn độc lập liên tiếp; cũng dùng được khi các lựa chọn phụ thuộc nhưng mỗi công đoạn có số phương án cố định.",
      answer: true,
      explanation: "Không cần độc lập. Ví dụ chọn 2 người khác nhau từ 5 người: có 5 × 4 cách chọn theo thứ tự."
    },
    {
      id: 'q5-11',
      question: 'The number of bit strings of length 8 that start with 1 is 128.',
      questionVi: "Có 128 chuỗi 8 bit bắt đầu bằng 1.",
      answer: true,
      explanation: "Cố định bit đầu, còn 7 bit tự do: 2⁷ = 128."
    },
    {
      id: 'q5-12',
      question: 'If A and B overlap, we must subtract |A ∩ B| when computing |A ∪ B|.',
      questionVi: "Khi A, B hữu hạn có giao nhau, phải trừ |A ∩ B| khi tính |A ∪ B| từ |A| + |B|.",
      answer: true,
      explanation: "Phần giao được đếm hai lần, cần trừ một lần."
    },
    {
      id: 'q5-13',
      question: 'The number of integers from 1 to 100 divisible by both 4 and 6 is ⌊100/12⌋.',
      questionVi: "Có ⌊100/12⌋ số từ 1 đến 100 chia hết cho cả 4 và 6.",
      answer: true,
      explanation: "Chia hết cho cả 4 và 6 tương đương chia hết cho lcm(4,6) = 12, nên có 8 số."
    },
    {
      id: 'q5-14',
      question: 'A class with 20 boys and 15 girls has 300 ways to select a boy-girl pair.',
      questionVi: "Lớp có 20 nam và 15 nữ có 300 cách chọn một cặp nam nữ.",
      answer: true,
      explanation: "Chọn nam rồi chọn nữ: 20 × 15 = 300."
    },
    {
      id: 'q5-15',
      question: 'The number of functions from an m-element set to an n-element set is mⁿ.',
      questionVi: "Số hàm từ tập m phần tử đến tập n phần tử là mⁿ.",
      answer: false,
      explanation: "Công thức đúng là nᵐ: mỗi một trong m phần tử nguồn chọn một trong n ảnh."
    },
    {
      "id": "q5-16",
      "question": "Choosing 3 people from 5 for an unordered committee gives C(5,3) = 10 choices.",
      questionVi: "Chọn nhóm 3 người không phân vai từ 5 người có C(5,3) = 10 cách.",
      "answer": true,
      "explanation": "Không xét thứ tự: C(5,3) = 5!/(3!2!) = 10."
    },
    {
      "id": "q5-17",
      "question": "Assigning 3 distinct roles to 3 of 5 people gives the same count as choosing an unordered committee of 3.",
      questionVi: "Giao 3 vai trò khác nhau cho 3 trong 5 người có cùng số cách với chọn nhóm 3 người không phân vai.",
      "answer": false,
      "explanation": "Phân vai có P(5,3) = 60 cách, còn chọn nhóm có C(5,3) = 10 cách."
    },
    {
      "id": "q5-18",
      "question": "There are 6 onto functions from a 3-element set to a 2-element set.",
      questionVi: "Có 6 toàn ánh từ tập 3 phần tử đến tập 2 phần tử.",
      "answer": true,
      "explanation": "Bù trừ: 2³ − C(2,1)1³ + C(2,2)0³ = 8 − 2 = 6."
    },
    {
      "id": "q5-19",
      "question": "There exists an onto function from a 2-element set to a 3-element set.",
      questionVi: "Tồn tại toàn ánh từ tập 2 phần tử đến tập 3 phần tử.",
      "answer": false,
      "explanation": "2 < 3 nên không đủ phần tử nguồn để phủ hết tập đích."
    },
    {
      "id": "q5-20",
      "question": "The number of onto functions from a 3-element set to a 3-element set is 27.",
      questionVi: "Có 27 toàn ánh từ tập 3 phần tử đến tập 3 phần tử.",
      "answer": false,
      "explanation": "Toàn ánh giữa hai tập hữu hạn cùng cỡ là song ánh, nên có 3! = 6. Số 27 đếm mọi hàm."
    },
    {
      "id": "q5-21",
      "question": "There are 24 bijections between two sets with 4 elements each.",
      questionVi: "Có 24 song ánh giữa hai tập cùng 4 phần tử.",
      "answer": true,
      "explanation": "Số song ánh là 4! = 24."
    },
    {
      "id": "q5-22",
      "question": "A bijection can exist between a 3-element set and a 5-element set.",
      questionVi: "Có thể có song ánh giữa tập 3 phần tử và tập 5 phần tử.",
      "answer": false,
      "explanation": "Song ánh giữa hai tập hữu hạn đòi hỏi cùng số phần tử."
    },
    {
      "id": "q5-23",
      "question": "An injective function between two finite sets of the same size is also surjective.",
      questionVi: "Đơn ánh giữa hai tập hữu hạn cùng số phần tử cũng là toàn ánh.",
      "answer": true,
      "explanation": "Các ảnh phân biệt dùng hết tập đích nên hàm vừa đơn ánh vừa toàn ánh."
    }
  ]
};
