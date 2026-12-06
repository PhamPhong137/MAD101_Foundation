import type { Chapter } from '../../types';

export const chapter4: Chapter = {
  id: 'chapter-4',
  number: 4,
  title: 'Induction and Recursion',
  titleVi: 'Quy nạp và Đệ quy',
  description: 'Phương pháp chứng minh quy nạp và định nghĩa đệ quy',
  icon: '🔄',
  color: 'from-green-500 to-teal-500',
  topics: [
    {
      id: 'mathematical-induction',
      title: 'Mathematical Induction (Quy nạp Toán học)',
      content: [
        {
          type: 'text',
          content: 'Mathematical Induction is a proof technique used to prove statements about all positive integers.'
        },
        {
          type: 'theorem',
          title: 'Principle of Mathematical Induction',
          content: [
            'To prove that P(n) is true for all positive integers n ≥ 1:',
            '1. Base Step: Prove that P(1) is true',
            '2. Inductive Hypothesis: Assume that P(k) is true for some positive integer k',
            '3. Inductive Step: Prove that P(k+1) is true',
            '4. Conclusion: By mathematical induction, P(n) is true for all positive integers n'
          ]
        },
        {
          type: 'note',
          title: '💡 Key Insight',
          content: 'Think of induction like dominoes: If the first domino falls (base case) and each domino knocks down the next (inductive step), then all dominoes fall.'
        },
        {
          type: 'example',
          title: 'Example 1: Prove that 1² + 2² + 3² + ... + n² = n(n+1)(2n+1)/6',
          content: [
            "1. Base step — n = 1\nVế trái = 1² = 1.\nVế phải = 1 × 2 × 3 / 6 = 1.",
            "2. Giả thiết quy nạp — n = k\n1² + 2² + … + k² = k(k+1)(2k+1)/6.",
            "3. Bước quy nạp — n = k+1\n1² + 2² + … + k² + (k+1)²\n= k(k+1)(2k+1)/6 + (k+1)²\n= (k+1)[k(2k+1) + 6(k+1)]/6\n= (k+1)(2k² + 7k + 6)/6\n= (k+1)(k+2)(2k+3)/6.",
            "4. Kết luận\nBiểu thức cuối chính là công thức với n = k+1.\nTheo quy nạp, công thức đúng với mọi số nguyên n ≥ 1."
          ]
        },
        {
          type: 'example',
          title: 'Example 2: Prove that n³ - n is divisible by 6 for all n ≥ 1',
          content: [
            "1. Base step — n = 1\n1³ − 1 = 0, chia hết cho 6.",
            "2. Giả thiết quy nạp\nGiả sử k³ − k chia hết cho 6.",
            "3. Bước quy nạp\n(k+1)³ − (k+1)\n= k³ + 3k² + 3k + 1 − k − 1\n= (k³ − k) + 3k(k+1).\nk(k+1) là tích hai số nguyên liên tiếp nên chẵn.\nDo đó 3k(k+1) chia hết cho 6; k³ − k cũng chia hết cho 6 theo giả thiết.",
            "4. Kết luận\n(k+1)³ − (k+1) chia hết cho 6.\nTheo quy nạp, kết quả đúng với mọi n ≥ 1."
          ]
        },
        {
          type: 'example',
          title: 'Example 3: Prove that 2ⁿ > n² for all integers n > 4',
          content: [
            "1. Base step — n = 5\n2⁵ = 32 > 25 = 5².",
            "2. Giả thiết quy nạp\nGiả sử 2ᵏ > k² với một số nguyên k ≥ 5.",
            "3. Bước quy nạp\n2^(k+1) = 2 × 2ᵏ > 2k².\n2k² − (k+1)² = k² − 2k − 1\n= (k−1)² − 2 ≥ 16 − 2 = 14 > 0.\nSuy ra 2^(k+1) > 2k² > (k+1)².",
            "4. Kết luận\nTheo quy nạp, 2ⁿ > n² với mọi số nguyên n > 4."
          ]
        },
        {
          type: 'example',
          title: 'Example 4: Checkerboard Tiling Problem',
          content: [
            "Mục tiêu\nLát bàn cờ 2ⁿ × 2ⁿ bị bỏ một ô bằng các miếng chữ L gồm 3 ô.",
            "1. Base step — n = 1\nBàn cờ 2 × 2 bỏ một ô còn đúng 3 ô hình chữ L.\nDùng một miếng để lát kín.",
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
        }
      ]
    },
    {
      id: 'strong-induction',
      title: 'Strong Induction and Well-Ordering',
      content: [
        {
          type: 'theorem',
          title: 'Principle of Strong Induction',
          content: [
            'To prove that P(n) is true for all positive integers n ≥ 1:',
            '1. Base Step: Prove that P(1) is true',
            '2. Inductive Hypothesis: Assume that P(1), P(2), ..., P(k) are ALL true for some k ≥ 1',
            '3. Inductive Step: Prove that P(k+1) is true',
            '4. Conclusion: By strong induction, P(n) is true for all positive integers n'
          ]
        },
        {
          type: 'note',
          title: '🔍 Strong vs Regular Induction',
          content: [
            'Regular Induction: Assume P(k) is true',
            'Strong Induction: Assume P(1), P(2), ..., P(k) are ALL true',
            'Strong induction is useful when proving P(k+1) requires multiple previous cases.'
          ]
        },
        {
          type: 'example',
          title: 'Example 1: Prime Factorization — Chứng minh phần tồn tại',
          content: [
            "Mục tiêu\nMọi số nguyên n > 1 đều biểu diễn được thành tích các số nguyên tố.",
            "1. Base step — n = 2\n2 là số nguyên tố, nên tự nó là một tích gồm một thừa số nguyên tố.",
            "2. Giả thiết quy nạp mạnh\nMọi số nguyên từ 2 đến k đều viết được thành tích các số nguyên tố.",
            "3. Bước quy nạp — Xét k+1\nNếu k+1 là số nguyên tố: kết quả đúng ngay.\nNếu k+1 là hợp số: k+1 = a × b với 2 ≤ a, b ≤ k.\nTheo giả thiết, a và b đều là tích các số nguyên tố.\nGhép hai tích lại, ta có biểu diễn của k+1.",
            "4. Kết luận\nTheo quy nạp mạnh, mọi n ≥ 2 đều có phân tích thành tích các số nguyên tố.\nVí dụ này chỉ chứng minh phần tồn tại; tính duy nhất của phân tích cần một chứng minh riêng."
          ]
        },
        {
          type: 'example',
          title: 'Example 2: Postage Stamp Problem',
          content: [
            "Mục tiêu\nTạo mọi mức bưu phí nguyên từ 12¢ trở lên chỉ bằng tem 4¢ và 5¢.",
            "1. Base cases — Bốn mức đầu tiên\n12¢ = 3 × 4¢\n13¢ = 2 × 4¢ + 1 × 5¢\n14¢ = 1 × 4¢ + 2 × 5¢\n15¢ = 3 × 5¢",
            "2. Giả thiết quy nạp mạnh\nMọi mức từ 12¢ đến k¢ đều tạo được, với k ≥ 15.",
            "3. Bước quy nạp — Mức (k+1)¢\n12 ≤ k+1−4 = k−3 ≤ k.\nTheo giả thiết, tạo được mức (k−3)¢.\nThêm một tem 4¢ để được (k+1)¢.",
            "4. Kết luận\nTheo quy nạp mạnh, mọi mức nguyên từ 12¢ trở lên đều tạo được."
          ]
        },
        {
          type: 'theorem',
          title: 'Well-Ordering Property',
          content: 'Every nonempty set of non-negative integers has a least element.'
        },
        {
          type: 'note',
          title: '📘 Connection',
          content: 'The validity of Mathematical Induction follows from the Well-Ordering Property. These principles are equivalent and fundamental to number theory.'
        }
      ]
    },
    {
      id: 'recursive-definitions',
      title: 'Recursive Definitions and Structural Induction',
      content: [
        {
          type: 'text',
          content: 'A recursive definition defines an object in terms of smaller instances of itself.'
        },
        {
          type: 'example',
          title: 'Fibonacci Sequence',
          content: [
            "1. Base cases — Giá trị ban đầu\nF₀ = 0, F₁ = 1.",
            "2. Recursive step — Công thức đệ quy\nFₙ = Fₙ₋₁ + Fₙ₋₂, với n ≥ 2.",
            "3. Các số hạng đầu\n0, 1, 1, 2, 3, 5, 8, 13, 21, 34, …"
          ]
        },
        {
          type: 'example',
          title: 'Example 1: Find the nth term',
          content: [
            "(a) x₁ = 5; xₙ = 3xₙ₋₁ (n ≥ 2)\nCác số hạng: 5, 15, 45, …\nMỗi bước nhân 3 → xₙ = 5 × 3^(n−1), n ≥ 1.",
            "(b) x₀ = 2; xₙ = xₙ₋₁ + 1 (n ≥ 1)\nCác số hạng: 2, 3, 4, …\nMỗi bước cộng 1 → xₙ = n + 2, n ≥ 0."
          ]
        },
        {
          type: 'example',
          title: 'Example 2: Give recursive definitions',
          content: [
            "(a) xₙ = 7 × 5^(n+1), n ≥ 1\nBase: x₁ = 7 × 5² = 175.\nRecursive: xₙ = 5xₙ₋₁, n ≥ 2.",
            "(b) xₙ = n!, n ≥ 1\nBase: x₁ = 1.\nRecursive: xₙ = n × xₙ₋₁, n ≥ 2.",
            "(c) xₙ = (−1)ⁿ, n ≥ 1\nBase: x₁ = −1.\nRecursive: xₙ = −xₙ₋₁, n ≥ 2.",
            "(d) xₙ = 2n − 6, n ≥ 1\nBase: x₁ = −4.\nRecursive: xₙ = xₙ₋₁ + 2, n ≥ 2."
          ]
        },
        {
          type: 'theorem',
          title: 'Recursively Defined Sets',
          content: [
            'A set can be defined recursively with:',
            'Base step: Specify initial elements',
            'Recursive step: Rules for constructing new elements from existing ones'
          ]
        },
        {
          type: 'example',
          title: 'Example: Set S defined by',
          content: [
            "1. Base step\n3 ∈ S.",
            "2. Recursive step\nNếu x, y ∈ S thì x + y ∈ S. Chỉ các phần tử sinh từ các quy tắc này thuộc S.",
            "3. Kết quả\nS = {3, 6, 9, 12, …} = {3k ∣ k ≥ 1}.\nCộng hai bội dương của 3 vẫn là bội dương của 3; cộng thêm 3 liên tiếp sinh được mọi bội dương."
          ]
        },
        {
          type: 'example',
          title: 'Example: Positive integers not divisible by 3',
          content: [
            "1. Base step\n1, 2 ∈ S.",
            "2. Recursive step\nNếu n ∈ S thì n + 3 ∈ S. Chỉ các phần tử sinh từ các quy tắc này thuộc S.",
            "3. Kết quả\nS = {1, 2, 4, 5, 7, 8, 10, 11, …}.\nTừ 1 sinh các số dư 1 khi chia 3; từ 2 sinh các số dư 2 khi chia 3."
          ]
        },
        {
          type: 'example',
          title: 'Example: Full Binary Trees',
          content: [
            "Base step — Trường hợp cơ sở\nMột đỉnh đơn lẻ là một cây nhị phân đầy đủ.",
            "Recursive step — Bước đệ quy\nVới hai cây nhị phân đầy đủ T₁ và T₂, tạo cây T = T₁·T₂ bằng cách thêm gốc mới r.\nT₁ là cây con trái; T₂ là cây con phải."
          ]
        },
        {
          type: 'example',
          title: 'Recursive Definitions for Binary Trees',
          content: [
            "(a) Leaves — Các lá của cây nhị phân đầy đủ\nBase: Cây chỉ có một đỉnh thì đỉnh đó là một lá.\nRecursive: Leaves(T₁·T₂) = Leaves(T₁) ∪ Leaves(T₂).",
            "(b) Height — Chiều cao của cây\nBase: h(cây một đỉnh) = 0.\nRecursive: h(T₁·T₂) = 1 + max(h(T₁), h(T₂))."
          ]
        },
        {
          type: 'theorem',
          title: 'Structural Induction',
          content: [
            'Để chứng minh tính chất P cho mọi phần tử của một tập được định nghĩa đệ quy:',
            '1. Base step: Chứng minh P đúng với các phần tử cơ sở.',
            '2. Recursive step: Giả sử P đúng với các phần tử dùng để xây dựng phần tử mới; chứng minh P cũng đúng với phần tử mới.'
          ]
        },
        {
          type: 'example',
          title: 'Example: Prove n(T) = 2ℓ(T) − 1',
          content: [
            "Mục tiêu: n(T) = 2ℓ(T) − 1\nn(T): số đỉnh; ℓ(T): số lá. Ký hiệu ℓ là chữ “l”, không phải số 1.",
            "1. Base step — Cây một đỉnh\nn(T) = 1, ℓ(T) = 1.\n2ℓ(T) − 1 = 2 × 1 − 1 = 1 = n(T).",
            "2. Giả thiết quy nạp\nn(T₁) = 2ℓ(T₁) − 1.\nn(T₂) = 2ℓ(T₂) − 1.",
            "3. Ghép cây T = T₁·T₂\nn(T) = n(T₁) + n(T₂) + 1 (thêm một gốc mới).\nℓ(T) = ℓ(T₁) + ℓ(T₂).",
            "4. Thay giả thiết và kết luận\nn(T) = [2ℓ(T₁) − 1] + [2ℓ(T₂) − 1] + 1\n= 2[ℓ(T₁) + ℓ(T₂)] − 1\n= 2ℓ(T) − 1."
          ]
        },
        {
          type: 'example',
          title: 'Example: Prove n(T) ≤ 2^(h(T)+1) - 1',
          content: [
            "Mục tiêu: n(T) ≤ 2^(h(T)+1) − 1\nn(T): số đỉnh; h(T): chiều cao.",
            "1. Base step — Cây một đỉnh\nn(T) = 1, h(T) = 0.\n1 ≤ 2¹ − 1 = 1.",
            "2. Giả thiết quy nạp\nBất đẳng thức đúng cho cả hai cây con T₁ và T₂.",
            "3. Ghép cây T = T₁·T₂\nĐặt H = max(h(T₁), h(T₂)), suy ra h(T) = H + 1.\nn(T) = n(T₁) + n(T₂) + 1\n≤ [2^(h(T₁)+1) − 1] + [2^(h(T₂)+1) − 1] + 1\n≤ 2 × 2^(H+1) − 1\n= 2^(h(T)+1) − 1."
          ]
        }
      ]
    },
    {
      id: 'recursive-algorithms',
      title: 'Recursive Algorithms (Thuật toán Đệ quy)',
      content: [
        {
          type: 'text',
          content: 'A recursive algorithm solves a problem by reducing it to smaller instances of the same problem.'
        },
        {
          type: 'example',
          title: 'Example 1: Computing 5ⁿ',
          content: 'Procedure power(n: non-negative integer)\n  if n = 0 then\n    return 1\n  else\n    return power(n-1) × 5\n\nBase: n = 0 → trả về 1.\nRecursive: power(n) = 5 × power(n−1); mỗi lần gọi giảm n đi 1.'
        },
        {
          type: 'example',
          title: 'Example 2: Computing n!',
          content: 'Procedure factorial(n: non-negative integer)\n  if n = 0 then\n    return 1\n  else\n    return n × factorial(n-1)\n\nBase: 0! = 1.\nRecursive: n! = n × (n−1)!; mỗi lần gọi giảm n đi 1.'
        },
        {
          type: 'example',
          title: 'Example 3: GCD (Greatest Common Divisor)',
          content: 'Procedure gcd(a, b: non-negative integers)\n  if b = 0 then\n    return a\n  else\n    return gcd(b, a mod b)\n\nBase: b = 0 → trả về a.\nRecursive: gcd(a,b) = gcd(b, a mod b). Số dư nhỏ hơn b nên thuật toán tiến đến điều kiện dừng.\n\nBased on Euclidean algorithm: gcd(a,b) = gcd(b, a mod b)'
        },
        {
          type: 'example',
          title: 'Example 4: Linear Search (Recursive)',
          content: 'Procedure linear_search(x, list, i, n)\n  if i > n then\n    return -1  // not found\n  else if list[i] = x then\n    return i   // found at position i\n  else\n    return linear_search(x, list, i+1, n)\n\nBase: i > n → không tìm thấy; list[i] = x → trả về vị trí i.\nRecursive: Chuyển sang i+1 để tìm trong phần danh sách còn lại.'
        },
        {
          type: 'example',
          title: 'Example 5: Binary Search (Recursive)',
          content: 'Procedure binary_search(x, list, left, right)\n  if left > right then\n    return -1  // not found\n  else\n    mid := ⌊(left + right)/2⌋\n    if x = list[mid] then\n      return mid\n    else if x < list[mid] then\n      return binary_search(x, list, left, mid-1)\n    else\n      return binary_search(x, list, mid+1, right)\n\nĐiều kiện: Danh sách đã sắp xếp tăng dần.\nBase: left > right → không tìm thấy; x = list[mid] → trả về mid.\nRecursive: Chỉ tìm trong nửa trái hoặc nửa phải phù hợp.'
        },
        {
          type: 'theorem',
          title: 'Recursion vs Iteration',
          content: 'Recursive and iterative algorithms can often solve the same problem, but with different efficiency.'
        },
        {
          type: 'table',
          title: 'Fibonacci: Recursive vs Iterative',
          content: {
            headers: ['Approach', 'Algorithm', 'Complexity'],
            rows: [
              ['Recursive', 'Fib(n) = Fib(n-1) + Fib(n-2)', 'O(2ⁿ) - Exponential!'],
              ['Iterative', 'Loop from 1 to n-1', 'O(n) - Linear']
            ]
          }
        },
        {
          type: 'example',
          title: 'Iterative Fibonacci',
          content: 'Procedure iterative_fib(n)\n  if n = 0 then return 0\n  else\n    x := 0\n    y := 1\n    for i := 1 to n-1 do\n      z := x + y\n      x := y\n      y := z\n    return y\n\nKhởi tạo x = F₀, y = F₁. Mỗi vòng lặp cập nhật sang cặp số Fibonacci tiếp theo.\n\nComplexity: n-1 additions = O(n)'
        },
        {
          type: 'example',
          title: 'Recursive Fibonacci (Inefficient)',
          content: 'Procedure fib(n)\n  if n = 0 then return 0\n  else if n = 1 then return 1\n  else\n    return fib(n-1) + fib(n-2)\n\nBase: F₀ = 0, F₁ = 1.\nRecursive: Fₙ = Fₙ₋₁ + Fₙ₋₂; nhiều lời gọi tính lại cùng số hạng.\n\nComplexity: Exponential O(2ⁿ) due to repeated calculations'
        },
        {
          "type": "image",
          "title": "Cây lời gọi F₄ — Các phép tính bị lặp",
          "imageSrc": "/images/chapter4/recursion-tree.svg",
          "content": "Fₖ ký hiệu fib(k). Hai nút F₂ tô đỏ là cùng một bài toán bị tính lại. Với n lớn, số lời gọi tăng nhanh; ghi nhớ kết quả hoặc dùng vòng lặp sẽ tránh tính lặp."
        },
        {
          type: 'note',
          title: '⚠️ Warning',
          content: 'Recursive Fibonacci is elegant but extremely inefficient! It recalculates the same values many times. Use iteration or memoization for practical applications.'
        },
        {
          type: 'theorem',
          title: 'Merge Sort Algorithm',
          content: 'Merge sort is a divide-and-conquer recursive sorting algorithm.'
        },
        {
          type: 'example',
          title: 'Merge Sort Pseudocode',
          content: 'Procedure mergesort(L = a₁, a₂, ..., aₙ)\n  if n > 1 then\n    m := ⌊n/2⌋\n    L₁ := a₁, a₂, ..., aₘ\n    L₂ := aₘ₊₁, aₘ₊₂, ..., aₙ\n    L := merge(mergesort(L₁), mergesort(L₂))\n  return L\n\nBase: Danh sách có 0 hoặc 1 phần tử thì đã được sắp xếp.\nRecursive: Chia đôi → sắp xếp đệ quy từng nửa → trộn hai nửa đã sắp xếp.'
        },
        {
          type: 'theorem',
          title: 'Merge Sort Complexity',
          content: 'The number of comparisons needed to merge sort a list of n elements is O(n log n).'
        },
        {
          type: 'note',
          title: '🚀 Efficiency',
          content: 'Merge sort is much more efficient than simple sorting algorithms like bubble sort O(n²). It\'s one of the most practical sorting algorithms.'
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q4-1',
      question: 'Mathematical induction requires proving a base case and an inductive step.',
      answer: true,
      explanation: 'These are the two essential components of a proof by mathematical induction.'
    },
    {
      id: 'q4-2',
      question: 'In the inductive step, we assume P(k+1) is true and prove P(k) is true.',
      answer: false,
      explanation: 'Wrong direction! We assume P(k) is true and prove P(k+1) is true.'
    },
    {
      id: 'q4-3',
      question: 'Strong induction assumes only P(k) is true, just like regular induction.',
      answer: false,
      explanation: 'Strong induction assumes P(1), P(2), ..., P(k) are ALL true, not just P(k).'
    },
    {
      id: 'q4-4',
      question: 'The sum 1² + 2² + ... + n² equals n(n+1)(2n+1)/6.',
      answer: true,
      explanation: 'This is a standard summation formula that can be proven by induction.'
    },
    {
      id: 'q4-5',
      question: 'Every integer greater than 1 can be written as a product of primes.',
      answer: true,
      explanation: 'This is the Fundamental Theorem of Arithmetic, provable by strong induction.'
    },
    {
      id: 'q4-6',
      question: 'The Well-Ordering Property states that every set of integers has a least element.',
      answer: false,
      explanation: 'Only every NONEMPTY set of NON-NEGATIVE integers has a least element.'
    },
    {
      id: 'q4-7',
      question: 'The Fibonacci sequence is defined recursively as Fₙ = Fₙ₋₁ + Fₙ₋₂.',
      answer: true,
      explanation: 'Correct, with base cases F₀ = 0 and F₁ = 1.'
    },
    {
      id: 'q4-8',
      question: 'A recursive definition must have both a base case and a recursive step.',
      answer: true,
      explanation: 'Without a base case, recursion would never terminate. Without a recursive step, it wouldn\'t be recursive.'
    },
    {
      id: 'q4-9',
      question: 'Structural induction is used to prove properties of recursively defined structures.',
      answer: true,
      explanation: 'Structural induction follows the recursive definition of the structure.'
    },
    {
      id: 'q4-10',
      question: 'For a full binary tree T, n(T) = 2ℓ(T) − 1, where n = vertices and ℓ = leaves.',
      answer: true,
      explanation: 'This relationship can be proven by structural induction on binary trees.'
    },
    {
      id: 'q4-11',
      question: 'A recursive algorithm always has better time complexity than an iterative one.',
      answer: false,
      explanation: 'Not always! Recursive Fibonacci is O(2ⁿ) while iterative is O(n).'
    },
    {
      id: 'q4-12',
      question: 'The recursive Fibonacci algorithm is more efficient than the iterative version.',
      answer: false,
      explanation: 'Recursive Fibonacci is exponential O(2ⁿ), while iterative is linear O(n).'
    },
    {
      id: 'q4-13',
      question: 'Merge sort uses a divide-and-conquer recursive approach.',
      answer: true,
      explanation: 'Merge sort recursively divides the list in half, sorts each half, then merges.'
    },
    {
      id: 'q4-14',
      question: 'Merge sort has time complexity O(n log n).',
      answer: true,
      explanation: 'This makes merge sort much more efficient than O(n²) algorithms like bubble sort.'
    },
    {
      id: 'q4-15',
      question: 'Binary search can be implemented recursively.',
      answer: true,
      explanation: 'Binary search naturally lends itself to recursive implementation by dividing the search space.'
    },
    {
      id: 'q4-16',
      question: 'In strong induction, the base case is not necessary.',
      answer: false,
      explanation: 'The base case is still essential in strong induction to start the proof.'
    },
    {
      id: 'q4-17',
      question: 'The GCD algorithm gcd(a,b) = gcd(b, a mod b) is recursive.',
      answer: true,
      explanation: 'This is the Euclidean algorithm, which is naturally recursive.'
    },
    {
      id: 'q4-18',
      question: 'Every 2ⁿ × 2ⁿ checkerboard with one square removed can be tiled by triominoes.',
      answer: true,
      explanation: 'This can be proven by mathematical induction on n.'
    },
    {
      id: 'q4-19',
      question: 'For n > 4, we have 2ⁿ > n².',
      answer: true,
      explanation: 'This inequality can be proven by mathematical induction starting from n = 5.'
    },
    {
      id: 'q4-20',
      question: 'n³ - n is divisible by 6 for all positive integers n.',
      answer: true,
      explanation: 'This can be proven by mathematical induction.'
    }
  ]
};
