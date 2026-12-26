import type { Chapter } from '../../types';

export const chapter9: Chapter = {
  id: 'chapter-9',
  number: 9,
  title: 'Graphs',
  titleVi: 'Đồ thị',
  description: "Lý thuyết đồ thị, đường đi Euler và Hamilton, thuật toán đường đi ngắn nhất. Học ý tưởng → đọc ký hiệu → làm ví dụ → tự kiểm tra.",
  icon: '🔗',
  color: 'from-indigo-500 to-purple-500',
  topics: [
    {
      "id": "graphs-models",
      "title": "Đồ thị và mô hình đồ thị (Graphs and Graph Models)",
      "content": [
        {
          "type": "text",
          "title": "Hiểu ý tưởng trước",
          "content": "Đồ thị mô hình hóa đối tượng và kết nối: thành phố là đỉnh, đường đi là cạnh. Trước khi tính, phải biết đường có một chiều không, có nhiều đường giữa cùng hai nơi không và có trọng số không."
        },
        {
          "type": "note",
          "title": "Ký hiệu cần đọc được",
          "content": [
            "V: tập đỉnh; E: tập cạnh; n=|V|: số đỉnh; e=|E|: số cạnh.",
            "deg(v): bậc đỉnh; w(u,v): trọng số cạnh; không có cạnh khác với cạnh trọng số 0."
          ]
        },
        {
          "type": "theorem",
          "title": "Định nghĩa (Definition)",
          "content": "Đồ thị (Graph) G = (V,E) gồm tập đỉnh V khác rỗng và tập cạnh E. Mỗi cạnh nối hai đầu mút (Endpoints), có thể trùng nhau nếu là khuyên. Với đồ thị có hướng, thứ tự đầu mút xác định hướng cạnh. Chương này xét các đồ thị hữu hạn."
        },
        {
          "type": "theorem",
          "title": "Phân loại đồ thị (Graph Classification)",
          "content": [
            "Đồ thị vô hướng (Undirected): đồ thị đơn, đa đồ thị, giả đồ thị.",
            "Đồ thị có hướng (Directed): đồ thị có hướng đơn và đa đồ thị có hướng.",
            "Quy ước trong chương: đa đồ thị cho phép cạnh song song nhưng không có khuyên; giả đồ thị cho phép cả hai. Một số tài liệu dùng thuật ngữ khác."
          ]
        },
        {
          "type": "theorem",
          "title": "Đồ thị đơn (Simple Graph)",
          "content": "Đồ thị đơn vô hướng không có khuyên; giữa hai đỉnh phân biệt có nhiều nhất một cạnh."
        },
        {
          "type": "theorem",
          "title": "Đa đồ thị (Multigraph)",
          "content": "Đa đồ thị có thể có nhiều cạnh song song giữa hai đỉnh, nhưng không có khuyên theo quy ước của chương."
        },
        {
          "type": "theorem",
          "title": "Giả đồ thị (Pseudograph)",
          "content": "Giả đồ thị có thể có cạnh song song và khuyên (Loop): cạnh nối một đỉnh với chính nó."
        }
      ]
    },
    {
      "id": "terminology",
      "title": "Thuật ngữ và các đồ thị đặc biệt (Graph Terminology and Special Types)",
      "content": [
        {
          "type": "theorem",
          "title": "Thuật ngữ cơ bản cho đồ thị vô hướng",
          "content": [
            "Hai đỉnh kề nhau (Adjacent) nếu có cạnh nối chúng.",
            "Một cạnh liên thuộc (Incident) với các đỉnh đầu mút của nó.",
            "Bậc (Degree) deg(v) là số đầu mút cạnh tại v; mỗi khuyên đóng góp 2 vào bậc."
          ]
        },
        {
          "type": "image",
          "title": "Phân biệt ba loại đồ thị",
          "imageSrc": "/images/chapter9/graph-types.svg",
          "content": "Đồ thị đơn không có cạnh song song hoặc khuyên; đa đồ thị (Multigraph) cho phép cạnh song song; giả đồ thị (Pseudograph) cho phép cả khuyên."
        },
        {
          "type": "theorem",
          "title": "Định lý bắt tay cho đồ thị vô hướng (Handshaking Theorem)",
          "content": [
            "Trong đồ thị vô hướng hữu hạn có e cạnh: Σ deg(v) = 2e, lấy tổng trên mọi v ∈ V. Mỗi cạnh đóng góp hai đầu mút, kể cả khuyên.",
            "Hệ quả: số đỉnh có bậc lẻ luôn là số chẵn."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Dãy bậc (Degree Sequences)",
          "content": [
            "Mục tiêu — Đồ thị đơn có 5 đỉnh\nKiểm tra tổng bậc chẵn là điều kiện cần; sau đó phải kiểm tra có dựng được đồ thị hay không.",
            "(a) 1, 2, 3, 3, 4 — Không tồn tại\nTổng bậc = 13 là số lẻ, trái định lý bắt tay.",
            "(b) 1, 2, 3, 3, 3 — Có tồn tại\nGán bậc A=3, B=3, C=3, D=2, E=1.\nChọn các cạnh AB, AC, AD, BC, BD, CE.\nTổng bậc = 12 = 2 × 6 cạnh.",
            "(c) 1, 2, 3, 4, 4 — Không tồn tại\nHai đỉnh bậc 4 phải nối với mọi đỉnh còn lại.\nMỗi đỉnh còn lại vì thế có bậc ít nhất 2, mâu thuẫn với đỉnh bậc 1."
          ]
        },
        {
          "type": "theorem",
          "title": "Thuật ngữ cho đồ thị có hướng",
          "content": [
            "Bậc vào (In-degree) deg⁻(v): số cạnh kết thúc ở v.",
            "Bậc ra (Out-degree) deg⁺(v): số cạnh bắt đầu ở v.",
            "Σᵥ deg⁺(v) = Σᵥ deg⁻(v) = |E|. Một khuyên đóng góp 1 vào bậc vào và 1 vào bậc ra."
          ]
        },
        {
          "type": "theorem",
          "title": "Đồ thị đầy đủ Kₙ (Complete Graph)",
          "content": [
            "Có n ≥ 1 đỉnh; mỗi cặp đỉnh phân biệt nối bởi đúng một cạnh.",
            "Số cạnh: n(n−1)/2.",
            "Mỗi đỉnh có bậc n−1."
          ]
        },
        {
          "type": "theorem",
          "title": "Đồ thị chu trình Cₙ (Cycle), n ≥ 3",
          "content": [
            "Có n đỉnh v₁, …, vₙ và các cạnh v₁v₂, v₂v₃, …, vₙ₋₁vₙ, vₙv₁.",
            "Số cạnh: n.",
            "Mỗi đỉnh có bậc 2."
          ]
        },
        {
          "type": "theorem",
          "title": "Đồ thị bánh xe Wₙ (Wheel), n ≥ 3",
          "content": [
            "Tạo Wₙ bằng cách thêm một đỉnh tâm vào Cₙ và nối tâm với mọi đỉnh của Cₙ.",
            "Số đỉnh: n + 1. Quy ước chỉ số Wₙ ở đây dùng số đỉnh ngoài.",
            "Số cạnh: 2n.",
            "Đỉnh tâm có bậc n; các đỉnh ngoài có bậc 3."
          ]
        },
        {
          "type": "image",
          "title": "K₄, C₄ và W₄",
          "imageSrc": "/images/chapter9/special-graphs.svg",
          "content": "So sánh cùng bốn đỉnh ngoài: K₄ nối mọi cặp; C₄ chỉ nối thành vòng; W₄ thêm tâm và các cạnh nan hoa."
        },
        {
          "type": "theorem",
          "title": "Đồ thị siêu lập phương Qₙ (n-Cube), n ≥ 1",
          "content": [
            "Có 2ⁿ đỉnh, biểu diễn bằng các chuỗi n bit. Hai đỉnh kề nhau khi hai chuỗi khác đúng một vị trí.",
            "Số cạnh: n·2ⁿ⁻¹.",
            "Mỗi đỉnh có bậc n."
          ]
        },
        {
          "type": "image",
          "title": "Q₃ — Đồ thị khối lập phương",
          "imageSrc": "/images/chapter9/cube.svg",
          "content": "Mỗi đỉnh là một chuỗi 3 bit. Hai đỉnh kề nhau khi khác đúng một bit; có 8 đỉnh, 12 cạnh và mỗi đỉnh bậc 3."
        },
        {
          "type": "theorem",
          "title": "Đồ thị hai phía (Bipartite Graph)",
          "content": "Đồ thị đơn là đồ thị hai phía (Bipartite) nếu V chia được thành hai tập rời nhau V₁, V₂ sao cho mỗi cạnh nối một đỉnh V₁ với một đỉnh V₂; không có cạnh trong cùng một phía."
        },
        {
          "type": "theorem",
          "title": "Đồ thị hai phía đầy đủ Kₘ,ₙ (Complete Bipartite Graph)",
          "content": [
            "Hai phía có lần lượt m, n đỉnh, với m,n ≥ 1. Mỗi đỉnh phía này nối với mọi đỉnh phía kia, không có cạnh trong cùng phía.",
            "Số đỉnh: m + n; số cạnh: mn."
          ]
        },
        {
          "type": "image",
          "title": "K₂,₃ — Hai tập đỉnh tách biệt",
          "imageSrc": "/images/chapter9/bipartite.svg",
          "content": "Mỗi đỉnh bên trái nối với mọi đỉnh bên phải; không nối trong cùng nhóm. Tổng cộng 5 đỉnh và 6 cạnh."
        },
        {
          "type": "note",
          "title": "Đồ thị đặc biệt nào là đồ thị hai phía?",
          "content": [
            "Kₙ: chỉ K₁ và K₂ là hai phía, với n ≥ 1.",
            "Cₙ: là hai phía khi và chỉ khi n chẵn.",
            "Wₙ: không là hai phía vì chứa tam giác.",
            "Qₙ: luôn là hai phía; chia các chuỗi theo số bit 1 chẵn hoặc lẻ."
          ]
        },
        {
          "type": "theorem",
          "title": "Nhận diện hai phía không chỉ bằng hình vẽ",
          "content": [
            "Một đồ thị vô hướng là hai phía khi và chỉ khi không chứa chu trình lẻ. Có thể thử tô hai màu bằng BFS/DFS trên từng thành phần.",
            "Hai tập đỉnh của một đồ thị hai phía không nhất thiết bằng số lượng. Đồ thị hai phía cũng không nhất thiết đầy đủ."
          ]
        }
      ]
    },
    {
      "id": "representation",
      "title": "Biểu diễn đồ thị và đẳng cấu (Graph Representation and Isomorphism)",
      "content": [
        {
          "type": "theorem",
          "title": "Ma trận kề vô hướng (Adjacency Matrix)",
          "content": [
            "Với thứ tự đỉnh v₁, …, vₙ, ma trận kề A = [aᵢⱼ] của đồ thị vô hướng được xác định như sau:",
            "Nếu i ≠ j, aᵢⱼ là số cạnh giữa vᵢ và vⱼ. Trong chương này, aᵢᵢ bằng số khuyên tại vᵢ, mỗi khuyên tính một lần.",
            "Với đồ thị đơn, aᵢⱼ ∈ {0,1} và đường chéo bằng 0.",
            "A đối xứng: aᵢⱼ = aⱼᵢ. Khi có khuyên, tổng hàng không bằng bậc đỉnh vì bậc đếm mỗi khuyên hai lần."
          ]
        },
        {
          "type": "image",
          "title": "Đọc ma trận kề từ hình",
          "imageSrc": "/images/chapter9/adjacency.svg",
          "content": "Theo thứ tự A, B, C: có cạnh AB và BC nên các ô tương ứng bằng 1. Ma trận đối xứng vì đồ thị vô hướng."
        },
        {
          "type": "theorem",
          "title": "Ma trận kề có hướng (Adjacency Matrix)",
          "content": [
            "Với thứ tự đỉnh v₁, …, vₙ của đồ thị có hướng:",
            "aᵢⱼ là số cạnh đi từ vᵢ đến vⱼ.",
            "Ma trận kề có thể không đối xứng."
          ]
        },
        {
          "type": "theorem",
          "title": "Ma trận liên thuộc (Incidence Matrix)",
          "content": [
            "Với đồ thị vô hướng không có khuyên, n đỉnh và m cạnh, ma trận liên thuộc M có kích thước n × m.",
            "mᵢⱼ = 1 nếu vᵢ là đầu mút của eⱼ; ngược lại mᵢⱼ = 0.",
            "Mỗi cột có đúng hai số 1. Đồ thị có khuyên hoặc có hướng cần quy ước riêng."
          ]
        },
        {
          "type": "theorem",
          "title": "Đẳng cấu đồ thị (Graph Isomorphism)",
          "content": [
            "Hai đồ thị đơn G, H đẳng cấu (Isomorphic) nếu có một song ánh f: V(G) → V(H) bảo toàn quan hệ kề theo cả hai chiều:",
            "u, v kề nhau trong G ⇔ f(u), f(v) kề nhau trong H. Với đa đồ thị cần bảo toàn cả số cạnh song song và khuyên."
          ]
        },
        {
          "type": "image",
          "title": "Đẳng cấu — Đổi hình vẽ, giữ quan hệ kề",
          "imageSrc": "/images/chapter9/isomorphism.svg",
          "content": "Ánh xạ A↔1, B↔2, C↔3, D↔4 giữ mọi cạnh: AB↔12, BC↔23, CD↔34, DA↔41. Cần chỉ ra ánh xạ bảo toàn quan hệ kề, không chỉ đếm đỉnh và cạnh."
        },
        {
          "type": "theorem",
          "title": "Bất biến đồ thị (Graph Invariants)",
          "content": [
            "Các tính chất được bảo toàn qua đẳng cấu gồm:",
            "Số đỉnh.",
            "Số cạnh.",
            "Dãy bậc.",
            "Sự tồn tại đường đi hoặc chu trình có độ dài nhất định.",
            "Tính liên thông và số thành phần liên thông."
          ]
        },
        {
          "type": "note",
          "title": "⚠️ Lưu ý",
          "content": "Có cùng số đỉnh, số cạnh và dãy bậc là điều kiện cần, chưa đủ để kết luận đẳng cấu. Để chứng minh đẳng cấu, cần chỉ ra một song ánh bảo toàn toàn bộ quan hệ kề."
        }
      ]
    },
    {
      "id": "connectivity",
      "title": "Tính liên thông (Connectivity)",
      "content": [
        {
          "type": "theorem",
          "title": "Hành trình, đường đi và chu trình (Walk, Path and Circuit)",
          "content": [
            "Hành trình (Walk) độ dài r từ u đến v là dãy đỉnh x₀, …, xᵣ với x₀ = u, xᵣ = v, các đỉnh liên tiếp nối bằng cạnh phù hợp; được lặp đỉnh và cạnh.",
            "Vết (Trail) là hành trình không lặp cạnh. Đường đi không lặp đỉnh (Simple Path) không đi qua một đỉnh nhiều lần.",
            "Hành trình khép kín có điểm đầu bằng điểm cuối. Chu trình không lặp đỉnh (Cycle) chỉ lặp đỉnh đầu ở bước kết thúc.",
            "Một số giáo trình dùng “path” theo nghĩa hành trình và “simple path” theo nghĩa không lặp cạnh. Khi đọc đề, kiểm tra quy ước; công thức ma trận bên dưới đếm Walk."
          ]
        },
        {
          "type": "theorem",
          "title": "Đồ thị vô hướng liên thông (Connected Graph)",
          "content": "Đồ thị vô hướng liên thông nếu giữa mọi cặp đỉnh phân biệt đều tồn tại đường đi."
        },
        {
          "type": "theorem",
          "title": "Thành phần liên thông (Connected Component)",
          "content": "Thành phần liên thông là một đồ thị con liên thông cực đại: không thể thêm đỉnh nào từ đồ thị ban đầu mà vẫn giữ liên thông với thành phần đó."
        },
        {
          "type": "theorem",
          "title": "Đỉnh cắt và cầu (Cut Vertex and Bridge)",
          "content": [
            "Đỉnh cắt (Cut Vertex / Articulation Point): xóa đỉnh đó cùng các cạnh liên thuộc làm tăng số thành phần liên thông.",
            "Cầu (Bridge / Cut Edge): xóa cạnh đó làm tăng số thành phần liên thông."
          ]
        },
        {
          "type": "image",
          "title": "Nhận biết đỉnh cắt và cầu",
          "imageSrc": "/images/chapter9/bridge.svg",
          "content": "Bỏ cạnh C–D làm đồ thị tách thành hai thành phần. Bỏ C hoặc D cũng làm tăng số thành phần liên thông."
        },
        {
          "type": "theorem",
          "title": "Liên thông mạnh trong đồ thị có hướng (Strong Connectivity)",
          "content": "Đồ thị có hướng liên thông mạnh nếu với mọi cặp u, v, có đường đi có hướng từ u đến v và từ v đến u."
        },
        {
          "type": "theorem",
          "title": "Liên thông yếu trong đồ thị có hướng (Weak Connectivity)",
          "content": "Đồ thị có hướng liên thông yếu nếu bỏ hướng của mọi cạnh thì thu được đồ thị vô hướng liên thông."
        },
        {
          "type": "image",
          "title": "Liên thông mạnh và liên thông yếu",
          "imageSrc": "/images/chapter9/directed-connectivity.svg",
          "content": "Trái: từ mọi đỉnh đều đi theo mũi tên đến mọi đỉnh khác. Phải: bỏ hướng thì đồ thị liên thông, nhưng từ B không có đường đi về A nên chỉ liên thông yếu."
        },
        {
          "type": "theorem",
          "title": "Đếm hành trình bằng ma trận kề (Counting Walks)",
          "content": [
            "Với ma trận kề A theo quy ước của chương, phần tử (i,j) của Aʳ đếm số hành trình (Walk) độ dài r từ vᵢ đến vⱼ, với r là số nguyên không âm.",
            "Hành trình được lặp đỉnh và cạnh; đây không phải công thức đếm đường đi không lặp đỉnh.",
            "Ví dụ đồ thị A–B–C: có hai hành trình độ dài 2 từ B về B, là B–A–B và B–C–B."
          ]
        }
      ]
    },
    {
      "id": "euler-hamilton",
      "title": "Đường đi Euler và Hamilton (Euler and Hamilton Paths)",
      "content": [
        {
          "type": "text",
          "content": "Bài toán bảy cây cầu Königsberg: có thể đi qua mỗi cầu đúng một lần rồi quay về điểm xuất phát hay không? Mô hình hóa mỗi vùng đất bằng một đỉnh, mỗi cầu bằng một cạnh."
        },
        {
          "type": "theorem",
          "title": "Chu trình và đường đi Euler (Euler Circuit and Path)",
          "content": [
            "Đường đi Euler (Euler Path / Euler Trail): hành trình đi qua mỗi cạnh đúng một lần; có thể lặp đỉnh.",
            "Chu trình Euler (Euler Circuit): đường đi Euler khép kín, quay về đỉnh đầu.",
            "Đường đi Euler mở: điểm đầu và điểm cuối khác nhau. Các tiêu chuẩn dưới xét đồ thị vô hướng hữu hạn liên thông, có ít nhất một cạnh."
          ]
        },
        {
          "type": "theorem",
          "title": "Điều kiện có chu trình Euler trong đồ thị vô hướng",
          "content": "Đồ thị vô hướng hữu hạn liên thông có ít nhất một cạnh có chu trình Euler khi và chỉ khi mọi đỉnh đều có bậc chẵn. Cho phép cạnh song song và khuyên, với khuyên tính hai vào bậc."
        },
        {
          "type": "theorem",
          "title": "Điều kiện có đường đi Euler mở trong đồ thị vô hướng",
          "content": "Đồ thị vô hướng hữu hạn liên thông có đường đi Euler mở khi và chỉ khi có đúng hai đỉnh bậc lẻ; hai đỉnh đó là hai đầu đường đi."
        },
        {
          "type": "example",
          "title": "Bài toán bảy cây cầu Königsberg",
          "content": "Đồ thị bảy cây cầu có bốn đỉnh bậc 3, 3, 3, 5. Có hơn hai đỉnh bậc lẻ nên không có đường đi Euler, kể cả khi không yêu cầu quay về điểm đầu."
        },
        {
          "type": "image",
          "title": "Bảy cây cầu — 4 vùng đất, 7 cây cầu",
          "imageSrc": "/images/chapter9/seven-bridges.svg",
          "content": "Mỗi đỉnh A, B, C, D biểu diễn một vùng đất; mỗi cạnh là một cây cầu. AB và AC có hai cầu song song; AD, BD, CD có một cầu. Bậc A = 5; bậc B = C = D = 3. Cả 4 đỉnh đều bậc lẻ, nên không có đường đi Euler, kể cả khi không yêu cầu quay về điểm đầu."
        },
        {
          "type": "theorem",
          "title": "Chu trình và đường đi Hamilton (Hamilton Circuit and Path)",
          "content": [
            "Đường đi Hamilton (Hamilton Path): đi qua mọi đỉnh đúng một lần.",
            "Chu trình Hamilton (Hamilton Circuit): đi qua mọi đỉnh đúng một lần rồi quay về đỉnh đầu; chỉ lặp đỉnh đầu ở bước kết thúc. Trong đồ thị đơn, chu trình có ít nhất ba đỉnh."
          ]
        },
        {
          "type": "note",
          "title": "⚠️ Phân biệt Euler và Hamilton",
          "content": [
            "Euler xét mỗi cạnh đúng một lần; được lặp đỉnh.",
            "Hamilton xét mỗi đỉnh đúng một lần, trừ đỉnh đầu được lặp để khép chu trình.",
            "Không thể dùng tiêu chuẩn bậc chẵn/lẻ của Euler để kết luận Hamilton. Cần lập luận riêng cho đồ thị hoặc dùng một định lý Hamilton với đầy đủ giả thiết."
          ]
        },
        {
          "type": "image",
          "title": "Euler và Hamilton trên cùng một đồ thị",
          "imageSrc": "/images/chapter9/euler-hamilton.svg",
          "content": "Euler: B → A → C → B → D → C dùng mỗi cạnh đúng một lần. Hamilton: A → B → D → C → A qua mọi đỉnh một lần rồi quay lại đầu."
        },
        {
          "type": "note",
          "title": "Quy ước đọc bảng Euler / Hamilton",
          "content": [
            "Euler đi qua mỗi cạnh đúng một lần; được lặp đỉnh. Hamilton đi qua mỗi đỉnh đúng một lần.",
            "Điều kiện chung cho đồ thị liên thông: chu trình Euler ⇔ mọi đỉnh bậc chẵn; đường đi Euler mở ⇔ đúng 2 đỉnh bậc lẻ. Hai đỉnh bậc lẻ là hai đầu đường đi.",
            "Chu trình (Circuit) quay về điểm đầu. Trong bảng này, đường đi Euler là đường đi mở, có điểm đầu và điểm cuối khác nhau.",
            "Nếu đề dùng “đường đi Euler” bao gồm cả chu trình, lấy điều kiện của cột chu trình Euler HOẶC cột đường đi Euler (mở). Với đồ thị liên thông, khi đó số đỉnh bậc lẻ là 0 hoặc 2.",
            "đường đi Hamilton không yêu cầu quay về đầu; có chu trình Hamilton thì bỏ cạnh khép vòng để được đường đi Hamilton.",
            "Bảng xét các đồ thị vô hướng liên thông, có ít nhất một cạnh. Wₙ được tạo từ Cₙ và thêm một đỉnh tâm (tổng n+1 đỉnh)."
          ]
        },
        {
          "type": "table",
          "title": "Bảng tổng hợp đường đi và chu trình Euler, Hamilton",
          "content": {
            "headers": [
              "Loại đường đi",
              "Kₙ (n ≥ 2)",
              "Cₙ (n ≥ 3)",
              "Wₙ (n ≥ 3)",
              "Qₙ (n ≥ 1)",
              "Kₘ,ₙ (m, n ≥ 1)"
            ],
            "rows": [
              [
                "chu trình Euler",
                "n lẻ (n ≥ 3)",
                "Luôn có",
                "Không",
                "n chẵn (n ≥ 2)",
                "m và n đều chẵn"
              ],
              [
                "đường đi Euler (mở)",
                "Chỉ n = 2",
                "Không",
                "Không",
                "Chỉ n = 1",
                "(m,n) = (1,1)\nhoặc m = 2, n lẻ\nhoặc n = 2, m lẻ"
              ],
              [
                "chu trình Hamilton",
                "n ≥ 3",
                "Luôn có",
                "Luôn có",
                "n ≥ 2",
                "m = n ≥ 2"
              ],
              [
                "đường đi Hamilton",
                "Có với mọi n ≥ 2",
                "Luôn có",
                "Luôn có",
                "Có với mọi n ≥ 1",
                "|m − n| ≤ 1"
              ]
            ]
          }
        },
        {
          "type": "example",
          "title": "Cách dùng bảng — K₂,₃",
          "content": [
            "1. Euler — Xét bậc\nHai đỉnh phía thứ nhất bậc 3 (lẻ); ba đỉnh phía thứ hai bậc 2 (chẵn).\nCó đúng 2 đỉnh bậc lẻ ⇒ có đường đi Euler mở, không có chu trình Euler.",
            "2. Hamilton — So sánh số đỉnh hai phía\n|2−3| = 1 ⇒ có đường đi Hamilton.\n2 ≠ 3 ⇒ không có chu trình Hamilton."
          ]
        },
        {
          "type": "note",
          "title": "Đỉnh cô lập và tiêu chuẩn Euler",
          "content": "Nếu đồ thị có đỉnh cô lập, bỏ các đỉnh bậc 0 trước khi xét liên thông của phần có cạnh. Đỉnh cô lập không cản việc đi hết cạnh. Các bảng phía trên đã giả sử toàn đồ thị liên thông và có cạnh."
        },
        {
          "type": "theorem",
          "title": "Hai điều kiện đủ cho Hamilton (Dirac / Ore)",
          "content": [
            "Đồ thị đơn vô hướng có n≥3 đỉnh: nếu mọi đỉnh có deg(v)≥n/2 (Dirac) thì có chu trình Hamilton.",
            "Nếu mọi cặp đỉnh không kề u,v đều có deg(u)+deg(v)≥n (Ore) thì có chu trình Hamilton.",
            "Đây là điều kiện đủ, không phải cần. C₅ có chu trình Hamilton nhưng bậc mỗi đỉnh là 2<5/2. Không thỏa Dirac không được kết luận không Hamilton."
          ]
        }
      ]
    },
    {
      "id": "shortest-path",
      "title": "Bài toán đường đi ngắn nhất (Shortest-Path Problem)",
      "content": [
        {
          "type": "theorem",
          "title": "Đồ thị có trọng số (Weighted Graph)",
          "content": [
            "Đồ thị có trọng số (Weighted Graph) gán một số cho mỗi cạnh.",
            "Độ dài có trọng số của đường đi bằng tổng trọng số các cạnh được đi qua."
          ]
        },
        {
          "type": "theorem",
          "title": "Thuật toán Dijkstra (Dijkstra’s Algorithm)",
          "content": [
            "Điều kiện: Tất cả trọng số cạnh không âm.",
            "1. Khởi tạo d(A) = 0; mọi đỉnh khác có nhãn ∞.",
            "2. Chọn đỉnh chưa xét u có nhãn nhỏ nhất và chốt khoảng cách của u.",
            "3. Với mỗi đỉnh kề v chưa xét, cập nhật d(v) = min(d(v), d(u) + w(u,v)).",
            "4. Lặp đến khi chốt Z; nếu nhãn nhỏ nhất là ∞ thì Z không tới được từ A."
          ]
        },
        {
          "type": "image",
          "title": "Ví dụ Dijkstra — Từ A đến Z",
          "imageSrc": "/images/chapter9/dijkstra.svg",
          "content": "Đường ngắn nhất A → B → C → Z có tổng 2 + 1 + 2 = 5. Các cạnh được chọn tô xanh."
        },
        {
          "type": "table",
          "title": "Theo dõi nhãn Dijkstra trong hình — dấu * nghĩa là đã chốt",
          "content": {
            "headers": [
              "Đỉnh vừa chốt",
              "d(A)",
              "d(B)",
              "d(C)",
              "d(Z)"
            ],
            "rows": [
              [
                "Khởi tạo",
                "0",
                "∞",
                "∞",
                "∞"
              ],
              [
                "A",
                "0*",
                "2",
                "5",
                "∞"
              ],
              [
                "B",
                "0*",
                "2*",
                "3",
                "8"
              ],
              [
                "C",
                "0*",
                "2*",
                "3*",
                "5"
              ],
              [
                "Z",
                "0*",
                "2*",
                "3*",
                "5*"
              ]
            ]
          }
        },
        {
          "type": "example",
          "title": "Mã giả thuật toán Dijkstra",
          "content": "Procedure Dijkstra(G, A, Z)\n  for each vertex v in G\n    d(v) := ∞\n  d(A) := 0\n  S := ∅\n  while Z ∉ S\n    u := argmin {d(v) : v ∉ S}\n    if d(u) = ∞ then return ∞\n    S := S ∪ {u}\n    for each neighbor v of u with v ∉ S\n      d(v) := min(d(v), d(u) + w(u,v))\n  return d(Z)\n\nĐiều kiện: đồ thị hữu hạn, A và Z thuộc V, mọi trọng số không âm. Nếu không còn đỉnh chưa xét thì d(Z) đã được xác định.\nVới đồ thị có hướng, chỉ xét các cạnh đi ra từ u.\nDùng ma trận kề: thời gian O(|V|²). Kết quả ∞ nghĩa là không có đường từ A đến Z."
        },
        {
          "type": "note",
          "title": "💡 Ý tưởng chính",
          "content": "Dijkstra là thuật toán tham lam (Greedy): mỗi bước chốt đỉnh chưa xét có nhãn khoảng cách nhỏ nhất. Trọng số không âm bảo đảm khoảng cách đã chốt không thể được cải thiện bởi các bước sau."
        },
        {
          "type": "note",
          "title": "Chọn đúng thuật toán và khôi phục đường đi",
          "content": [
            "Mọi cạnh có cùng trọng số 1: BFS cho số cạnh ít nhất. Trọng số không âm bất kỳ: dùng Dijkstra. Có cạnh âm: Dijkstra không bảo đảm đúng.",
            "∞ nghĩa là chưa có đường tìm được; cạnh trọng số 0 vẫn là cạnh hợp lệ. Ma trận trọng số nên có ký hiệu riêng cho “không có cạnh”.",
            "Mỗi khi cập nhật d(v) nhỏ hơn, lưu prev(v)=u. Khi kết thúc, lần ngược từ đích qua prev để lấy đường đi rồi đảo thứ tự. Không chỉ cộng các nhãn khoảng cách."
          ]
        }
      ]
    },
    {
      "id": "planar-graphs",
      "title": "Đồ thị phẳng (Planar Graphs)",
      "content": [
        {
          "type": "text",
          "title": "Hình vẽ cắt nhau chưa đủ kết luận",
          "content": "Đồ thị phẳng nếu có thể vẽ trong mặt phẳng sao cho các cạnh chỉ gặp nhau tại đầu mút chung. Một hình vẽ có giao điểm vẫn có thể vẽ lại không giao; giao điểm không được đánh dấu đỉnh không tự tạo đỉnh mới."
        },
        {
          "type": "image",
          "title": "K₄ có thể vẽ phẳng",
          "imageSrc": "/images/chapter9/planar-k4.svg",
          "content": "Hình trái vẽ K₄ với hai đường chéo cắt nhau nhưng giao điểm không là đỉnh. Hình phải đặt D trong tam giác ABC và nối D tới A,B,C: cùng 4 đỉnh và 6 cạnh, không cạnh nào cắt nhau. Có 3 miền trong và 1 miền ngoài."
        },
        {
          "type": "theorem",
          "title": "Công thức Euler cho bản vẽ phẳng",
          "content": [
            "Đồ thị phẳng liên thông: v−e+f=2. v là số đỉnh, e là số cạnh, f là số miền kể cả miền ngoài vô hạn.",
            "Nếu có k thành phần liên thông: v−e+f=1+k. Phải đếm một miền ngoài chung, không một miền ngoài riêng cho từng thành phần."
          ]
        },
        {
          "type": "theorem",
          "title": "Bất đẳng thức để bác tính phẳng",
          "content": [
            "Đồ thị đơn phẳng có v≥3: e≤3v−6. Nếu thêm điều kiện không có tam giác (đặc biệt hai phía): e≤2v−4.",
            "Vi phạm một bất đẳng thức phù hợp ⇒ không phẳng; thỏa bất đẳng thức chưa đủ chứng minh phẳng."
          ]
        },
        {
          "type": "example",
          "title": "K₅ và K₃,₃",
          "content": [
            "K₅ có v=5, e=10>3×5−6=9 nên không phẳng.",
            "K₃,₃ có v=6, e=9. Vì hai phía nên không tam giác; 9>2×6−4=8 nên không phẳng.",
            "K₄ ở hình có v=4,e=6; Euler cho f=2−4+6=4, gồm ba miền trong và miền ngoài."
          ]
        },
        {
          "type": "note",
          "title": "Nhận diện nâng cao — Kuratowski",
          "content": "Đồ thị hữu hạn không phẳng khi và chỉ khi chứa một đồ thị con là phép chia cạnh (Subdivision) của K₅ hoặc K₃,₃. Chia cạnh là thay cạnh bằng đường đi có các đỉnh trong mới; không chỉ tìm đúng bản sao K₅ hay K₃,₃ trực tiếp."
        }
      ]
    },
    {
      "id": "graph-coloring",
      "title": "Tô màu đỉnh (Vertex Coloring)",
      "content": [
        {
          "type": "text",
          "title": "Màu đại diện cho nhóm không xung đột",
          "content": "Nếu hai kỳ thi có sinh viên chung, nối hai đỉnh bằng cạnh. Hai kỳ thi kề nhau cần khác ca; mỗi màu là một ca thi. Cần ít màu nhất để giảm số ca."
        },
        {
          "type": "theorem",
          "title": "Sắc số (Chromatic Number)",
          "content": [
            "Một tô màu đỉnh hợp lệ gán các đỉnh kề nhau màu khác nhau. χ(G) là số màu ít nhất; chương này xét đồ thị đơn không khuyên.",
            "Đưa ra cách tô k màu chứng minh χ≤k. Muốn kết luận bằng k, cần thêm lý do không tô được với ít hơn k màu."
          ]
        },
        {
          "type": "table",
          "title": "Sắc số các đồ thị quen thuộc",
          "content": {
            "headers": [
              "Đồ thị",
              "χ",
              "Lý do"
            ],
            "rows": [
              [
                "Kₙ, n≥1",
                "n",
                "Mọi cặp đỉnh đều kề"
              ],
              [
                "Cₙ, n≥3",
                "2 nếu n chẵn; 3 nếu n lẻ",
                "Tô xen kẽ; vòng lẻ tạo xung đột cuối"
              ],
              [
                "Hai phía có ít nhất một cạnh",
                "2",
                "Tô mỗi phía một màu; cạnh buộc ít nhất 2 màu"
              ],
              [
                "Cây có ít nhất hai đỉnh",
                "2",
                "Là đồ thị hai phía"
              ],
              [
                "Không có cạnh, có ít nhất một đỉnh",
                "1",
                "Dùng một màu là đủ"
              ],
              [
                "Wₙ theo quy ước n đỉnh ngoài",
                "3 nếu n chẵn; 4 nếu n lẻ",
                "Tâm cần màu mới ngoài màu của Cₙ"
              ]
            ]
          }
        },
        {
          "type": "image",
          "title": "C₄ dùng hai màu, C₅ cần ba màu",
          "imageSrc": "/images/chapter9/cycle-coloring.svg",
          "content": "C₄ tô xen kẽ màu 1,2 và khép vòng được. C₅ không thể khép vòng bằng hai màu; cách tô 1,2,1,2,3 hợp lệ chứng minh sắc số bằng 3. Số trong đỉnh là nhãn màu, không dựa riêng vào thị giác màu."
        },
        {
          "type": "note",
          "title": "Cận và tô tham lam",
          "content": [
            "Clique cỡ k (k đỉnh đôi một kề) buộc χ≥k. Với bậc lớn nhất Δ, tô tham lam theo một thứ tự cho χ≤Δ+1.",
            "Tô tham lam có thể dùng nhiều màu hơn tối ưu; kết quả là cận trên, chưa chắc là sắc số.",
            "Định lý bốn màu: đồ thị đơn phẳng có χ≤4, không có nghĩa mọi đồ thị phẳng đều cần đúng 4 màu."
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      "id": "q9-1",
      "question": "In a finite undirected graph, the sum of all vertex degrees equals twice the number of edges.",
      "questionVi": "Trong đồ thị vô hướng hữu hạn, tổng bậc các đỉnh bằng hai lần số cạnh.",
      "answer": true,
      "explanation": "Mỗi cạnh đóng góp hai đầu mút vào tổng bậc; khuyên cũng đóng góp 2."
    },
    {
      "id": "q9-2",
      "question": "A simple graph can have an odd number of vertices with odd degree.",
      "questionVi": "Đồ thị đơn có thể có số đỉnh bậc lẻ là số lẻ.",
      "answer": false,
      "explanation": "Theo định lý bắt tay, số đỉnh bậc lẻ phải chẵn."
    },
    {
      "id": "q9-3",
      "question": "The complete graph Kₙ has n(n-1)/2 edges.",
      "questionVi": "Đồ thị đầy đủ Kₙ có n(n−1)/2 cạnh.",
      "answer": true,
      "explanation": "Mỗi cặp đỉnh phân biệt tạo đúng một cạnh: C(n,2)."
    },
    {
      "id": "q9-4",
      "question": "All cycles Cₙ are bipartite.",
      "questionVi": "Mọi đồ thị chu trình Cₙ đều là đồ thị hai phía.",
      "answer": false,
      "explanation": "Chỉ Cₙ với n chẵn là hai phía. Chu trình lẻ không thể chia hai phía."
    },
    {
      "id": "q9-5",
      "question": "A finite connected undirected graph with at least one edge has an Euler circuit if and only if all vertices have even degree.",
      "questionVi": "Đồ thị vô hướng hữu hạn liên thông, có ít nhất một cạnh, có chu trình Euler khi và chỉ khi mọi đỉnh bậc chẵn.",
      "answer": true,
      "explanation": "Đây là tiêu chuẩn Euler; nếu có khuyên thì mỗi khuyên đóng góp 2 vào bậc."
    },
    {
      "id": "q9-6",
      "question": "It is possible to cross each of the Seven Bridges of Königsberg exactly once.",
      "questionVi": "Có thể đi qua mỗi cây cầu Königsberg đúng một lần.",
      "answer": false,
      "explanation": "Có bốn đỉnh bậc lẻ nên không tồn tại đường đi Euler."
    },
    {
      "id": "q9-7",
      "question": "If a connected undirected graph has exactly 2 vertices of odd degree, it has an Euler path.",
      "questionVi": "Đồ thị vô hướng liên thông có đúng hai đỉnh bậc lẻ có đường đi Euler.",
      "answer": true,
      "explanation": "Có đường đi Euler mở bắt đầu và kết thúc ở hai đỉnh bậc lẻ."
    },
    {
      "id": "q9-8",
      "question": "Every connected simple graph whose vertices all have even degree has a Hamilton circuit.",
      "questionVi": "Mọi đồ thị đơn liên thông có tất cả các đỉnh bậc chẵn đều có chu trình Hamilton.",
      "answer": false,
      "explanation": "Phản ví dụ: hai tam giác chung đúng một đỉnh. Mọi bậc đều chẵn nhưng đỉnh chung là đỉnh cắt, nên không thể có chu trình Hamilton."
    },
    {
      "id": "q9-9",
      "question": "Two graphs are isomorphic if they have the same number of vertices and edges.",
      "questionVi": "Hai đồ thị đẳng cấu nếu có cùng số đỉnh và số cạnh.",
      "answer": false,
      "explanation": "Đây chỉ là điều kiện cần. Ví dụ C₆ và hai tam giác rời nhau cùng có 6 đỉnh, 6 cạnh nhưng khác tính liên thông."
    },
    {
      "id": "q9-10",
      "question": "Dijkstra's algorithm finds shortest paths in a weighted graph with nonnegative edge weights.",
      "questionVi": "Dijkstra tìm đường ngắn nhất trong đồ thị có trọng số không âm.",
      "answer": true,
      "explanation": "Trọng số không âm bảo đảm tính đúng đắn của việc chốt nhãn nhỏ nhất."
    },
    {
      "id": "q9-11",
      "question": "The n-cube Qₙ has 2ⁿ vertices and each vertex has degree n.",
      "questionVi": "Qₙ có 2ⁿ đỉnh và mỗi đỉnh có bậc n.",
      "answer": true,
      "explanation": "Có 2ⁿ chuỗi n bit; đổi một trong n bit tạo ra n đỉnh kề."
    },
    {
      "id": "q9-12",
      "question": "A strongly connected directed graph is also weakly connected.",
      "questionVi": "Đồ thị có hướng liên thông mạnh cũng liên thông yếu.",
      "answer": true,
      "explanation": "Bỏ hướng vẫn giữ các kết nối; chiều ngược lại không luôn đúng."
    },
    {
      "id": "q9-13",
      "question": "The complete bipartite graph Kₘ,ₙ has m + n vertices and mn edges.",
      "questionVi": "Kₘ,ₙ có m + n đỉnh và mn cạnh.",
      "answer": true,
      "explanation": "Mỗi đỉnh trong phía m đỉnh nối với mọi đỉnh trong phía n đỉnh."
    },
    {
      "id": "q9-14",
      "question": "A cut edge (bridge) is always incident to a cut vertex.",
      "questionVi": "Mọi cầu đều liên thuộc với một đỉnh cắt.",
      "answer": false,
      "explanation": "Phản ví dụ K₂: cạnh duy nhất là cầu nhưng xóa một đỉnh vẫn còn một thành phần, nên không đỉnh nào là đỉnh cắt."
    },
    {
      "id": "q9-15",
      "question": "The number of walks of length r from vertex i to vertex j equals the (i,j)-entry of Aʳ.",
      "questionVi": "Số hành trình độ dài r từ i đến j bằng phần tử (i,j) của Aʳ.",
      "answer": true,
      "explanation": "Lũy thừa ma trận kề đếm hành trình cho phép lặp đỉnh và cạnh, với r nguyên không âm và theo quy ước ma trận của chương."
    },
    {
      "id": "q9-16",
      "question": "A crossing in one drawing proves that the graph is nonplanar.",
      "questionVi": "Một hình vẽ có cạnh cắt nhau chứng minh đồ thị không phẳng.",
      "answer": false,
      "explanation": "Cần không thể vẽ lại không giao. K₄ có bản vẽ phẳng dù hình vuông với hai đường chéo có giao."
    },
    {
      "id": "q9-17",
      "question": "A connected planar graph with 6 vertices and 9 edges has 5 faces.",
      "questionVi": "Đồ thị phẳng liên thông có 6 đỉnh, 9 cạnh thì có 5 miền.",
      "answer": true,
      "explanation": "f=2−v+e=2−6+9=5, kể cả miền ngoài."
    },
    {
      "id": "q9-18",
      "question": "Failing Dirac’s condition proves that a graph has no Hamilton circuit.",
      "questionVi": "Không thỏa điều kiện Dirac chứng minh đồ thị không có chu trình Hamilton.",
      "answer": false,
      "explanation": "Dirac là điều kiện đủ; C₅ có chu trình Hamilton nhưng không thỏa điều kiện này."
    },
    {
      "id": "q9-19",
      "question": "The chromatic number of C₅ is 3.",
      "questionVi": "Sắc số của C₅ bằng 3.",
      "answer": true,
      "explanation": "Chu trình lẻ không thể tô hai màu và có cách tô ba màu."
    }
  ]
};
