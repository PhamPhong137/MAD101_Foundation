import type { Chapter } from '../../types';

export const chapter10: Chapter = {
  id: 'chapter-10',
  number: 10,
  title: 'Trees',
  titleVi: 'Cây',
  description: 'Cấu trúc cây, duyệt cây, Huffman coding, và cây khung',
  icon: '🌳',
  color: 'from-emerald-500 to-green-500',
  topics: [
    {
      id: 'introduction-trees',
      title: 'Introduction to Trees',
      content: [
        {
          type: 'theorem',
          title: 'Definition',
          content: 'A tree is a connected undirected simple graph with no simple circuits.'
        },
        {
          type: 'theorem',
          title: 'Fundamental Theorem',
          content: [
            'An undirected graph is a tree if and only if between any two vertices there is a unique simple path.',
            'A tree with n vertices has n - 1 edges.'
          ]
        },
        {
          type: 'theorem',
          title: 'Rooted Tree',
          content: 'A rooted tree is a tree in which one vertex is designated as the root and every edge is directed away from the root.'
        },
        {
          type: 'theorem',
          title: 'Tree Terminology',
          content: [
            'Parent: vertex u is parent of v if there is edge from u to v',
            'Child: v is child of u',
            'Siblings: vertices with same parent',
            'Ancestors: vertices on path from root to vertex (excluding vertex itself)',
            'Descendants: vertices that have v as ancestor',
            'Leaf: vertex with no children',
            'Internal vertex: vertex with children',
            'Subtree: subgraph consisting of vertex and all its descendants'
          ]
        },
        {
          type: 'image',
          title: "Các thành phần của cây có gốc",
          imageSrc: '/images/chapter10/rooted-tree.svg',
          content: "A là gốc; B, C là con của A; D, E là anh em. D, E, F là lá. Mức 0: A; mức 1: B, C; mức 2: D, E, F."
        },
        {
          type: 'theorem',
          title: 'm-ary Tree',
          content: [
            'A rooted tree is an m-ary tree if each vertex has at most m children.',
            'Full m-ary tree: each internal vertex has exactly m children',
            'Binary tree: 2-ary tree'
          ]
        },
        {
          type: 'theorem',
          title: 'Full m-ary Tree Properties',
          content: [
            "Ký hiệu: n là tổng số đỉnh; i là số đỉnh trong; ℓ là số lá; m ≥ 2. Cây đầy đủ (full) có đúng m con ở mỗi đỉnh trong.",
            "n = mi + 1; số cạnh = n − 1 = mi.",
            "ℓ = (m−1)i + 1; i = (ℓ−1)/(m−1) = (n−1)/m.",
            "ℓ = [(m−1)n + 1]/m. Kiểm tra i là số nguyên không âm trước khi kết luận tồn tại."
          ]
        },
        {
          type: 'image',
          title: "Cây nhị phân đầy đủ — đếm đỉnh và lá",
          imageSrc: '/images/chapter10/full-binary.svg',
          content: "Mỗi đỉnh trong có đúng 2 con. Cây trái: i=1, n=3, ℓ=2. Cây phải: i=3, n=7, ℓ=4."
        },
        {
          type: 'example',
          title: 'Example 1: Full 4-ary Tree',
          content: [
            "Đề bài — Cây đầy đủ bậc 4 có thể có 80 lá không?",
            "1. Xác định dữ kiện\nm = 4, ℓ = 80.",
            "2. Tính số đỉnh trong\ni = (ℓ−1)/(m−1) = 79/3, không phải số nguyên.",
            "3. Kết luận\nKhông tồn tại cây như vậy. Với m = 4, số lá phải có dạng ℓ = 3i + 1."
          ]
        },
        {
          type: 'example',
          title: 'Example 2: Chain Letter',
          content: [
            "Mô hình — Mỗi người gửi cho đúng 4 người mới hoặc không gửi tiếp\nGiả sử có một người khởi đầu; mỗi người còn lại chỉ nhận một lần.\n100 người không gửi tiếp là 100 lá, không phải tổng số đỉnh.",
            "1. Tính số người gửi\nm = 4, ℓ = 100.\ni = (ℓ−1)/(m−1) = 99/3 = 33.",
            "2. Tính tổng số người\nn = i + ℓ = 33 + 100 = 133.\nKiểm tra: n = mi + 1 = 4 × 33 + 1 = 133.",
            "3. Kết luận\n33 người gửi tiếp; 133 người trong cây, tính cả người khởi đầu."
          ]
        },
        {
          type: 'theorem',
          title: 'Level and Height',
          content: [
            "Level (mức): số cạnh từ gốc tới đỉnh; gốc ở mức 0.",
            "Height h (chiều cao): mức lớn nhất của một đỉnh.",
            "Theo quy ước của chương, cây balanced có mọi lá ở mức h hoặc h−1. “Full” và “balanced” là hai điều kiện khác nhau."
          ]
        },
        {
          type: 'theorem',
          title: 'Bounds on Leaves',
          content: [
            "Với cây m-ary, m ≥ 2, chiều cao h và ℓ lá: ℓ ≤ mʰ.",
            "Suy ra h ≥ ⌈logₘ ℓ⌉.",
            "Nếu cây vừa full vừa balanced thì h = ⌈logₘ ℓ⌉. Chỉ balanced thôi chưa đủ."
          ]
        },
        {
          type: 'example',
          title: 'Example: Height Bounds',
          content: [
            "Đề bài — Cây full m-ary cao 4 có 100 lá: m có thể bằng bao nhiêu?",
            "1. Cận số lá\n100 ≤ m⁴ ⇒ m ≥ 4. Đây chỉ là điều kiện cần.",
            "2. Điều kiện nguyên\ni = 99/(m−1) phải là số nguyên.\nDo đó m−1 là ước dương của 99: 1, 3, 9, 11, 33, 99.\nKết hợp m ≥ 4: m ∈ {4, 10, 12, 34, 100}.",
            "3. Kiểm tra chiều cao đúng bằng 4\nMột đường từ gốc xuống mức 4 cần ít nhất 4 đỉnh trong ⇒ i ≥ 4.\nLoại m = 34 (i = 3) và m = 100 (i = 1).",
            "4. Kết luận\nm ∈ {4, 10, 12}, tương ứng i ∈ {33, 11, 9}.\nDựng một nhánh có 4 đỉnh trong rồi mở rộng các lá ở mức dưới 4 để đạt số đỉnh trong cần thiết; sức chứa của mỗi trường hợp đều đủ."
          ]
        }
      ]
    },
    {
      id: 'applications',
      title: 'Applications of Trees',
      content: [
        {
          type: 'theorem',
          title: 'Binary Search Trees',
          content: [
            'A binary search tree stores data in a binary tree where for each vertex v:',
            'All values in left subtree < value at v',
            'All values in right subtree > value at v',
            'Allows efficient searching, insertion, and deletion'
          ]
        },
        {
          type: 'image',
          title: "BST — Lần theo nhánh để tìm khóa",
          imageSrc: '/images/chapter10/bst.svg',
          content: "Tìm 6: so với 8 thì đi trái; so với 3 thì đi phải; gặp 6. Đường màu xanh có 2 cạnh và 3 đỉnh được xét."
        },
        {
          type: 'example',
          title: 'Example: Building BST',
          content: [
            "1. Thứ tự chèn\nmathematics, physics, geography, zoology, meteorology, geology, psychology, chemistry.",
            "2. Quy tắc\nSo sánh từ điển ở mỗi đỉnh: nhỏ hơn đi trái; lớn hơn đi phải.",
            "3. Tìm “meteorology”\nmathematics → physics → meteorology.\nCó 3 đỉnh được xét, tương ứng 2 cạnh đi qua.",
            "4. Số phép so sánh\nNếu mỗi lần xét một đỉnh tính là một phép so sánh khóa, tối đa h+1 cho tìm thành công.\nChi phí O(h): O(log₂ n) khi cân bằng; O(n) khi cây lệch."
          ]
        },
        {
          type: 'theorem',
          title: 'Minimum Comparisons',
          content: [
            "Trong mô hình mỗi phép so sánh khóa cho kết quả <, = hoặc >, một cây tìm kiếm cao h có nhiều nhất 2^(h+1) − 1 khóa.",
            "Với n khóa, số phép so sánh trong trường hợp xấu nhất ít nhất là ⌈log₂(n+1)⌉.",
            "Cây tìm kiếm được bố trí cân bằng có thể đạt cận này. Đây không phải số phép so sánh của mọi lần tìm."
          ]
        },
        {
          type: 'theorem',
          title: 'Decision Trees',
          content: [
            "Mỗi đỉnh trong là một phép thử; các nhánh là kết quả có thể; mỗi lá biểu diễn một kết luận.",
            "Chiều cao là số phép thử lớn nhất của chiến lược đang xét; tối ưu hóa chiến lược là giảm chiều cao này.",
            "Ví dụ 8 đồng xu, biết đồng giả nhẹ hơn: mỗi lần cân có 3 kết quả.\nCần ít nhất ⌈log₃ 8⌉ = 2 lần cân; chia 3–3–2 có thể đạt được."
          ]
        },
        {
          type: 'theorem',
          title: 'Sorting Complexity',
          content: [
            "Để sắp xếp n phần tử phân biệt bằng phép so sánh nhị phân, cần phân biệt n! thứ tự.",
            "Cận dưới trong trường hợp xấu nhất: ⌈log₂(n!)⌉ phép so sánh, tức Ω(n log n).",
            "Các thuật toán tối ưu như merge sort đạt O(n log n), nên độ phức tạp tối ưu là Θ(n log n)."
          ]
        },
        {
          type: 'theorem',
          title: 'Prefix Codes',
          content: [
            'Prefix codes: bit strings where no string is prefix of another',
            'Used to encode messages efficiently',
            'Binary trees can create prefix codes:',
            'Left edge = 0, right edge = 1',
            'Each leaf represents a character',
            'Path from root to leaf gives code for that character'
          ]
        },
        {
          type: 'image',
          title: "Đọc mã theo đường từ gốc đến lá",
          imageSrc: '/images/chapter10/prefix-code.svg',
          content: "Nhánh trái là 0; nhánh phải là 1. Mã A=0, B=10, C=11. Ký tự chỉ nằm ở lá nên không mã nào là tiền tố của mã khác."
        },
        {
          type: 'example',
          title: 'Example: Encoding "good morning"',
          content: [
            "1. Đếm ký tự\n“good morning” có 11 ký tự, tính cả dấu cách; có 8 ký tự phân biệt.",
            "2. Mã cố định\nCần log₂ 8 = 3 bit/ký tự ⇒ 11 × 3 = 33 bit.",
            "3. Mã biến độ dài\nHuffman cho 32 bit dữ liệu trong ví dụ này. Chưa tính chi phí lưu bảng mã hoặc cây."
          ]
        },
        {
          type: 'theorem',
          title: 'Huffman Coding Algorithm',
          content: [
            '1. List all distinct characters with their frequencies',
            '2. Consider each as a tree with one vertex (weight = frequency)',
            '3. Repeatedly combine two trees with minimum total weight',
            '4. Add new root, assign sum as weight',
            '5. Continue until single tree remains',
            '6. Assign 0 to left edges, 1 to right edges'
          ]
        },
        {
          type: 'example',
          title: 'Example: Huffman for "good morning"',
          content: [
            "1. Tần suất\no: 3; g: 2; d, m, r, n, i và dấu cách: mỗi ký tự 1 lần.",
            "2. Ghép hai trọng số nhỏ nhất ở mỗi bước\n1+1=2; 1+1=2; 1+1=2; 2+2=4; 2+2=4; 3+4=7; 4+7=11.",
            "3. Một bảng mã hợp lệ\ng = 110; o = 10; d = 1110; m = 1111; r = 000; n = 001; i = 010; dấu cách = 011.",
            "4. Tổng độ dài\nΣ tần suất × độ dài mã = 32 bit.\nTrung bình = 32/11 ≈ 2,91 bit/ký tự, so với 3 bit/ký tự của mã cố định.\nKhi bằng trọng số, cách phá hòa có thể làm bảng mã khác đi nhưng vẫn tối ưu."
          ]
        },
        {
          type: 'example',
          title: 'Example 2: Huffman Coding',
          content: [
            "1. Tần suất\nA: 0,08; B: 0,10; C: 0,12; D: 0,15; E: 0,20; F: 0,35.",
            "2. Ghép đúng hai trọng số nhỏ nhất còn lại\nA+B = 0,18; C+D = 0,27.\n0,18 + E = 0,38; 0,27 + F = 0,62.\n0,38 + 0,62 = 1.",
            "3. Một bảng mã\nA = 000; B = 001; E = 01.\nC = 100; D = 101; F = 11.",
            "4. Độ dài trung bình\n(0,08+0,10+0,12+0,15) × 3 + (0,20+0,35) × 2\n= 2,45 bit/ký tự, so với 3 bit/ký tự của mã cố định."
          ]
        },
        {
          type: 'image',
          title: 'Cây Huffman — Đọc mã từ gốc tới lá',
          imageSrc: '/images/chapter10/huffman-example2.svg',
          content: 'Mỗi nút trong ghi tổng trọng số của hai nút con. Đi trái ghi 0, đi phải ghi 1. Ví dụ: tới A theo ba nhánh trái → 000; tới E theo trái rồi phải → 01; tới F theo hai nhánh phải → 11. Các mã trong hình khớp bảng mã ở lời giải. Bấm phóng to để xem rõ toàn bộ cây.'
        }
      ]
    },
    {
      id: 'tree-traversal',
      title: 'Tree Traversal',
      content: [
        {
          type: 'text',
          content: 'Tree traversal: systematic way to visit all vertices of a tree.'
        },
        {
          type: 'theorem',
          title: 'Preorder Traversal',
          content: [
            '1. Visit the root',
            '2. Traverse each subtree T₁, T₂, ..., Tₙ in preorder',
            'Used for: prefix notation, copying tree structure'
          ]
        },
        {
          type: 'theorem',
          title: 'Inorder Traversal (Binary Trees)',
          content: [
            '1. Traverse left subtree T₁ in inorder',
            '2. Visit the root',
            '3. Traverse right subtree T₂ in inorder',
            'Used for: infix notation, getting sorted order from BST'
          ]
        },
        {
          type: 'theorem',
          title: 'Postorder Traversal',
          content: [
            '1. Traverse each subtree T₁, T₂, ..., Tₙ in postorder',
            '2. Visit the root',
            'Used for: postfix notation, deleting tree, evaluating expressions'
          ]
        },
        {
          type: 'image',
          title: "Preorder, inorder và postorder trên cùng một cây",
          imageSrc: '/images/chapter10/traversal.svg',
          content: "Preorder: gốc → trái → phải. Inorder: trái → gốc → phải. Postorder: trái → phải → gốc. F là con phải của C; thứ tự các con ảnh hưởng kết quả."
        },
        {
          type: 'theorem',
          title: 'Infix, Prefix, and Postfix Notation',
          content: [
            "Biểu thức gốc (infix)\n((x + y) ↑ 2) + ((x − 4) / 3). Dấu ↑ là phép lũy thừa.",
            "Prefix — Toán tử trước toán hạng\n+ ↑ + x y 2 / − x 4 3",
            "Postfix — Toán tử sau toán hạng\nx y + 2 ↑ x 4 − 3 / +",
            "Infix cần ngoặc để giữ đúng cấu trúc; prefix/postfix không cần ngoặc khi số toán hạng của mỗi toán tử đã biết."
          ]
        },
        {
          type: 'image',
          title: "Cây biểu thức — (a+b) × c",
          imageSrc: '/images/chapter10/expression-tree.svg',
          content: "Đỉnh trong là toán tử, lá là toán hạng. Preorder cho * + a b c; postorder cho a b + c *. Hình dùng biểu thức ngắn để làm rõ quy tắc."
        },
        {
          type: 'example',
          title: 'Evaluating Postfix',
          content: [
            "Biểu thức\n7 2 3 * − 4 ↑ 9 3 / +",
            "1. Đọc từ trái sang phải\nGặp số: đẩy vào stack. Gặp toán tử: lấy toán hạng phải ra trước, rồi toán hạng trái.",
            "2. Các phép tính theo thứ tự\n2 × 3 = 6 → 7 − 6 = 1.\n1 ↑ 4 = 1; 9 / 3 = 3.\n1 + 3 = 4.",
            "3. Kết quả\n4."
          ]
        },
        {
          type: 'example',
          title: 'Evaluating Prefix',
          content: [
            "Biểu thức\n+ − * 2 3 5 / ↑ 2 3 4",
            "1. Đọc từ phải sang trái\nGặp số: đẩy vào stack. Gặp toán tử: lấy toán hạng trái ra trước, rồi toán hạng phải.",
            "2. Tính hai nhánh\nNhánh trái: (2 × 3) − 5 = 1.\nNhánh phải: (2 ↑ 3) / 4 = 2.",
            "3. Kết quả\n1 + 2 = 3."
          ]
        },
        {
          type: 'note',
          title: '💡 Advantages of Prefix/Postfix',
          content: [
            'No parentheses needed!',
            'No ambiguity about order of operations',
            'Easy to evaluate using a stack',
            'Used in calculators and compilers'
          ]
        }
      ]
    },
    {
      id: 'spanning-trees',
      title: 'Spanning Trees',
      content: [
        {
          type: 'theorem',
          title: 'Definition',
          content: [
            'A spanning tree of a connected graph G is a subgraph that:',
            'Is a tree',
            'Contains all vertices of G',
            'Every connected graph has a spanning tree'
          ]
        },
        {
          type: 'theorem',
          title: 'Finding Spanning Trees',
          content: [
            'Depth-First Search (DFS): Explore as far as possible along each branch before backtracking',
            'Breadth-First Search (BFS): Explore all neighbors at current depth before moving to next depth'
          ]
        },
        {
          "type": "image",
          "title": "DFS và BFS — Cùng đồ thị, khác thứ tự khám phá",
          "imageSrc": "/images/chapter10/dfs-bfs.svg",
          "content": "Bắt đầu A, xét các đỉnh kề theo thứ tự chữ cái. DFS: A→B→D→E→C; BFS: A→B→C→D→E. Cạnh xanh là cạnh cây tìm kiếm, cạnh xám là cạnh không được chọn vào cây. Thứ tự này là thứ tự thăm đỉnh, không phải một đường đi liên tục của BFS."
        },
        {
          type: 'note',
          title: 'Applications',
          content: [
            'Network design: minimum cable to connect all nodes',
            'Circuit design: connecting components',
            'Clustering algorithms',
            'Maze generation'
          ]
        }
      ]
    },
    {
      id: 'minimum-spanning-trees',
      title: 'Minimum Spanning Trees',
      content: [
        {
          type: 'theorem',
          title: 'Definition',
          content: 'In a weighted graph, a minimum spanning tree (MST) is a spanning tree with minimum total edge weight.'
        },
        {
          type: 'theorem',
          title: 'Prim\'s Algorithm',
          content: [
            '1. Start with any vertex',
            '2. Repeatedly add the minimum-weight edge that connects a vertex in the tree to a vertex outside',
            '3. Continue until all vertices are included',
            'Greedy algorithm: makes locally optimal choice at each step'
          ]
        },
        {
          type: 'theorem',
          title: 'Kruskal\'s Algorithm',
          content: [
            '1. Sort all edges by weight (ascending)',
            '2. Add edges one by one to spanning tree',
            '3. Skip edge if it creates a cycle',
            '4. Stop when n-1 edges added (n = number of vertices)',
            'Also greedy: always picks minimum weight edge that doesn\'t create cycle'
          ]
        },
        {
          type: 'image',
          title: "Cây khung nhỏ nhất — Chọn cạnh mà không tạo chu trình",
          imageSrc: '/images/chapter10/mst.svg',
          content: "Cạnh xanh AB, BD, CE, BC nối đủ 5 đỉnh bằng 4 cạnh, tổng trọng số 9. Cạnh xám thuộc đồ thị gốc nhưng không được chọn."
        },
        {
          type: 'example',
          title: 'Ví dụ — Prim và Kruskal trên hình',
          content: [
            'Prim — Bắt đầu tại A\nChọn AB(1), rồi BD(2).\nAD(3) không nối ra đỉnh mới nên không chọn.\nChọn BC(4), rồi CE(2). Tổng = 9.',
            'Kruskal — Xét cạnh theo trọng số tăng dần\nChọn AB(1), BD(2), CE(2).\nBỏ AD(3) vì tạo chu trình A–B–D–A.\nChọn BC(4) để nối hai thành phần; đủ 4 cạnh thì dừng.',
            'Phân biệt\nCây khung nối đủ đỉnh và không có chu trình.\nMST còn phải có tổng trọng số nhỏ nhất; không phải cây đường đi ngắn nhất từ một nguồn.'
          ]
        },
        {
          type: 'note',
          title: '💡 Comparison',
          content: [
            'Prim\'s: Good for dense graphs, grows tree from one vertex',
            'Kruskal\'s: Good for sparse graphs, builds forest that merges into tree',
            'Both produce MST (may be different if multiple MSTs exist)',
            'Both have complexity O(E log V) with good data structures'
          ]
        },
        {
          type: 'example',
          title: 'Applications of MST',
          content: [
            'Network design: minimize cable length',
            'Road networks: minimize construction cost',
            'Clustering: group similar data points',
            'Approximation algorithms: traveling salesman problem',
            'Image segmentation',
            'Circuit design'
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q10-1',
      question: 'A tree with n vertices has exactly n-1 edges.',
      answer: true,
      explanation: 'This is a fundamental property of trees.'
    },
    {
      id: 'q10-2',
      question: 'Between any two vertices in a tree, there are multiple simple paths.',
      answer: false,
      explanation: 'There is exactly ONE unique simple path between any two vertices in a tree.'
    },
    {
      id: 'q10-3',
      question: 'In a full m-ary tree with i internal vertices, the total number of vertices is n = mi + 1.',
      answer: true,
      explanation: 'Each internal vertex has exactly m children, plus the root.'
    },
    {
      id: 'q10-4',
      question: 'A binary search tree allows searching in O(log n) time in the worst case.',
      answer: false,
      explanation: 'BST worst case is O(n) if tree is unbalanced. Balanced BST gives O(log n).'
    },
    {
      id: 'q10-5',
      question: 'Huffman coding assigns shorter codes to more frequent characters.',
      answer: true,
      explanation: 'This is the key principle of Huffman coding for optimal compression.'
    },
    {
      id: 'q10-6',
      question: 'Preorder traversal visits the root before its children.',
      answer: true,
      explanation: 'Preorder: root first, then subtrees.'
    },
    {
      id: 'q10-7',
      question: 'Inorder traversal of a binary search tree gives elements in sorted order.',
      answer: true,
      explanation: 'This is a key property of BST inorder traversal.'
    },
    {
      id: 'q10-8',
      question: 'Postfix notation requires parentheses to avoid ambiguity.',
      answer: false,
      explanation: 'Postfix (and prefix) notation never needs parentheses!'
    },
    {
      id: 'q10-9',
      question: 'Every connected graph has at least one spanning tree.',
      answer: true,
      explanation: 'Every connected graph has a spanning tree (possibly multiple).'
    },
    {
      id: 'q10-10',
      question: 'Prim\'s and Kruskal\'s algorithms always produce the same minimum spanning tree.',
      answer: false,
      explanation: 'They both produce an MST, but it may be different if multiple MSTs exist.'
    },
    {
      id: 'q10-11',
      question: 'Every comparison-based sorting algorithm has a worst-case lower bound of Ω(n log n) comparisons.',
      answer: true,
      explanation: 'For n distinct items, a binary decision tree needs at least n! leaves, giving a worst-case lower bound of ⌈log₂(n!)⌉ = Ω(n log n).'
    },
    {
      id: 'q10-12',
      question: 'In a full and balanced m-ary tree (m ≥ 2) with ℓ leaves, the height is exactly ⌈logₘ ℓ⌉.',
      answer: true,
      explanation: 'Full and balanced together imply m^(h−1) < ℓ ≤ m^h for h ≥ 1; the single-root case has h = 0. Balanced alone is insufficient.'
    },
    {
      id: 'q10-13',
      question: 'Prefix codes ensure that no code is a prefix of another code.',
      answer: true,
      explanation: 'This property allows unambiguous decoding.'
    },
    {
      id: 'q10-14',
      question: 'A full 4-ary tree can have 80 leaves.',
      answer: false,
      explanation: 'For full m-ary tree: l = [(m-1)n+1]/m. With m=4, l=80 gives non-integer n.'
    },
    {
      id: 'q10-15',
      question: 'Kruskal\'s algorithm sorts edges by weight before building the MST.',
      answer: true,
      explanation: 'Kruskal\'s algorithm starts by sorting all edges in ascending order of weight.'
    }
  ]
};
