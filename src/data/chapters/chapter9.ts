import type { Chapter } from '../../types';

export const chapter9: Chapter = {
  id: 'chapter-9',
  number: 9,
  title: 'Graphs',
  titleVi: 'Đồ thị',
  description: 'Lý thuyết đồ thị, Euler, Hamilton paths, và thuật toán đường đi ngắn nhất',
  icon: '🔗',
  color: 'from-indigo-500 to-purple-500',
  topics: [
    {
      id: 'graphs-models',
      title: 'Graphs and Graph Models',
      content: [
        {
          type: 'theorem',
          title: 'Definition',
          content: 'A graph G = (V, E) consists of V, a non-empty set of vertices (or nodes), and E, a set of edges. Each edge has one or two vertices associated with it, called endpoints.'
        },
        {
          type: 'theorem',
          title: 'Graph Classification',
          content: [
            'Undirected graphs: Simple graphs, Multigraphs, Pseudographs',
            'Directed graphs: Simple directed graphs, Directed multigraphs'
          ]
        },
        {
          type: 'theorem',
          title: 'Simple Graph',
          content: 'For any two vertices there is at most one edge connecting them, and there are no loops.'
        },
        {
          type: 'theorem',
          title: 'Multigraph',
          content: 'There are possibly multiple edges between vertices, but no loops.'
        },
        {
          type: 'theorem',
          title: 'Pseudograph',
          content: 'There are possibly multiple edges and loops.'
        }
      ]
    },
    {
      id: 'terminology',
      title: 'Graph Terminology and Special Types',
      content: [
        {
          type: 'theorem',
          title: 'Basic Terminology (Undirected)',
          content: [
            'Adjacent vertices: Two vertices connected by an edge',
            'Incident: An edge is incident with its endpoints',
            'Degree of vertex v: deg(v) = number of edges incident with v (loop counts twice)'
          ]
        },
        {
          type: 'image',
          title: "Phân biệt ba loại đồ thị",
          imageSrc: '/images/chapter9/graph-types.svg',
          content: "Đồ thị đơn không có cạnh song song hay khuyên; multigraph cho phép cạnh song song; pseudograph cho phép cả khuyên."
        },
        {
          type: 'theorem',
          title: 'Handshaking Theorem (Undirected)',
          content: [
            'In an undirected graph G with e edges: Σ deg(v) = 2e',
            'Therefore, the number of vertices of odd degree is even.'
          ]
        },
        {
          type: 'example',
          title: 'Example: Degree Sequences',
          content: [
            "Mục tiêu — Đồ thị đơn có 5 đỉnh\nKiểm tra tổng bậc chẵn là điều kiện cần; sau đó phải kiểm tra có dựng được đồ thị hay không.",
            "(a) 1, 2, 3, 3, 4 — Không tồn tại\nTổng bậc = 13 là số lẻ, trái định lý bắt tay.",
            "(b) 1, 2, 3, 3, 3 — Có tồn tại\nGán bậc A=3, B=3, C=3, D=2, E=1.\nChọn các cạnh AB, AC, AD, BC, BD, CE.\nTổng bậc = 12 = 2 × 6 cạnh.",
            "(c) 1, 2, 3, 4, 4 — Không tồn tại\nHai đỉnh bậc 4 phải nối với mọi đỉnh còn lại.\nMỗi đỉnh còn lại vì thế có bậc ít nhất 2, mâu thuẫn với đỉnh bậc 1."
          ]
        },
        {
          type: 'theorem',
          title: 'Directed Graph Terminology',
          content: [
            'In-degree deg⁻(v): number of edges with v as terminal vertex',
            'Out-degree deg⁺(v): number of edges with v as initial vertex',
            'Handshaking: Σ deg⁺(v) = Σ deg⁻(v) = |E|'
          ]
        },
        {
          type: 'theorem',
          title: 'Complete Graph Kₙ',
          content: [
            'n vertices, every pair of distinct vertices connected by exactly one edge.',
            'Number of edges: n(n-1)/2',
            'Each vertex has degree n-1'
          ]
        },
        {
          type: 'theorem',
          title: 'Cycle Cₙ (n ≥ 3)',
          content: [
            'n vertices v₁, v₂, ..., vₙ and edges v₁v₂, v₂v₃, ..., vₙ₋₁vₙ, vₙv₁',
            'Number of edges: n',
            'Each vertex has degree 2'
          ]
        },
        {
          type: 'theorem',
          title: 'Wheel Wₙ (n ≥ 3)',
          content: [
            'Add one vertex to Cₙ and connect it to all other vertices.',
            'Number of vertices: n + 1',
            'Number of edges: 2n',
            'Center vertex has degree n, others have degree 3'
          ]
        },
        {
          type: 'image',
          title: "K₄, C₄ và W₄",
          imageSrc: '/images/chapter9/special-graphs.svg',
          content: "So sánh cùng bốn đỉnh ngoài: K₄ nối mọi cặp; C₄ chỉ nối thành vòng; W₄ thêm tâm và các cạnh nan hoa."
        },
        {
          type: 'theorem',
          title: 'n-Cube Qₙ (n ≥ 1)',
          content: [
            '2ⁿ vertices represented by bit strings of length n. Two vertices connected if their bit strings differ in exactly one position.',
            'Number of edges: n·2ⁿ⁻¹',
            'Each vertex has degree n'
          ]
        },
        {
          type: 'image',
          title: "Q₃ — Đồ thị khối lập phương",
          imageSrc: '/images/chapter9/cube.svg',
          content: "Mỗi đỉnh là một chuỗi 3 bit. Hai đỉnh kề nhau khi khác đúng một bit; có 8 đỉnh, 12 cạnh và mỗi đỉnh bậc 3."
        },
        {
          type: 'theorem',
          title: 'Bipartite Graph',
          content: 'A simple graph G is bipartite if vertex set can be divided into two disjoint subsets V₁ and V₂ such that each edge connects a vertex from V₁ to a vertex from V₂.'
        },
        {
          type: 'theorem',
          title: 'Complete Bipartite Graph Kₘ,ₙ',
          content: [
            'Vertex set divided into subsets of m and n vertices. Two vertices connected if and only if they are in different subsets.',
            'Number of edges: m × n'
          ]
        },
        {
          type: 'image',
          title: "K₂,₃ — Hai tập đỉnh tách biệt",
          imageSrc: '/images/chapter9/bipartite.svg',
          content: "Mỗi đỉnh bên trái nối với mọi đỉnh bên phải; không nối trong cùng nhóm. Tổng cộng 5 đỉnh và 6 cạnh."
        },
        {
          type: 'note',
          title: 'Which special graphs are bipartite?',
          content: [
            'Kₙ: Only K₁ and K₂',
            'Cₙ: Yes if n is even',
            'Wₙ: No (contains odd cycles)',
            'Qₙ: Yes (always bipartite)'
          ]
        }
      ]
    },
    {
      id: 'representation',
      title: 'Representing Graphs and Isomorphism',
      content: [
        {
          type: 'theorem',
          title: 'Adjacency Matrix (Undirected)',
          content: [
            'For graph G with vertices v₁, v₂, ..., vₙ, adjacency matrix A = [aᵢⱼ] where:',
            'aᵢⱼ = number of edges connecting vᵢ and vⱼ',
            'For simple graphs: aᵢⱼ ∈ {0, 1}',
            'Matrix is symmetric: aᵢⱼ = aⱼᵢ'
          ]
        },
        {
          type: 'image',
          title: "Đọc ma trận kề từ hình",
          imageSrc: '/images/chapter9/adjacency.svg',
          content: "Theo thứ tự A, B, C: có cạnh AB và BC nên các ô tương ứng bằng 1. Ma trận đối xứng vì đồ thị vô hướng."
        },
        {
          type: 'theorem',
          title: 'Adjacency Matrix (Directed)',
          content: [
            'For directed graph G with vertices v₁, v₂, ..., vₙ:',
            'aᵢⱼ = number of edges from vᵢ to vⱼ',
            'Matrix may not be symmetric'
          ]
        },
        {
          type: 'theorem',
          title: 'Incidence Matrix',
          content: [
            "For an undirected loopless graph with n vertices and m edges, the incidence matrix M has size n × m.",
            "mᵢⱼ = 1 if vertex vᵢ is an endpoint of edge eⱼ; otherwise mᵢⱼ = 0.",
            "Mỗi cột có đúng hai số 1. Đồ thị có khuyên hoặc có hướng cần quy ước riêng."
          ]
        },
        {
          type: 'theorem',
          title: 'Graph Isomorphism',
          content: [
            'Two graphs G and H are isomorphic if there exists a bijection f: V(G) → V(H) such that:',
            'u and v are adjacent in G ⟺ f(u) and f(v) are adjacent in H'
          ]
        },
        {
          "type": "image",
          "title": "Đẳng cấu — Đổi hình vẽ, giữ quan hệ kề",
          "imageSrc": "/images/chapter9/isomorphism.svg",
          "content": "Ánh xạ A↔1, B↔2, C↔3, D↔4 giữ mọi cạnh: AB↔12, BC↔23, CD↔34, DA↔41. Cần chỉ ra ánh xạ bảo toàn quan hệ kề, không chỉ đếm đỉnh và cạnh."
        },
        {
          type: 'theorem',
          title: 'Graph Invariants',
          content: [
            'Properties preserved under isomorphism:',
            'Number of vertices',
            'Number of edges',
            'Degree sequence',
            'Existence of circuits/paths of certain lengths',
            'Connectivity properties'
          ]
        },
        {
          type: 'note',
          title: '⚠️ Important',
          content: 'Having the same invariants is necessary but NOT sufficient for isomorphism! Two graphs can have same invariants but not be isomorphic.'
        }
      ]
    },
    {
      id: 'connectivity',
      title: 'Connectivity',
      content: [
        {
          type: 'theorem',
          title: 'Path and Circuit',
          content: [
            'Path of length n from u to v: sequence of edges x₀x₁, x₁x₂, ..., xₙ₋₁xₙ where x₀ = u, xₙ = v',
            'Circuit: path that starts and ends at same vertex (length > 0)',
            'Theo quy ước của chương: simple path/circuit không lặp cạnh (trail). Một số tài liệu dùng “simple path” cho đường không lặp đỉnh; cần phân biệt khi đếm bằng ma trận'
          ]
        },
        {
          type: 'theorem',
          title: 'Connected Graph (Undirected)',
          content: 'An undirected graph is connected if there is a path between every pair of distinct vertices.'
        },
        {
          type: 'theorem',
          title: 'Connected Component',
          content: 'A connected component is a maximal connected subgraph.'
        },
        {
          type: 'theorem',
          title: 'Cut Vertex and Cut Edge',
          content: [
            'Cut vertex (articulation point): Removing it (and incident edges) increases number of connected components',
            'Cut edge (bridge): Removing it increases number of connected components'
          ]
        },
        {
          type: 'image',
          title: "Nhận biết đỉnh cắt và cầu",
          imageSrc: '/images/chapter9/bridge.svg',
          content: "Bỏ cạnh C–D làm đồ thị tách thành hai thành phần. Bỏ C hoặc D cũng làm tăng số thành phần liên thông."
        },
        {
          type: 'theorem',
          title: 'Strongly Connected (Directed)',
          content: 'A directed graph is strongly connected if for all pairs of vertices u and v, there is a path from u to v AND from v to u.'
        },
        {
          type: 'theorem',
          title: 'Weakly Connected (Directed)',
          content: 'A directed graph is weakly connected if the underlying undirected graph is connected.'
        },
        {
          "type": "image",
          "title": "Liên thông mạnh và liên thông yếu",
          "imageSrc": "/images/chapter9/directed-connectivity.svg",
          "content": "Trái: từ mọi đỉnh đều đi theo mũi tên đến mọi đỉnh khác. Phải: bỏ hướng thì đồ thị liên thông, nhưng từ B không có đường đi về A nên chỉ liên thông yếu."
        },
        {
          type: 'theorem',
          title: 'Counting Paths',
          content: [
            "Let A be the adjacency matrix. The entry (i,j) of Aʳ counts walks of length r from vᵢ to vⱼ.",
            "Walk cho phép lặp đỉnh và cạnh; đây không phải công thức đếm đường đi không lặp đỉnh.",
            "Ví dụ A–B–C: có 2 walk độ dài 2 từ B về B: B–A–B và B–C–B."
          ]
        }
      ]
    },
    {
      id: 'euler-hamilton',
      title: 'Euler and Hamilton Paths',
      content: [
        {
          type: 'text',
          content: 'The Seven Bridges of Königsberg: Is it possible to walk through the city crossing each bridge exactly once and return to starting point?'
        },
        {
          type: 'theorem',
          title: 'Euler Circuit and Path',
          content: [
            'Euler circuit: A simple circuit containing all edges',
            'Euler path: A simple path containing all edges'
          ]
        },
        {
          type: 'theorem',
          title: 'Euler Circuit Existence (Undirected)',
          content: 'A connected multigraph has an Euler circuit if and only if every vertex has even degree.'
        },
        {
          type: 'theorem',
          title: 'Euler Path Existence (Undirected)',
          content: 'A connected multigraph has an Euler path (but not circuit) if and only if it has exactly two vertices of odd degree.'
        },
        {
          type: 'example',
          title: 'Seven Bridges Problem',
          content: 'The graph has 4 vertices with degrees 3, 3, 3, 5 (all odd). Since more than 2 vertices have odd degree, there is NO Euler path or circuit. Answer: NO ✗'
        },
        {
          type: 'image',
          title: 'Seven Bridges — 4 vùng đất, 7 cây cầu',
          imageSrc: '/images/chapter9/seven-bridges.svg',
          content: 'Mỗi đỉnh A, B, C, D biểu diễn một vùng đất; mỗi cạnh là một cây cầu. AB và AC có hai cầu song song; AD, BD, CD có một cầu. Bậc A = 5; bậc B = C = D = 3. Cả 4 đỉnh đều bậc lẻ, nên không có đường đi Euler, kể cả khi không yêu cầu quay về điểm đầu.'
        },
        {
          type: 'theorem',
          title: 'Hamilton Circuit and Path',
          content: [
            "Hamilton path: visits every vertex exactly once.",
            "Hamilton circuit: visits every vertex exactly once and returns to the starting vertex. Đỉnh đầu chỉ lặp lại ở bước kết thúc."
          ]
        },
        {
          type: 'note',
          title: '⚠️ Important Difference',
          content: [
            'Euler: passes through every EDGE exactly once',
            'Hamilton: passes through every VERTEX exactly once',
            'No simple necessary and sufficient conditions for Hamilton paths/circuits!'
          ]
        },
        {
          type: 'image',
          title: "Euler và Hamilton trên cùng một đồ thị",
          imageSrc: '/images/chapter9/euler-hamilton.svg',
          content: "Euler: B → A → C → B → D → C dùng mỗi cạnh đúng một lần. Hamilton: A → B → D → C → A qua mọi đỉnh một lần rồi quay lại đầu."
        },
        {
          type: 'note',
          title: 'Quy ước đọc bảng Euler / Hamilton',
          content: [
            'Euler đi qua mỗi cạnh đúng một lần; được lặp đỉnh. Hamilton đi qua mỗi đỉnh đúng một lần.',
            'Điều kiện chung cho đồ thị liên thông: Euler circuit ⇔ mọi đỉnh bậc chẵn; Euler path mở ⇔ đúng 2 đỉnh bậc lẻ. Hai đỉnh bậc lẻ là hai đầu đường đi.',
            'Circuit là chu trình: quay về điểm đầu. Trong bảng này, Euler path là đường đi mở, có điểm đầu và điểm cuối khác nhau.',
            'Nếu đề dùng “Euler path” bao gồm cả circuit, lấy điều kiện của cột Euler circuit HOẶC cột Euler path (mở). Với đồ thị liên thông, khi đó số đỉnh bậc lẻ là 0 hoặc 2.',
            'Hamilton path không yêu cầu quay về đầu; có Hamilton circuit thì bỏ cạnh khép vòng để được Hamilton path.',
            'Bảng xét các đồ thị vô hướng liên thông, có ít nhất một cạnh. Wₙ được tạo từ Cₙ và thêm một đỉnh tâm (tổng n+1 đỉnh).'
          ]
        },
        {
          type: 'table',
          title: 'Bảng tổng hợp — Euler circuit / path và Hamilton circuit / path',
          content: {
            headers: ["Loại đường đi", "Kₙ (n ≥ 2)", "Cₙ (n ≥ 3)", "Wₙ (n ≥ 3)", "Qₙ (n ≥ 1)", "Kₘ,ₙ (m, n ≥ 1)"],
            rows: [
              ["Euler circuit", "n lẻ (n ≥ 3)", "Luôn có", "Không", "n chẵn (n ≥ 2)", "m và n đều chẵn"],
              ["Euler path (mở)", "Chỉ n = 2", "Không", "Không", "Chỉ n = 1", "(m,n) = (1,1)\nhoặc m = 2, n lẻ\nhoặc n = 2, m lẻ"],
              ["Hamilton circuit", "n ≥ 3", "Luôn có", "Luôn có", "n ≥ 2", "m = n ≥ 2"],
              ["Hamilton path", "Có với mọi n ≥ 2", "Luôn có", "Luôn có", "Có với mọi n ≥ 1", "|m − n| ≤ 1"]
            ]
          }
        },
        {
          type: 'example',
          title: 'Cách dùng bảng — K₂,₃',
          content: [
            '1. Euler — Xét bậc\nHai đỉnh phía thứ nhất bậc 3 (lẻ); ba đỉnh phía thứ hai bậc 2 (chẵn).\nCó đúng 2 đỉnh bậc lẻ ⇒ có Euler path mở, không có Euler circuit.',
            '2. Hamilton — So sánh số đỉnh hai phía\n|2−3| = 1 ⇒ có Hamilton path.\n2 ≠ 3 ⇒ không có Hamilton circuit.'
          ]
        }
      ]
    },
    {
      id: 'shortest-path',
      title: 'Shortest-Path Problem',
      content: [
        {
          type: 'theorem',
          title: 'Weighted Graph',
          content: [
            'A weighted graph has a number (weight) assigned to each edge.',
            'Length of a path: sum of weights of all edges in the path'
          ]
        },
        {
          type: 'theorem',
          title: 'Dijkstra\'s Algorithm',
          content: [
            "Điều kiện: Tất cả trọng số cạnh không âm.",
            "1. Khởi tạo d(A) = 0; mọi đỉnh khác có nhãn ∞.",
            "2. Chọn đỉnh chưa xét u có nhãn nhỏ nhất và chốt khoảng cách của u.",
            "3. Với mỗi đỉnh kề v chưa xét, cập nhật d(v) = min(d(v), d(u) + w(u,v)).",
            "4. Lặp đến khi chốt Z; nếu nhãn nhỏ nhất là ∞ thì Z không tới được từ A."
          ]
        },
        {
          type: 'image',
          title: "Ví dụ Dijkstra — Từ A đến Z",
          imageSrc: '/images/chapter9/dijkstra.svg',
          content: "Đường ngắn nhất A → B → C → Z có tổng 2 + 1 + 2 = 5. Các cạnh được chọn tô xanh."
        },
        {
          type: 'table',
          title: 'Theo dõi nhãn Dijkstra trong hình — dấu * nghĩa là đã chốt',
          content: {
            headers: ['Đỉnh vừa chốt', 'd(A)', 'd(B)', 'd(C)', 'd(Z)'],
            rows: [
              ['Khởi tạo', '0', '∞', '∞', '∞'],
              ['A', '0*', '2', '5', '∞'],
              ['B', '0*', '2*', '3', '8'],
              ['C', '0*', '2*', '3*', '5'],
              ['Z', '0*', '2*', '3*', '5*']
            ]
          }
        },
        {
          type: 'example',
          title: 'Dijkstra\'s Algorithm — Pseudocode',
          content: 'Procedure Dijkstra(G: connected graph, nonnegative weights)\n  for i := 1 to n\n    L(vᵢ) := ∞\n  L(A) := 0\n  S := ∅\n  while Z ∉ S\n    u := vertex not in S with minimum label\n    S := S ∪ {u}\n    for each neighbor v of u with v not in S\n      L(v) := min{L(v), L(u) + distance(u,v)}\n\nComplexity: O(n²) with adjacency matrix'
        },
        {
          type: 'note',
          title: '💡 Key Idea',
          content: 'Dijkstra\'s algorithm is a greedy algorithm: at each step, choose the vertex with minimum distance that hasn\'t been processed yet.'
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q9-1',
      question: 'In the Handshaking Theorem, the sum of all vertex degrees equals twice the number of edges.',
      answer: true,
      explanation: 'Each edge contributes 2 to the total degree sum (once for each endpoint).'
    },
    {
      id: 'q9-2',
      question: 'A simple graph can have an odd number of vertices with odd degree.',
      answer: false,
      explanation: 'By the Handshaking Theorem, the number of odd-degree vertices must be even.'
    },
    {
      id: 'q9-3',
      question: 'The complete graph Kₙ has n(n-1)/2 edges.',
      answer: true,
      explanation: 'Each of n vertices connects to n-1 others, giving n(n-1)/2 edges.'
    },
    {
      id: 'q9-4',
      question: 'All cycles Cₙ are bipartite.',
      answer: false,
      explanation: 'Only cycles with even length are bipartite. Odd cycles are not bipartite.'
    },
    {
      id: 'q9-5',
      question: 'A connected undirected graph has an Euler circuit if and only if all vertices have even degree.',
      answer: true,
      explanation: 'This is the necessary and sufficient condition for Euler circuits in connected graphs.'
    },
    {
      id: 'q9-6',
      question: 'The Seven Bridges of Königsberg problem has a solution.',
      answer: false,
      explanation: 'The graph has more than 2 vertices of odd degree, so no Euler path exists.'
    },
    {
      id: 'q9-7',
      question: 'If a connected undirected graph has exactly 2 vertices of odd degree, it has an Euler path.',
      answer: true,
      explanation: 'This is the condition for Euler path (but not circuit) in connected graphs.'
    },
    {
      id: 'q9-8',
      question: 'There is a simple test to determine if a graph has a Hamilton circuit.',
      answer: false,
      explanation: 'Unlike Euler circuits, there is no simple necessary and sufficient condition for Hamilton circuits.'
    },
    {
      id: 'q9-9',
      question: 'Two graphs are isomorphic if they have the same number of vertices and edges.',
      answer: false,
      explanation: 'Same number of vertices and edges is necessary but not sufficient for isomorphism.'
    },
    {
      id: 'q9-10',
      question: 'Dijkstra\'s algorithm finds shortest paths in a weighted graph with nonnegative edge weights.',
      answer: true,
      explanation: 'Dijkstra uses a greedy choice and requires nonnegative edge weights.'
    },
    {
      id: 'q9-11',
      question: 'The n-cube Qₙ has 2ⁿ vertices and each vertex has degree n.',
      answer: true,
      explanation: 'Vertices are bit strings of length n, connected if they differ in one position.'
    },
    {
      id: 'q9-12',
      question: 'A strongly connected directed graph is also weakly connected.',
      answer: true,
      explanation: 'Strong connectivity implies weak connectivity, but not vice versa.'
    },
    {
      id: 'q9-13',
      question: 'The complete bipartite graph Kₘ,ₙ has m + n vertices and mn edges.',
      answer: true,
      explanation: 'Every vertex in one set connects to every vertex in the other set.'
    },
    {
      id: 'q9-14',
      question: 'A cut edge (bridge) is always incident to a cut vertex.',
      answer: false,
      explanation: 'A bridge may connect two vertices neither of which is a cut vertex.'
    },
    {
      id: 'q9-15',
      question: 'The number of walks of length r from vertex i to vertex j equals the (i,j)-entry of Aʳ.',
      answer: true,
      explanation: 'Powers of the adjacency matrix count walks, allowing repeated vertices and edges.'
    }
  ]
};
