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
      title: 'The Basics of Counting (Cơ bản về Đếm)',
      content: [
        {
          type: 'theorem',
          title: 'The Sum Rule (Nguyên lý Cộng)',
          content: [
            'Let A and B be two disjoint sets. Then |A ∪ B| = |A| + |B|'
          ]
        },
        {
          type: 'theorem',
          title: 'The Inclusion-Exclusion Principle',
          content: [
            'Let A and B be two arbitrary sets. Then: |A ∪ B| = |A| + |B| - |A ∩ B|'
          ]
        },
        {
          type: 'example',
          title: 'Example 1: Class Representative',
          content: ['A class has 24 male students and 2 female students.\nThe number of choices to pick someone from this class to be a representative to University\'s Student council:\n24 + 2 = 26.']
        },
        {
          type: 'theorem',
          title: 'Counting Numbers',
          content: 'The number of positive integers not exceeding n and divisible by k is ⌊n/k⌋.'
        },
        {
          type: 'example',
          title: 'Example 3: Counting Divisible Numbers',
          content: [
            '(a) The number of positive integers not exceeding 1000 and divisible by 12:\n⌊1000/12⌋ = 83',
            '(b) The number of positive integers less than 1000, greater than 100 and divisible by 12:\n⌊999/12⌋ - ⌊100/12⌋ = 83 - 8 = 75',
            '(c) The number of positive integers not exceeding 1000 and divisible by 12 or 8:\n|A ∪ B| = |A| + |B| - |A ∩ B|\n= ⌊1000/12⌋ + ⌊1000/8⌋ - ⌊1000/24⌋ = 83 + 125 - 41 = 167',
            '(d) The number of positive integers less than 1000, divisible by 12 but not divisible by 8:\n|A - B| = |A| - |A ∩ B|\n= 83 - 41 = 42'
          ]
        },
        {
          type: 'theorem',
          title: 'Product Rule (Nguyên lý Nhân)',
          content: [
            'Let A and B be two sets. Then |A × B| = |A| · |B|'
          ]
        },
        {
          type: 'example',
          title: 'Example 1: Dancing Contest',
          content: ['A class has 24 male students and 2 female students.\nThe number of choices to pick a pair of one male and one female student for a dancing contest:\n24 × 2 = 48.']
        },
        {
          type: 'example',
          title: 'Example 2: Bit Strings',
          content: [
            'The number of bit strings of length n is 2ⁿ.',
            'Explanation: Each position has 2 choices (0 or 1), and there are n positions.\n2 × 2 × ... × 2 (n times) = 2ⁿ.'
          ]
        },
        {
          type: 'example',
          title: 'Example 3: Bit Strings with Conditions',
          content: [
            'Count the number of bit strings of length 7 that either start with a 0 or end with the two bits 10.',
            'Let A = strings starting with 0\n|A| = 2⁶ = 64',
            'Let B = strings ending with 10\n|B| = 2⁵ = 32',
            'A ∩ B = strings starting with 0 AND ending with 10\n|A ∩ B| = 2⁴ = 16',
            'Answer: |A ∪ B| = 64 + 32 - 16 = 80'
          ]
        },
        {
          type: 'theorem',
          title: 'Counting Functions',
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
          title: 'Number of Functions\nf: A → B, |A| = m, |B| = n',
          content: {
            headers: ['Type', 'Formula', 'Condition'],
            rows: [
              ['Hàm bất kỳ', 'nᵐ', 'Mỗi phần tử A có n cách chọn ảnh'],
              ['Đơn ánh\nOne-to-one / Injective', 'n!/(n−m)!', 'm ≤ n'],
              ['Đơn ánh\nOne-to-one / Injective', '0', 'm > n'],
              ['Toàn ánh\nOnto / Surjective', 'Σᵢ₌₀ⁿ (−1)ⁱ C(n,i)(n−i)ᵐ', 'm ≥ n; nếu m < n thì có 0 hàm'],
              ['Song ánh (Bijective)', 'n! = m!', 'm = n; nếu m ≠ n thì có 0 hàm']
            ]
          }
        },
        {
          type: 'note',
          title: 'Cách chọn công thức đếm hàm',
          content: [
            'Hàm bất kỳ — Không ràng buộc\nSố hàm: nᵐ.\nMỗi phần tử nguồn có n cách chọn ảnh.',
            'One-to-one — Đơn ánh\nĐiều kiện: m ≤ n. Số hàm: n!/(n−m)!.\nChọn ảnh khác nhau: n × (n−1) × … × (n−m+1).',
            'Onto — Toàn ánh\nĐiều kiện: m ≥ n; mọi phần tử tập đích đều có ảnh ngược.\nSố hàm: Σᵢ₌₀ⁿ (−1)ⁱ C(n,i)(n−i)ᵐ.\nDùng bù trừ để loại các hàm bỏ sót phần tử đích.',
            'Bijection — Song ánh\nĐiều kiện: m = n. Số hàm: n!.\nVừa đơn ánh vừa toàn ánh; tương ứng một hoán vị của tập đích.',
            'Ký hiệu và cách kiểm tra\nC(n,i) = n!/[i!(n−i)!]: số cách chọn i phần tử đích bị bỏ sót.\nNếu không thỏa điều kiện của loại hàm, số hàm bằng 0.'
          ]
        },
        {
          type: 'example',
          title: 'Example 4: Counting Functions',
          content: [
            '(a) All functions · 5 elements → 3 elements\n3⁵ = 243',
            '(b) One-to-one (đơn ánh) · 5 elements → 3 elements\n0 functions — impossible, since 5 > 3.',
            '(c) One-to-one (đơn ánh) · 3 elements → 5 elements\n5!/(5−3)! = 5 × 4 × 3 = 60',
            '(d) Onto (toàn ánh) · 5 elements → 3 elements\n3⁵ − C(3,1)2⁵ + C(3,2)1⁵ − C(3,3)0⁵\n= 243 − 96 + 3 = 150',
            '(e) Onto (toàn ánh) · 3 elements → 5 elements\n0 functions — m < n, không thể phủ hết tập đích.',
            '(f) Bijection (song ánh) · 3 elements → 3 elements\n3! = 6\nNếu 5 elements → 3 elements: 0 functions, vì m ≠ n.'
          ]
        },
        {
          type: 'note',
          title: '💡 Key Insight',
          content: [
            'Sum Rule: Use when choices are mutually exclusive (OR)',
            'Product Rule: Use when making a sequence of independent choices (AND)',
            'Inclusion-Exclusion: Use when sets overlap'
          ]
        }
      ]
    },
    {
      "id": "permutations-combinations",
      "title": "Permutations and Combinations (Hoán vị, chỉnh hợp và tổ hợp)",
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
              "Formula",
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
          "title": "Pigeonhole Principle (Nguyên lý chuồng bồ câu)",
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
      answer: true,
      explanation: 'For disjoint sets, |A ∪ B| = |A| + |B| = 5 + 3 = 8.'
    },
    {
      id: 'q5-2',
      question: 'The number of bit strings of length 5 is 32.',
      answer: true,
      explanation: 'Each of 5 positions has 2 choices, so 2⁵ = 32.'
    },
    {
      id: 'q5-3',
      question: 'The number of positive integers not exceeding 100 and divisible by 7 is 14.',
      answer: true,
      explanation: '⌊100/7⌋ = ⌊14.28...⌋ = 14.'
    },
    {
      id: 'q5-4',
      question: 'For any two sets A and B, |A ∪ B| = |A| + |B|.',
      answer: false,
      explanation: 'Only true if A and B are disjoint. Generally, |A ∪ B| = |A| + |B| - |A ∩ B|.'
    },
    {
      id: 'q5-5',
      question: 'The number of functions from a 3-element set to a 4-element set is 64.',
      answer: true,
      explanation: 'Each of 3 elements can map to any of 4 elements:\n4³ = 64.'
    },
    {
      id: 'q5-6',
      question: 'There exists a one-to-one function from a 5-element set to a 3-element set.',
      answer: false,
      explanation: 'Impossible by pigeonhole principle. Need at least 5 elements in codomain.'
    },
    {
      id: 'q5-7',
      question: 'The number of one-to-one functions from a 3-element set to a 5-element set is 60.',
      answer: true,
      explanation: '5 × 4 × 3 = 60 (choose distinct images for each element).'
    },
    {
      id: 'q5-8',
      question: 'If |A| = 10 and |B| = 15, then |A × B| = 150.',
      answer: true,
      explanation: 'By product rule, |A × B| = |A| · |B| = 10 × 15 = 150.'
    },
    {
      id: 'q5-9',
      question: 'The sum rule applies when we make a sequence of choices.',
      answer: false,
      explanation: 'Sum rule applies to mutually exclusive choices (OR). Product rule applies to sequences (AND).'
    },
    {
      id: 'q5-10',
      question: 'The product rule applies when choices are independent and sequential.',
      answer: true,
      explanation: 'Product rule: multiply the number of ways for each independent step.'
    },
    {
      id: 'q5-11',
      question: 'The number of bit strings of length 8 that start with 1 is 128.',
      answer: true,
      explanation: 'First bit is fixed as 1, remaining 7 bits have 2⁷ = 128 possibilities.'
    },
    {
      id: 'q5-12',
      question: 'If A and B overlap, we must subtract |A ∩ B| when computing |A ∪ B|.',
      answer: true,
      explanation: 'Inclusion-exclusion principle: |A ∪ B| = |A| + |B| - |A ∩ B|.'
    },
    {
      id: 'q5-13',
      question: 'The number of integers from 1 to 100 divisible by both 4 and 6 is ⌊100/12⌋.',
      answer: true,
      explanation: 'Numbers divisible by both 4 and 6 are divisible by lcm(4,6) = 12. So ⌊100/12⌋ = 8.'
    },
    {
      id: 'q5-14',
      question: 'A class with 20 boys and 15 girls has 300 ways to select a boy-girl pair.',
      answer: true,
      explanation: 'By product rule: 20 × 15 = 300.'
    },
    {
      id: 'q5-15',
      question: 'The number of functions from an m-element set to an n-element set is mⁿ.',
      answer: false,
      explanation: 'It\'s nᵐ (each of m elements maps to one of n elements).'
    },
    {
      "id": "q5-16",
      "question": "Choosing 3 people from 5 for an unordered committee gives C(5,3) = 10 choices.",
      "answer": true,
      "explanation": "The roles are identical, so order does not matter. C(5,3) = 5!/(3!2!) = 10."
    },
    {
      "id": "q5-17",
      "question": "Assigning 3 distinct roles to 3 of 5 people gives the same count as choosing an unordered committee of 3.",
      "answer": false,
      "explanation": "Distinct roles make order matter: P(5,3) = 60, while C(5,3) = 10."
    },
    {
      "id": "q5-18",
      "question": "There are 6 onto functions from a 3-element set to a 2-element set.",
      "answer": true,
      "explanation": "Dùng bù trừ: 2³ − C(2,1)1³ + C(2,2)0³ = 8−2 = 6."
    },
    {
      "id": "q5-19",
      "question": "There exists an onto function from a 2-element set to a 3-element set.",
      "answer": false,
      "explanation": "m = 2 < n = 3: không đủ phần tử nguồn để phủ hết tập đích."
    },
    {
      "id": "q5-20",
      "question": "The number of onto functions from a 3-element set to a 3-element set is 27.",
      "answer": false,
      "explanation": "Khi hai tập hữu hạn cùng số phần tử, toàn ánh cũng là song ánh: 3! = 6. Số 27 = 3³ đếm mọi hàm, chưa yêu cầu toàn ánh."
    },
    {
      "id": "q5-21",
      "question": "There are 24 bijections between two sets with 4 elements each.",
      "answer": true,
      "explanation": "Hai tập cùng 4 phần tử: số song ánh là 4! = 24."
    },
    {
      "id": "q5-22",
      "question": "A bijection can exist between a 3-element set and a 5-element set.",
      "answer": false,
      "explanation": "Song ánh giữa hai tập hữu hạn cần m = n; ở đây 3 ≠ 5 nên có 0 hàm."
    },
    {
      "id": "q5-23",
      "question": "An injective function between two finite sets of the same size is also surjective.",
      "answer": true,
      "explanation": "m ảnh phân biệt trong tập đích có đúng m phần tử sẽ dùng hết tập đích. Hàm vừa đơn ánh vừa toàn ánh là song ánh."
    }
  ]
};
