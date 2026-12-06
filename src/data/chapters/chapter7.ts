import type { Chapter } from '../../types';

export const chapter7: Chapter = {
  id: 'chapter-7',
  number: 7,
  title: 'Advanced Counting Techniques',
  titleVi: 'Kỹ thuật đếm nâng cao',
  description: 'Quan hệ đệ quy, divide-and-conquer, Master Theorem',
  icon: '🐰',
  color: 'from-pink-500 to-rose-500',
  topics: [
    {
      id: 'recurrence-relations',
      title: 'Recurrence Relations (Quan hệ Đệ quy)',
      content: [
        {
          type: 'text',
          content: 'A recurrence relation defines a sequence based on previous terms.'
        },
        {
          type: 'example',
          title: 'Example 1: Compound Interest',
          content: [
            "1. Dữ kiện\nGửi 10.000, lãi suất 11%/năm, ghép lãi hằng năm trong 30 năm; không thêm hoặc rút tiền.",
            "2. Lập truy hồi\nP₀ = 10000; Pₙ = Pₙ₋₁ + 0,11Pₙ₋₁ = 1,11Pₙ₋₁.",
            "3. Công thức và kết quả\nPₙ = 10000 × 1,11ⁿ.\nP₃₀ ≈ 228.922,97 (cùng đơn vị với khoản gửi ban đầu)."
          ]
        },
        {
          type: 'example',
          title: 'Example 2: Rabbit Problem — Mỗi cặp sinh k cặp con',
          content: [
            "1. Mô hình tổng quát\nBan đầu có một cặp thỏ non; mỗi cặp từ 2 tháng tuổi sinh k cặp thỏ con mỗi tháng; không có thỏ chết.\nk là số nguyên dương, đếm số cặp con do mỗi cặp trưởng thành sinh ra trong một tháng.",
            "2. Đại lượng và giá trị cơ sở\nFₙ là tổng số cặp thỏ ở tháng n. Quy ước tháng 1 có một cặp mới sinh; tháng 2 chưa sinh sản; bắt đầu sinh ở tháng 3.\nF₁ = 1, F₂ = 1. Số cá thể thỏ là 2Fₙ.",
            "3. Lập truy hồi tổng quát\nFₙ = Fₙ₋₁ + kFₙ₋₂ (n ≥ 3).\nCặp cũ còn sống: Fₙ₋₁. Những cặp đã có ở tháng n−2 đều đủ tuổi sinh sản ở tháng n; mỗi cặp sinh k cặp con nên có kFₙ₋₂ cặp mới.",
            "4. Ví dụ k = 2\nF₁ = 1; F₂ = 1; F₃ = 1 + 2×1 = 3; F₄ = 3 + 2×1 = 5; F₅ = 5 + 2×3 = 11.\nDãy số cặp: 1, 1, 3, 5, 11, 21, 43, …",
            "5. Fibonacci là trường hợp k = 1\nMỗi cặp trưởng thành sinh một cặp con mỗi tháng: Fₙ = Fₙ₋₁ + Fₙ₋₂.\nDãy số cặp: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, …"
          ]
        },
        {
          type: 'example',
          title: 'Example 3: Tower of Hanoi',
          content: [
            "1. Quy tắc\nChuyển n đĩa từ cọc A sang C, dùng B làm trung gian. Mỗi lần chuyển một đĩa; không đặt đĩa lớn lên đĩa nhỏ.",
            "2. Phân rã bài toán\nChuyển n−1 đĩa từ A sang B: Hₙ₋₁ bước.\nChuyển đĩa lớn nhất từ A sang C: 1 bước.\nChuyển n−1 đĩa từ B sang C: Hₙ₋₁ bước.",
            "3. Truy hồi và nghiệm\nH₀ = 0; Hₙ = 2Hₙ₋₁+1.\nHₙ = 2ⁿ−1; H₆₄ = 18.446.744.073.709.551.615 bước."
          ]
        },
        {
          "type": "image",
          "title": "Hanoi — Ba pha của một bước đệ quy",
          "imageSrc": "/images/chapter7/hanoi.svg",
          "content": "Hình minh họa n=3. Sau pha 1, hai đĩa nhỏ ở B. Pha 2 chuyển đĩa lớn nhất sang C. Pha 3 chuyển hai đĩa nhỏ từ B sang C. Mỗi pha H(n−1) tiếp tục dùng cùng quy tắc."
        },
        {
          type: 'example',
          title: 'Example 4: Bit Strings Without Consecutive 0s',
          content: [
            "1. Mục tiêu và cơ sở\naₙ là số chuỗi n bit không có hai số 0 liên tiếp.\na₀ = 1 (chuỗi rỗng); a₁ = 2; a₂ = 3.",
            "2. Chia theo phần cuối — n ≥ 2\nKết thúc bằng 1: nối 1 vào một chuỗi hợp lệ dài n−1 → aₙ₋₁ cách.\nKết thúc bằng 0: phải kết thúc bằng 10 → aₙ₋₂ cách.",
            "3. Kết quả\naₙ = aₙ₋₁ + aₙ₋₂ = Fₙ₊₂.\na₁₀ = F₁₂ = 144."
          ]
        }
      ]
    },
    {
      id: 'divide-and-conquer',
      title: 'Divide-and-Conquer and Recurrence Relations',
      content: [
        {
          type: 'theorem',
          title: 'Divide-and-Conquer Recurrence',
          content: [
            'A divide-and-conquer recurrence relation has the form: f(n) = af(n/b) + g(n)',
            'where a, b are constants and g(n) is some function.'
          ]
        },
        {
          type: 'example',
          title: 'Merge Sort Recurrence',
          content: [
            "1. Mô hình thời gian\nT(1) = Θ(1). Hai bài toán con cỡ n/2, cộng thời gian trộn Θ(n).\nT(n) = 2T(n/2) + Θ(n) ⇒ T(n) = Θ(n log n).",
            "2. Đếm chính xác phép so sánh khóa trong trường hợp xấu nhất\nVới n = 2ᵏ: C(1) = 0; C(n) = 2C(n/2) + n−1.\nTrộn hai danh sách tổng n phần tử cần nhiều nhất n−1 phép so sánh khóa.",
            "3. Kết quả\nC(n) = n log₂ n − n + 1 khi n là lũy thừa của 2.\nKhông dùng cộng n như một số phép so sánh chính xác."
          ]
        },
        {
          type: 'example',
          title: 'Example: Simple Recurrence',
          content: [
            "1. Dữ kiện\nf(1)=2; f(n)=f(n/3)+1, xét n=3ᵏ.",
            "2. Tính lần lượt\nf(3)=3; f(9)=4; f(27)=5; f(81)=6.",
            "3. Công thức tổng quát\nSau k lần chia 3, về f(1): f(3ᵏ)=k+2."
          ]
        },
        {
          type: 'theorem',
          title: 'Master Theorem',
          content: ['Xét T(n) = aT(n/b) + cnᵈ, với T(1) là hằng số dương, a ≥ 1, b > 1, c > 0, d ≥ 0.', 'Dạng dưới xét n = bᵏ (k nguyên không âm; b nguyên ≥ 2). Các phép làm tròn cần được xử lý khi mở rộng ra mọi n.']
        },
        {
          type: 'formula',
          content: [
            'T(n) = Θ(nᵈ) if a < bᵈ',
            'T(n) = Θ(nᵈ log n) if a = bᵈ',
            'T(n) = Θ(n^(log_b a)) if a > bᵈ'
          ]
        },
        {
          type: 'example',
          title: 'Master Theorem Examples',
          content: [
            "(a) T(n)=2T(n/2)+n\na=2, b=2, d=1 ⇒ a=bᵈ.\nT(n)=Θ(n log n).",
            "(b) T(n)=4T(n/2)+n\na=4, b=2, d=1 ⇒ a>bᵈ.\nT(n)=Θ(n²).",
            "(c) T(n)=2T(n/2)+n²\na=2, b=2, d=2 ⇒ a<bᵈ.\nT(n)=Θ(n²)."
          ]
        },
        {
          type: 'theorem',
          title: 'Fast Multiplication Algorithm',
          content: [
            'Conventional multiplication of two n-bit integers: O(n²).',
            'Fast algorithm: Let a = 2ⁿA₁ + A₀, b = 2ⁿB₁ + B₀',
            'ab = (2²ⁿ + 2ⁿ)A₁B₁ + 2ⁿ(A₁-A₀)(B₀-B₁) + (2ⁿ + 1)A₀B₀',
            'Only 3 multiplications instead of 4!',
            'Recurrence: f(2n) = 3f(n) + Cn',
            'By Master Theorem: f(n) = O(n^(log₂ 3)) (log₂ 3 ≈ 1,585; O(n^1.6) là một cận trên rộng hơn)'
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q7-1',
      question: 'The Fibonacci sequence is defined by fₙ = fₙ₋₁ + fₙ₋₂ with f₁ = f₂ = 1.',
      answer: true,
      explanation: 'This is the standard definition of the Fibonacci sequence.'
    },
    {
      id: 'q7-2',
      question: 'The Tower of Hanoi with n disks requires exactly 2ⁿ - 1 moves.',
      answer: true,
      explanation: 'The recurrence Hₙ = 2Hₙ₋₁ + 1 with H₁ = 1 gives Hₙ = 2ⁿ - 1.'
    },
    {
      id: 'q7-3',
      question: 'Merge sort has worst-case time complexity Θ(n log n).',
      answer: true,
      explanation: 'Θ(n log n) is the tight bound. O(n²) is also a valid but looser upper bound; it should not be marked false as a Big-O statement.'
    },
    {
      id: 'q7-4',
      question: 'In the Master Theorem, if a = bᵈ, then f(n) = O(nᵈ log n).',
      answer: true,
      explanation: 'This is the second case of the Master Theorem.'
    },
    {
      id: 'q7-5',
      question: 'The fast multiplication algorithm reduces complexity from O(n²) to approximately O(n^1.6).',
      answer: true,
      explanation: 'By using 3 multiplications instead of 4, we get O(n^(log₂ 3)) (log₂ 3 ≈ 1,585; O(n^1.6) là một cận trên rộng hơn).'
    },
    {
      id: 'q7-6',
      question: 'A divide-and-conquer recurrence has the form f(n) = af(n/b) + g(n).',
      answer: true,
      explanation: 'This is the standard form for divide-and-conquer algorithms.'
    },
    {
      id: 'q7-7',
      question: 'The number of bit strings of length n without consecutive 0s follows the Fibonacci sequence.',
      answer: true,
      explanation: 'The recurrence aₙ = aₙ₋₁ + aₙ₋₂ is the same as Fibonacci.'
    },
    {
      id: 'q7-8',
      question: 'If f(n) = 4f(n/2) + n, then by Master Theorem f(n) = O(n log n).',
      answer: false,
      explanation: 'Here a=4, b=2, d=1, so a > bᵈ. Therefore f(n) = O(n²).'
    },
    {
      id: 'q7-9',
      question: 'Compound interest with rate r follows the recurrence Pₙ = (1+r)Pₙ₋₁.',
      answer: true,
      explanation: 'Each year the amount is multiplied by (1+r).'
    },
    {
      id: 'q7-10',
      question: 'The Master Theorem can be applied to any recurrence relation.',
      answer: false,
      explanation: 'Master Theorem requires divide-and-conquer structure and assumptions on the nonrecursive term. This chapter uses the polynomial-term version; more general versions also exist.'
    }
  ]
};
