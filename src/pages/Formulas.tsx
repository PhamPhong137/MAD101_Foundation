import { useEffect, useRef, useState } from 'react';
import { FileText, Copy, Check, Search } from 'lucide-react';
import { normalizeSearchText } from '../utils/search';

interface Formula {
    id: string;
    category: string;
    name: string;
    formula: string;
    description: string;
}

const formulas: Formula[] = [
    // Chapter 1 - Logic
    {
        id: 'neg',
        category: 'Logic',
        name: 'Phủ định',
        formula: '¬p',
        description: 'Đảo ngược giá trị chân lý của p'
    },
    {
        id: 'conj',
        category: 'Logic',
        name: 'Hội (AND)',
        formula: 'p ∧ q',
        description: 'Đúng khi cả p và q đều đúng'
    },
    {
        id: 'disj',
        category: 'Logic',
        name: 'Tuyển (OR)',
        formula: 'p ∨ q',
        description: 'Đúng khi ít nhất một trong p, q đúng'
    },
    {
        id: 'impl',
        category: 'Logic',
        name: 'Kéo theo',
        formula: 'p → q ≡ ¬p ∨ q',
        description: 'Sai chỉ khi p đúng và q sai'
    },
    {
        id: 'biconditional',
        category: 'Logic',
        name: 'Tương đương',
        formula: 'p ↔ q ≡ (p → q) ∧ (q → p)',
        description: 'Đúng khi p và q có cùng giá trị'
    },
    {
        id: 'demorgan1',
        category: 'Logic',
        name: 'De Morgan 1',
        formula: '¬(p ∧ q) ≡ ¬p ∨ ¬q',
        description: 'Phủ định của hội bằng tuyển các phủ định'
    },
    {
        id: 'demorgan2',
        category: 'Logic',
        name: 'De Morgan 2',
        formula: '¬(p ∨ q) ≡ ¬p ∧ ¬q',
        description: 'Phủ định của tuyển bằng hội các phủ định'
    },
    {
        id: 'contrapositive',
        category: 'Logic',
        name: 'Đảo phủ',
        formula: 'p → q ≡ ¬q → ¬p',
        description: 'Mệnh đề kéo theo tương đương với đảo phủ'
    },

    // Chapter 2 - Sets
    {
        id: 'powerset',
        category: 'Tập hợp',
        name: 'Tập lũy thừa',
        formula: '|P(A)| = 2^|A|',
        description: 'Số tập con của A'
    },
    {
        id: 'cardinality',
        category: 'Tập hợp',
        name: 'Nguyên lý bù trừ',
        formula: '|A ∪ B| = |A| + |B| - |A ∩ B|',
        description: 'Số phần tử của hợp hai tập hợp'
    },
    {
        id: 'func-count',
        category: 'Hàm số',
        name: 'Số hàm f: A → B',
        formula: 'n^m (|A|=m, |B|=n)',
        description: 'Tổng số hàm từ A đến B'
    },
    {
        id: 'injective-count',
        category: 'Hàm số',
        name: 'Số hàm đơn ánh',
        formula: 'm ≤ n: n!/(n−m)!; m > n: 0',
        description: 'f: A → B, |A| = m, |B| = n; m, n ≥ 1'
    },
    {
        id: 'surjective-count',
        category: 'Hàm số',
        name: 'Số hàm toàn ánh (Onto / Surjective)',
        formula: 'Σᵢ₌₀ⁿ (−1)ⁱ C(n,i)(n−i)ᵐ',
        description: 'f: A → B, |A| = m, |B| = n, m, n ≥ 1. Áp dụng khi m ≥ n; m < n thì có 0 hàm.'
    },
    {
        id: 'bijective-count',
        category: 'Hàm số',
        name: 'Số song ánh',
        formula: 'm = n: n!; m ≠ n: 0',
        description: 'Song ánh = đơn ánh và toàn ánh; |A| = m, |B| = n.'
    },

    // Chapter 3 - Algorithms
    {
        id: 'bigo',
        category: 'Big-O',
        name: 'Định nghĩa Big-O',
        formula: 'f(n) = O(g(n)) ⟺ |f(n)| ≤ C|g(n)|',
        description: 'Tồn tại C > 0 và n₀ với mọi n ≥ n₀'
    },
    {
        id: 'bigo-order',
        category: 'Big-O',
        name: 'Thứ tự tăng trưởng',
        formula: '1 < log n < n < n log n < n² < 2ⁿ < n!',
        description: 'So sánh độ phức tạp các hàm'
    },
    {
        id: 'mod-mult',
        category: 'Số học',
        name: 'Modular nhân',
        formula: '(ab) mod m = ((a mod m)(b mod m)) mod m',
        description: 'Tính chất nhân trong modular'
    },
    {
        id: 'gcd-lcm',
        category: 'Số học',
        name: 'GCD × LCM',
        formula: 'gcd(a,b) × lcm(a,b) = a × b',
        description: 'Áp dụng cho a, b là số nguyên dương.'
    },

    // Chapter 5 - Counting
    {
        id: 'permutation',
        category: 'Đếm',
        name: 'Hoán vị',
        formula: 'P(n,r) = n!/(n-r)!',
        description: 'Số cách sắp xếp r phần tử từ n'
    },
    {
        id: 'combination',
        category: 'Đếm',
        name: 'Tổ hợp',
        formula: 'C(n,r) = n!/(r!(n-r)!)',
        description: 'Số cách chọn r phần tử từ n'
    },
    {
        id: 'binomial',
        category: 'Đếm',
        name: 'Nhị thức Newton',
        formula: '(x+y)ⁿ = Σ C(n,k)xⁿ⁻ᵏyᵏ',
        description: 'Khai triển lũy thừa của tổng'
    },

    // Chapter 7 - Fibonacci
    {
        id: 'fibonacci',
        category: 'Đệ quy',
        name: 'Dãy Fibonacci',
        formula: 'f(n) = f(n-1) + f(n-2)',
        description: 'n ≥ 3, f(1) = f(2) = 1'
    },

    // Chapter 9 - Graphs
    {
        id: 'handshaking',
        category: 'Đồ thị',
        name: 'Handshaking Lemma',
        formula: 'Σdeg(v) = 2|E|',
        description: 'Tổng bậc = 2 × số cạnh'
    },
    {
        id: 'complete-graph',
        category: 'Đồ thị',
        name: 'Đồ thị đầy đủ Kₙ',
        formula: '|E| = n(n-1)/2',
        description: 'Số cạnh của đồ thị đầy đủ n đỉnh'
    },
    {
        id: 'bipartite',
        category: 'Đồ thị',
        name: 'Đồ thị hai phía đầy đủ Kₘ,ₙ',
        formula: '|E| = m × n',
        description: 'Mỗi đỉnh ở một phía nối với mọi đỉnh phía còn lại.'
    },

    // Chapter 10 - Trees
    {
        id: 'tree-edges',
        category: 'Cây',
        name: 'Số cạnh của cây',
        formula: '|E| = n - 1',
        description: 'Cây n đỉnh có n-1 cạnh'
    },
    {
        id: 'mary-tree',
        category: 'Cây',
        name: 'Full m-ary tree',
        formula: 'n = mi + 1',
        description: 'i đỉnh trong → n đỉnh tổng cộng'
    },
    {
        id: 'tree-leaves',
        category: 'Cây',
        name: 'Số lá tối đa',
        formula: 'l ≤ mʰ',
        description: 'Cây m-ary height h có tối đa mʰ lá'
    },
    {
        id: 'bst-search',
        category: 'Cây',
        name: 'BST — Cận dưới trường hợp xấu nhất',
        formula: 'C_max ≥ ⌈log₂(n+1)⌉',
        description: 'n khóa phân biệt; mỗi lần xét một đỉnh tính là một phép so sánh khóa. Không phải cận dưới cho từng lần tìm.'
    },
    {
        id: 'sorting-lower',
        category: 'Cây',
        name: 'Sắp xếp so sánh',
        formula: 'C_max ≥ ⌈log₂(n!)⌉',
        description: 'Cận dưới trường hợp xấu nhất khi sắp xếp n phần tử phân biệt bằng so sánh nhị phân.'
    },

    // Additional formulas from the expanded chapter exercises
    {
        id: 'algorithm-comparisons',
        category: 'Thuật toán',
        name: 'Số phép so sánh cơ bản',
        formula: 'Max: 2n−1; linear: 2i+1 (found), 2n+2 (not found); binary: 2⌈log₂ n⌉+2',
        description: 'Theo mô hình đếm phép so sánh trong bài giảng; i là vị trí tìm thấy.'
    },
    {
        id: 'euclidean-division',
        category: 'Số học',
        name: 'Phép chia Euclid',
        formula: 'a = dq + r, 0 ≤ r < d',
        description: 'Với a nguyên và số chia d > 0, thương q và số dư r là duy nhất.'
    },
    {
        id: 'bubble-sort-complexity',
        category: 'Big-O',
        name: 'Bubble sort — trường hợp xấu nhất',
        formula: 'T(n) = Θ(n²)',
        description: 'Số phép so sánh tăng bậc hai theo số phần tử.'
    },
    {
        id: 'merge-sort-complexity',
        category: 'Big-O',
        name: 'Merge sort',
        formula: 'T(n) = 2T(n/2) + Θ(n) = Θ(n log₂ n)',
        description: 'Chia thành hai nửa rồi trộn tuyến tính ở mỗi mức.'
    },
    {
        id: 'sum-of-squares',
        category: 'Đệ quy',
        name: 'Tổng bình phương',
        formula: 'Σₖ₌₁ⁿ k² = n(n+1)(2n+1)/6',
        description: 'Tổng các bình phương từ 1 đến n.'
    },
    {
        id: 'geometric-sum',
        category: 'Đệ quy',
        name: 'Tổng cấp số nhân',
        formula: 'Σₖ₌₀ⁿ 2ᵏ = 2ⁿ⁺¹ − 1',
        description: 'Tổng các lũy thừa của 2 từ 2⁰ đến 2ⁿ.'
    },
    {
        id: 'factorial-recursion',
        category: 'Đệ quy',
        name: 'Truy hồi giai thừa',
        formula: 'n! = n(n−1)!, 0! = 1',
        description: 'Định nghĩa đệ quy của giai thừa.'
    },
    {
        id: 'compound-interest',
        category: 'Đệ quy',
        name: 'Lãi kép',
        formula: 'P(n) = (1+r)P(n−1) = P(0)(1+r)ⁿ',
        description: 'Ghép lãi mỗi kỳ với lãi suất r; P(0) là số dư ban đầu.'
    },
    {
        id: 'rabbit-general-recurrence',
        category: 'Đệ quy',
        name: 'Mô hình thỏ tổng quát',
        formula: 'f(n) = f(n−1) + kf(n−2), f(0)=f(1)=1',
        description: 'Mỗi đôi trưởng thành sinh k đôi con mỗi tháng; k=1 cho dãy Fibonacci.'
    },
    {
        id: 'bitstrings-no-consecutive-zero',
        category: 'Đệ quy',
        name: 'Xâu bit không có hai số 0 liên tiếp',
        formula: 'a(n) = a(n−1) + a(n−2), a(1)=2, a(2)=3',
        description: 'a(n) đếm xâu bit độ dài n không chứa 00.'
    },
    {
        id: 'hanoi',
        category: 'Đệ quy',
        name: 'Tháp Hà Nội',
        formula: 'H(n) = 2H(n−1)+1 = 2ⁿ−1, H(0)=0',
        description: 'Số bước tối thiểu để chuyển n đĩa.'
    },
    {
        id: 'master-theorem',
        category: 'Big-O',
        name: 'Định lý Master',
        formula: 'T(n)=aT(n/b)+Θ(nᵈ): so sánh a với bᵈ',
        description: 'a<bᵈ: Θ(nᵈ); a=bᵈ: Θ(nᵈ log n); a>bᵈ: Θ(n^(logᵦ a)).'
    },
    {
        id: 'adjacency-walk-count',
        category: 'Đồ thị',
        name: 'Đếm đường đi bằng ma trận kề',
        formula: '(Aʳ)ᵢⱼ = số walk độ dài r từ vᵢ đến vⱼ',
        description: 'A là ma trận kề của đồ thị.'
    },
    {
        id: 'euler-conditions',
        category: 'Đồ thị',
        name: 'Điều kiện Euler',
        formula: 'Chu trình: mọi bậc chẵn; đường đi mở: đúng 2 bậc lẻ',
        description: 'Áp dụng cho đồ thị vô hướng liên thông có ít nhất một cạnh.'
    },
    {
        id: 'full-mary-leaves',
        category: 'Cây',
        name: 'Số lá của cây m-phân đầy đủ',
        formula: 'ℓ = (m−1)i + 1',
        description: 'i là số đỉnh trong và ℓ là số lá; tổng số đỉnh n=mi+1.'
    },
    {
        id: 'huffman-cost',
        category: 'Cây',
        name: 'Chi phí mã Huffman',
        formula: 'L = Σᵢ fᵢℓᵢ;  L̄ = Σᵢ pᵢℓᵢ',
        description: 'fᵢ là tần suất, pᵢ là xác suất và ℓᵢ là độ dài mã của ký tự i.'
    }
];

const categories = [...new Set(formulas.map(f => f.category))];

const Formulas = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [copyErrorId, setCopyErrorId] = useState<string | null>(null);
    const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const copyRequest = useRef(0);
    useEffect(() => () => {
        copyRequest.current += 1;
        if (copyTimer.current) clearTimeout(copyTimer.current);
    }, []);


    const normalizedQuery = normalizeSearchText(searchTerm);
    const filteredFormulas = formulas.filter(f => {
        const matchesSearch = normalizeSearchText(f.name).includes(normalizedQuery) ||
            normalizeSearchText(f.formula).includes(normalizedQuery) ||
            normalizeSearchText(f.description).includes(normalizedQuery);
        const matchesCategory = !selectedCategory || f.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const copyFormula = async (formula: Formula) => {
        const request = ++copyRequest.current;
        if (copyTimer.current) clearTimeout(copyTimer.current);
        setCopiedId(null);
        setCopyErrorId(null);
        try {
            if (!navigator.clipboard) throw new Error('Clipboard unavailable');
            await navigator.clipboard.writeText(formula.formula);
            if (request !== copyRequest.current) return;
            setCopiedId(formula.id);
            copyTimer.current = setTimeout(() => setCopiedId(null), 2000);
        } catch {
            if (request === copyRequest.current) setCopyErrorId(formula.id);
        }
    };

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-500/10 border border-primary-200 dark:border-primary-500/20 mb-6">
                        <FileText className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                        <span className="text-primary-700 dark:text-primary-400 font-medium">Tổng hợp công thức</span>
                    </div>
                    <h1 className="section-title">Công thức quan trọng</h1>
                    <p className="section-subtitle">
                        Tất cả công thức cần nhớ cho môn MAD101, được phân loại theo chủ đề
                    </p>
                </div>

                {/* Search and Filter */}
                <div className="flex flex-col gap-4 mb-8">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Tìm kiếm công thức..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 dark:focus:border-primary-500/50 transition-all"
                        />
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <button
                            aria-pressed={selectedCategory === null}
                            onClick={() => setSelectedCategory(null)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${!selectedCategory
                                    ? 'bg-primary-500 text-white'
                                    : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white'
                                }`}
                        >
                            Tất cả
                        </button>
                        {categories.map(category => (
                            <button
                                key={category}
                                aria-pressed={selectedCategory === category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${selectedCategory === category
                                        ? 'bg-primary-500 text-white'
                                        : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Formulas Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-5">
                    {filteredFormulas.map((formula, index) => (
                        <div
                            key={formula.id}
                            className="glass-card-hover min-w-0 p-5 sm:p-6 group animate-fade-in"
                            style={{ animationDelay: `${index * 30}ms` }}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <span className="text-xs px-2 py-1 rounded-full bg-primary-100 dark:bg-primary-500/20 text-primary-700 dark:text-primary-400">
                                        {formula.category}
                                    </span>
                                </div>
                                <button
                                    onClick={() => copyFormula(formula)}
                                    className="p-2 rounded-lg text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
                                    title="Copy công thức"
                                    aria-label={`Sao chép công thức ${formula.name}`}
                                >
                                    {copiedId === formula.id ? (
                                        <Check className="w-4 h-4 text-green-500" />
                                    ) : (
                                        <Copy className="w-4 h-4" />
                                    )}
                                </button>
                            </div>

                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{formula.name}</h3>

                            {copiedId === formula.id && <p role="status" className="mb-3 text-sm text-green-700 dark:text-green-400">Đã sao chép công thức.</p>}
                            {copyErrorId === formula.id && <p role="alert" className="mb-3 text-sm leading-6 text-rose-700 dark:text-rose-400">Không thể sao chép. Bạn có thể chọn và sao chép công thức bên dưới.</p>}
                            <div className="formula-box mb-3 overflow-x-auto leading-7">
                                <code className="text-primary-700 dark:text-primary-300">{formula.formula}</code>
                            </div>

                            <p className="text-sm text-gray-600 dark:text-gray-400">{formula.description}</p>
                        </div>
                    ))}
                </div>

                {filteredFormulas.length === 0 && (
                    <div className="text-center py-12">
                        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-100 dark:bg-white/5 flex items-center justify-center">
                            <FileText className="w-10 h-10 text-gray-400 dark:text-gray-500" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Không tìm thấy công thức</h3>
                        <p className="text-gray-600 dark:text-gray-400">Thử tìm với từ khóa hoặc danh mục khác</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Formulas;
