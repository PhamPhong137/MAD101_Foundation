import type { Chapter } from '../../types';

export const chapter7: Chapter = {
  id: 'chapter-7',
  number: 7,
  title: 'Advanced Counting Techniques',
  titleVi: 'Kỹ thuật đếm nâng cao',
  description: "Quan hệ truy hồi, chia để trị và định lý Master. Học ý tưởng → đọc ký hiệu → làm ví dụ → tự kiểm tra.",
  icon: '🐰',
  color: 'from-pink-500 to-rose-500',
  topics: [
    {
      "id": "recurrence-relations",
      "title": "Quan hệ truy hồi (Recurrence Relations)",
      "content": [
        {
          "type": "text",
          "title": "Hiểu ý tưởng trước",
          "content": "Truy hồi mô tả “bước sau dựa trên bước trước”, còn công thức tường minh tính thẳng số hạng thứ n. Trước hết phải xác định đang đếm gì và giá trị ban đầu."
        },
        {
          "type": "note",
          "title": "Ký hiệu cần đọc được",
          "content": [
            "aₙ: số hạng ở chỉ số n; a₀,a₁,…: điều kiện đầu; “bậc k” dùng tối đa k số hạng trước.",
            "n−1 là giảm một đơn vị, còn n/2 là giảm theo tỉ lệ; hai dạng này cần cách giải khác nhau."
          ]
        },
        {
          "type": "text",
          "content": "Quan hệ truy hồi (Recurrence Relation) xác định các số hạng của một dãy thông qua những số hạng trước đó. Cần cho đủ giá trị ban đầu để xác định dãy."
        },
        {
          "type": "example",
          "title": "Ví dụ 1: Lãi kép (Compound Interest)",
          "content": [
            "1. Dữ kiện\nGửi 10.000, lãi suất 11%/năm, ghép lãi hằng năm trong 30 năm; không thêm hoặc rút tiền.",
            "2. Lập truy hồi\nP(0) = 10000; P(n) = P(n−1) + 0,11P(n−1) = 1,11P(n−1).",
            "3. Công thức và kết quả\nP(n) = 10000 × 1,11ⁿ.\nP(30) ≈ 228.922,97 (cùng đơn vị với khoản gửi ban đầu)."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ 2: Bài toán thỏ — Mỗi cặp sinh k cặp con",
          "content": [
            "1. Mô hình tổng quát\nBan đầu có một cặp thỏ non; mỗi cặp từ 2 tháng tuổi sinh k cặp thỏ con mỗi tháng; không có thỏ chết.\nk là số nguyên dương, đếm số cặp con do mỗi cặp trưởng thành sinh ra trong một tháng.",
            "2. Đại lượng và giá trị cơ sở\nFₙ là tổng số cặp thỏ ở tháng n. Quy ước tháng 1 có một cặp mới sinh; tháng 2 chưa sinh sản; bắt đầu sinh ở tháng 3.\nF₁ = 1, F₂ = 1. Số cá thể thỏ là 2Fₙ.",
            "3. Lập truy hồi tổng quát\nFₙ = Fₙ₋₁ + kFₙ₋₂ (n ≥ 3).\nCặp cũ còn sống: Fₙ₋₁. Những cặp đã có ở tháng n−2 đều đủ tuổi sinh sản ở tháng n; mỗi cặp sinh k cặp con nên có kFₙ₋₂ cặp mới.",
            "4. Ví dụ k = 2\nF₁ = 1; F₂ = 1; F₃ = 1 + 2×1 = 3; F₄ = 3 + 2×1 = 5; F₅ = 5 + 2×3 = 11.\nDãy số cặp: 1, 1, 3, 5, 11, 21, 43, …",
            "5. Fibonacci là trường hợp k = 1\nMỗi cặp trưởng thành sinh một cặp con mỗi tháng: Fₙ = Fₙ₋₁ + Fₙ₋₂.\nDãy số cặp: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, …"
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ 3: Tháp Hà Nội (Tower of Hanoi)",
          "content": [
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
          "type": "example",
          "title": "Ví dụ 4: Chuỗi bit không có hai số 0 liên tiếp",
          "content": [
            "1. Mục tiêu và cơ sở\naₙ là số chuỗi n bit không có hai số 0 liên tiếp.\na₀ = 1 (chuỗi rỗng); a₁ = 2; a₂ = 3.",
            "2. Chia theo phần cuối — n ≥ 2\nKết thúc bằng 1: nối 1 vào một chuỗi hợp lệ dài n−1 → aₙ₋₁ cách.\nKết thúc bằng 0: phải kết thúc bằng 10 → aₙ₋₂ cách.",
            "3. Kết quả\naₙ = aₙ₋₁ + aₙ₋₂ = Fₙ₊₂.\na₁₀ = F₁₂ = 144."
          ]
        }
      ]
    },
    {
      "id": "solving-linear-recurrences",
      "title": "Giải truy hồi tuyến tính (Solving Linear Recurrences)",
      "content": [
        {
          "type": "text",
          "title": "Nhận dạng trước khi giải",
          "content": "aₙ=3aₙ₋₁ là nhân lặp nên thử dạng rⁿ. Khi dùng hai số hạng trước, nghiệm thường là tổng các lũy thừa; điều kiện đầu quyết định các hệ số."
        },
        {
          "type": "theorem",
          "title": "Bậc hai thuần nhất, hệ số hằng",
          "content": [
            "Xét aₙ=c₁aₙ₋₁+c₂aₙ₋₂, n≥2, c₂≠0. “Tuyến tính” vì các số hạng chỉ ở lũy thừa 1; “thuần nhất” vì không có số hạng độc lập theo n.",
            "Thử aₙ=rⁿ dẫn tới phương trình đặc trưng r²−c₁r−c₂=0. Nếu có hai nghiệm thực phân biệt r₁,r₂: aₙ=αr₁ⁿ+βr₂ⁿ.",
            "Nếu nghiệm thực kép r₀: aₙ=(α+βn)r₀ⁿ. Dùng hai điều kiện đầu tìm α,β. Đây là các trường hợp thực; nghiệm phức cần dạng tổng quát riêng."
          ]
        },
        {
          "type": "example",
          "title": "Hai nghiệm khác nhau — Làm đủ bốn bước",
          "content": [
            "Đề: a₀=2, a₁=5; aₙ=3aₙ₋₁−2aₙ₋₂.",
            "1. Đặc trưng: r²−3r+2=(r−1)(r−2)=0.",
            "2. Dạng nghiệm: aₙ=α+β2ⁿ.",
            "3. Điều kiện đầu: α+β=2; α+2β=5 ⇒ β=3, α=−1.",
            "4. Kết quả aₙ=3×2ⁿ−1. Kiểm tra a₂=11, cũng bằng 3×5−2×2."
          ]
        },
        {
          "type": "example",
          "title": "Nghiệm kép — Không quên hệ số n",
          "content": [
            "Đề: a₀=1, a₁=4; aₙ=4aₙ₋₁−4aₙ₋₂.",
            "r²−4r+4=(r−2)² nên aₙ=(α+βn)2ⁿ.",
            "a₀=1 ⇒ α=1; a₁=4 ⇒ 2(1+β)=4 ⇒ β=1. Vậy aₙ=(1+n)2ⁿ."
          ]
        },
        {
          "type": "theorem",
          "title": "Không thuần nhất (Nonhomogeneous)",
          "content": [
            "Với aₙ=c₁aₙ₋₁+…+cₖaₙ₋ₖ+g(n), nghiệm tổng quát bằng nghiệm thuần nhất cộng một nghiệm riêng.",
            "Nếu g(n)=P(n)sⁿ, trong đó P là đa thức bậc d và s≠0, thử Q(n)sⁿ với Q là đa thức bậc d chưa biết hệ số. Nếu s là nghiệm đặc trưng bội m, nhân dạng thử với nᵐ trước khi thế."
          ]
        },
        {
          "type": "example",
          "title": "Cộng hằng số và trường hợp cộng hưởng",
          "content": [
            "aₙ=2aₙ₋₁+3, a₀=1. Thử nghiệm riêng A: A=2A+3 ⇒ A=−3. Nghiệm chung C2ⁿ−3; a₀=1 ⇒ C=4. Kết quả aₙ=4×2ⁿ−3.",
            "aₙ=aₙ₋₁+2, a₀=0. Không thể thử nghiệm riêng hằng vì 1 là nghiệm đặc trưng. Thử An: An=A(n−1)+2 ⇒ A=2, nên aₙ=2n."
          ]
        },
        {
          "type": "note",
          "title": "Bước kiểm tra cuối",
          "content": "Thế lại cả công thức truy hồi lẫn mọi điều kiện đầu. Đúng vài số hạng là bước kiểm tra nhanh, chưa thay thế chứng minh công thức cho mọi n."
        }
      ]
    },
    {
      "id": "banking-problems",
      "title": "Mô hình ngân hàng (Banking Models) — Công thức và ví dụ",
      "content": [
        {
          "type": "text",
          "title": "Cách học phần này",
          "content": "Học trước lãi đơn, lãi kép, hiện giá, gửi góp và trả góp. Nhãn [Nâng cao] đánh dấu phần mở rộng: khai triển công thức, dư nợ sau nhiều kỳ, ghép lãi trong năm, EAR, ghép liên tục và logarit. Các ví dụ bên dưới được đánh số để đối chiếu từng dạng."
        },
        {
          "type": "text",
          "title": "Ký hiệu và giả thiết",
          "content": "P là vốn ban đầu; r là lãi suất mỗi kỳ dạng thập phân (8% = 0,08); n là số kỳ; Aₙ là số dư sau n kỳ; M là khoản gửi hoặc trả đều mỗi kỳ. Các công thức dưới giả sử lãi suất cố định, không tính phí và thuế."
        },
        {
          "type": "theorem",
          "title": "Một truy hồi dùng cho nhiều bài toán",
          "content": [
            "A₀ = P; Aₖ = (1 + r)Aₖ₋₁ + C, với C là dòng tiền cố định vào cuối mỗi kỳ.",
            "Hiểu đơn giản: số dư mới = số dư cũ + lãi của kỳ đó + tiền gửi thêm (hoặc trừ tiền trả).",
            "C = 0: gửi một lần. C = M: gửi thêm cuối kỳ. C = −M: vay và trả góp cuối kỳ."
          ]
        },
        {
          "type": "formula",
          "title": "Công thức tổng quát (r ≠ 0)",
          "content": [
            "Aₙ = P(1 + r)ⁿ + C · [(1 + r)ⁿ − 1] / r",
            "Nếu r = 0: Aₙ = P + nC."
          ]
        },
        {
          "type": "example",
          "title": "[Nâng cao] Vì sao có công thức này?",
          "content": [
            "Khai triển vài kỳ\nĐặt q = 1 + r. A₁ = Pq + C; A₂ = Pq² + Cq + C; A₃ = Pq³ + Cq² + Cq + C.",
            "Nhận ra tổng cấp số nhân\nAₙ = Pqⁿ + C(1 + q + ⋯ + qⁿ⁻¹).\nVới q ≠ 1, tổng trong ngoặc bằng (qⁿ − 1)/(q − 1). Thay q = 1 + r được công thức trên.",
            "Liên hệ quy nạp ở Chương 4\nCơ sở n = 0 cho A₀ = P. Giả sử công thức đúng ở k; thay vào Aₖ₊₁ = (1 + r)Aₖ + C rồi thu gọn sẽ được công thức ở k + 1."
          ]
        },
        {
          "type": "table",
          "title": "Chọn công thức theo đề bài",
          "content": {
            "headers": [
              "Dạng bài",
              "Công thức",
              "Cách hiểu"
            ],
            "rows": [
              [
                "Lãi đơn",
                "I = Prn; Aₙ = P(1 + rn)",
                "Mỗi kỳ chỉ nhận lãi Pr trên vốn gốc; không nhập lãi vào vốn."
              ],
              [
                "Lãi kép, gửi một lần",
                "Aₙ = P(1 + r)ⁿ",
                "Mỗi kỳ nhân số dư với 1 + r."
              ],
              [
                "Hiện giá",
                "P = Aₙ / (1 + r)ⁿ",
                "Muốn có Aₙ sau n kỳ thì hiện tại cần gửi P."
              ],
              [
                "Gửi M cuối mỗi kỳ, vốn đầu bằng 0",
                "Aₙ = M[(1 + r)ⁿ − 1] / r",
                "Đo số dư ngay sau lần gửi thứ n; lần gửi cuối chưa hưởng lãi."
              ],
              [
                "Gửi M đầu mỗi kỳ, vốn đầu bằng 0",
                "Aₙ = M[(1 + r)ⁿ − 1](1 + r) / r",
                "Đo ở cuối kỳ n; mỗi khoản gửi hưởng thêm một kỳ lãi."
              ],
              [
                "Vay P, trả M cuối mỗi kỳ",
                "M = Pr / [1 − (1 + r)⁻ⁿ]",
                "Trả đều n kỳ để dư nợ cuối cùng bằng 0."
              ],
              [
                "Tìm vốn vay theo khoản trả M",
                "P = M[1 − (1 + r)⁻ⁿ] / r",
                "Giá trị hiện tại của n khoản trả cuối kỳ."
              ],
              [
                "Dư nợ sau k lần trả",
                "Bₖ = P(1 + r)ᵏ − M[(1 + r)ᵏ − 1] / r",
                "B₀ = P; Bₖ = (1 + r)Bₖ₋₁ − M; 0 ≤ k ≤ n."
              ]
            ]
          }
        },
        {
          "type": "note",
          "title": "Trường hợp không có lãi",
          "content": "Các công thức có phép chia cho r ở bảng trên dùng khi r ≠ 0. Nếu r = 0: gửi góp Aₙ = nM (cộng P nếu có vốn đầu); trả góp M = P/n với n > 0; vốn vay P = nM; dư nợ Bₖ = P − kM."
        },
        {
          "type": "formula",
          "title": "[Nâng cao] Ghép lãi nhiều lần trong năm",
          "content": [
            "Gọi j là lãi suất danh nghĩa năm, m là số lần ghép mỗi năm, t là số năm: r = j/m; n = mt.",
            "A = P(1 + j/m)^(mt)",
            "Lãi suất thực hiệu dụng năm: EAR = (1 + j/m)^m − 1",
            "Ghép liên tục: A = Pe^(jt)"
          ]
        },
        {
          "type": "formula",
          "title": "[Nâng cao] Bao lâu để đạt số tiền mục tiêu?",
          "content": [
            "Gửi một lần, r > 0, A ≥ P > 0: n = ln(A/P) / ln(1 + r).",
            "Nếu chỉ ghép lãi theo kỳ nguyên: làm tròn n lên để đạt ít nhất A.",
            "Quy tắc 72: thời gian gấp đôi ≈ 72 / lãi suất % mỗi năm. Đây là mẹo ước lượng; công thức logarit cho kết quả chính xác theo mô hình."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ 1: Gửi 100 triệu, 6%/năm trong 5 năm",
          "content": [
            "Lãi đơn\nA = 100(1 + 0,06 × 5) = 130 triệu đồng.",
            "Lãi kép hằng năm\nA = 100(1,06)⁵ ≈ 133,82 triệu đồng. Tiền lãi ≈ 33,82 triệu đồng."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ 2: Có 100 triệu và gửi thêm 2 triệu cuối mỗi tháng",
          "content": [
            "Chọn đúng kỳ\nGiả sử lãi suất danh nghĩa năm 6%, ghép hằng tháng: r = 0,06/12 = 0,005; n = 12; P = 100; C = 2 (đơn vị triệu đồng).",
            "Áp dụng công thức chung\nA₁₂ = 100(1,005)¹² + 2[(1,005)¹² − 1]/0,005 ≈ 130,84 triệu đồng.",
            "Tách gốc và lãi\nTổng tiền tự gửi = 100 + 12 × 2 = 124 triệu. Tiền lãi ≈ 6,84 triệu đồng."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ 3: Vay 100 triệu, trả đều trong 12 tháng",
          "content": [
            "Dữ kiện\nGiả sử lãi 0,5%/tháng trên dư nợ, trả cuối tháng: P = 100; r = 0,005; n = 12.",
            "Khoản trả hằng tháng\nM = 100 × 0,005 / [1 − (1,005)⁻¹²] ≈ 8,607 triệu đồng/tháng.",
            "Kiểm tra tháng đầu\nLãi = 100 × 0,005 = 0,5 triệu. Gốc trả ≈ 8,607 − 0,5 = 8,107 triệu. Dư nợ B₁ ≈ 91,893 triệu. Tính bằng M chưa làm tròn sẽ cho B₁₂ = 0."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ 4: Hiện giá — Muốn có 200 triệu sau 5 năm",
          "content": [
            "Dữ kiện\nGửi một lần, ghép lãi hằng năm 6%: A = 200; r = 0,06; n = 5 (đơn vị triệu đồng).",
            "Tìm vốn cần gửi\nP = A/(1 + r)ⁿ = 200/(1,06)⁵ ≈ 149,45 triệu đồng.",
            "Hiểu kết quả\nTheo mô hình, gửi khoảng 149,45 triệu hôm nay sẽ đạt khoảng 200 triệu sau 5 năm. Khi cần đạt ít nhất mục tiêu, dùng kết quả chưa làm tròn để xác định khoản gửi."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ 5: Gửi đầu kỳ và cuối kỳ — Mỗi tháng 2 triệu",
          "content": [
            "Dữ kiện\nKhông có vốn ban đầu; M = 2 triệu; r = 0,005/tháng; n = 12 tháng. So sánh số dư tại cuối tháng 12.",
            "Gửi cuối tháng\nGửi tại cuối các tháng 1 đến 12: A = 2[(1,005)¹² − 1]/0,005 ≈ 24,671 triệu đồng. Khoản gửi cuối cùng chưa hưởng lãi.",
            "Gửi đầu tháng\nGửi tại đầu các tháng 1 đến 12: A = 2[(1,005)¹² − 1](1,005)/0,005 ≈ 24,794 triệu đồng.",
            "So sánh\nCùng gửi tổng cộng 24 triệu; gửi đầu kỳ nhận thêm khoảng 0,123 triệu (123.356 đồng) vì mỗi khoản hưởng thêm một tháng lãi."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ 6: Mỗi tháng trả được 5 triệu thì vay được bao nhiêu?",
          "content": [
            "Dữ kiện\nTrả cuối tháng, M = 5 triệu; lãi r = 0,005/tháng; n = 24 tháng.",
            "Tìm vốn vay\nP = M[1 − (1 + r)⁻ⁿ]/r = 5[1 − (1,005)⁻²⁴]/0,005 ≈ 112,81 triệu đồng.",
            "Hiểu kết quả\nTheo mô hình không phí, khoản vay khoảng 112,81 triệu được trả hết bằng 24 khoản trả 5 triệu cuối tháng. Tổng trả là 120 triệu, gồm khoảng 7,19 triệu tiền lãi."
          ]
        },
        {
          "type": "example",
          "title": "[Nâng cao] Ví dụ 7: Dư nợ sau 6 lần trả",
          "content": [
            "Dùng khoản vay ở ví dụ 3\nP = 100 triệu; r = 0,005/tháng; M = 100 × 0,005/[1 − (1,005)⁻¹²]. Giữ M chưa làm tròn khi tính.",
            "Áp dụng công thức đóng\nB₆ = 100(1,005)⁶ − M[(1,005)⁶ − 1]/0,005 ≈ 50,748 triệu đồng.",
            "Thời điểm đo\nĐây là dư nợ ngay sau lần trả thứ 6. Có thể kiểm tra bằng cách lặp Bₖ = 1,005Bₖ₋₁ − M sáu lần từ B₀ = 100."
          ]
        },
        {
          "type": "example",
          "title": "[Nâng cao] Ví dụ 8: Ghép lãi hằng tháng và EAR",
          "content": [
            "Dữ kiện\nGửi P = 100 triệu; lãi suất danh nghĩa năm j = 6%; ghép m = 12 lần/năm; t = 1 năm.",
            "Tổng tiền\nA = 100(1 + 0,06/12)¹² ≈ 106,168 triệu đồng.",
            "Lãi suất hiệu dụng năm\nEAR = (1 + 0,06/12)¹² − 1 ≈ 0,061678 = 6,1678%/năm. EAR lớn hơn 6% vì lãi được nhập vốn mỗi tháng."
          ]
        },
        {
          "type": "example",
          "title": "[Nâng cao] Ví dụ 9: Ghép lãi liên tục",
          "content": [
            "Dữ kiện\nP = 100 triệu; lãi suất ghép liên tục j = 0,06/năm; t = 5 năm.",
            "Áp dụng công thức\nA = Pe^(jt) = 100e^(0,06 × 5) ≈ 134,99 triệu đồng.",
            "So sánh cùng mức lãi suất 6%\nGhép hằng năm ở ví dụ 1 cho khoảng 133,82 triệu. Ghép liên tục là mô hình giới hạn khi số lần ghép mỗi năm tăng vô hạn."
          ]
        },
        {
          "type": "example",
          "title": "[Nâng cao] Ví dụ 10: Bao lâu để 100 triệu thành 200 triệu?",
          "content": [
            "Dữ kiện\nGửi một lần; P = 100; A = 200 triệu; r = 0,06/năm; ghép lãi hằng năm.",
            "Giải bằng logarit\nn = ln(200/100)/ln(1,06) ≈ 11,896 kỳ. Vì chỉ ghép vào cuối mỗi năm, cần 12 năm để đạt ít nhất 200 triệu.",
            "Kiểm tra làm tròn\nSau 11 năm: 100(1,06)¹¹ ≈ 189,83 triệu. Sau 12 năm: 100(1,06)¹² ≈ 201,22 triệu.",
            "Quy tắc 72\nThời gian gấp đôi ước lượng ≈ 72/6 = 12 năm; gần với kết quả logarit. Đây là phép ước lượng, không thay cho bước kiểm tra kỳ nguyên."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ 11: Khi lãi suất bằng 0",
          "content": [
            "Gửi góp\nP = 10 triệu; M = 2 triệu mỗi tháng; n = 12; r = 0. A₁₂ = P + nM = 10 + 12 × 2 = 34 triệu. Gửi đầu hay cuối kỳ cho cùng kết quả vì không có lãi.",
            "Trả góp\nVay P = 120 triệu trong n = 12 tháng, không lãi và không phí: M = P/n = 10 triệu/tháng. Ngược lại, trả 10 triệu/tháng trong 12 tháng tương ứng vốn vay P = nM = 120 triệu.",
            "Dư nợ\nSau k = 5 lần trả: B₅ = P − kM = 120 − 5 × 10 = 70 triệu. Không thay r = 0 vào các biểu thức có chia cho r."
          ]
        },
        {
          "type": "example",
          "title": "[Nâng cao] Ví dụ 12: Đổi lãi suất hiệu dụng năm sang tháng",
          "content": [
            "Dữ kiện\nLãi suất hiệu dụng năm i = 6%. Tìm lãi suất tháng tương đương khi ghép hằng tháng.",
            "Đổi đúng công thức\nr = (1 + i)^(1/12) − 1 = (1,06)^(1/12) − 1 ≈ 0,00486755 = 0,486755%/tháng.",
            "Kiểm tra\n(1 + r)¹² = 1,06: gửi 100 triệu sẽ thành 106 triệu sau một năm. Dùng 6%/12 = 0,5%/tháng sẽ cho khoảng 106,168 triệu, tương ứng lãi suất hiệu dụng khác."
          ]
        },
        {
          "type": "note",
          "title": "Cách đọc đề để tránh nhầm",
          "content": [
            "r và n phải cùng đơn vị kỳ. Chỉ lấy lãi năm chia 12 khi đề cho lãi suất danh nghĩa năm ghép hằng tháng. Nếu đề cho lãi suất hiệu dụng năm i, lãi tháng tương đương là (1 + i)^(1/12) − 1.",
            "Xác định tiền được gửi hoặc trả đầu kỳ hay cuối kỳ, và thời điểm đo số dư. Có vốn ban đầu và gửi đầu kỳ: cộng P(1 + r)ⁿ vào công thức gửi đầu kỳ trong bảng.",
            "Các mô hình trên không bao gồm quy ước tính lãi theo ngày hay phí của hợp đồng cụ thể. Khi tính toán, giữ đủ chữ số trung gian và chỉ làm tròn kết quả cuối."
          ]
        }
      ]
    },
    {
      "id": "divide-and-conquer",
      "title": "Chia để trị và quan hệ truy hồi (Divide-and-Conquer and Recurrence Relations)",
      "content": [
        {
          "type": "theorem",
          "title": "Truy hồi chia để trị (Divide-and-Conquer Recurrence)",
          "content": [
            "Thuật toán chia để trị thường có truy hồi T(n) = aT(n/b) + g(n).",
            "a là số bài toán con, b > 1 là hệ số giảm kích thước; g(n) là chi phí chia, ghép và xử lý ngoài các lời gọi con. Cần có trường hợp cơ sở và quy ước làm tròn kích thước."
          ]
        },
        {
          "type": "image",
          "title": "Merge Sort — Chia trước, trộn sau",
          "imageSrc": "/images/chapter7/merge-divide.svg",
          "content": "[4,1,3,2] tách thành [4,1] và [3,2], rồi các phần tử đơn. Trộn thành [1,4], [2,3], cuối cùng [1,2,3,4]. Mỗi tầng trộn xử lý tổng n phần tử; số tầng là log₂n khi n là lũy thừa của 2."
        },
        {
          "type": "example",
          "title": "Truy hồi sắp xếp trộn (Merge Sort)",
          "content": [
            "1. Mô hình thời gian\nT(1) = Θ(1). Hai bài toán con cỡ n/2, cộng thời gian trộn Θ(n).\nT(n) = 2T(n/2) + Θ(n) ⇒ T(n) = Θ(n log n).",
            "2. Đếm chính xác phép so sánh khóa trong trường hợp xấu nhất\nVới n = 2ᵏ: C(1) = 0; C(n) = 2C(n/2) + n−1.\nTrộn hai danh sách tổng n phần tử cần nhiều nhất n−1 phép so sánh khóa.",
            "3. Kết quả\nC(n) = n log₂ n − n + 1 khi n là lũy thừa của 2.\nKhông dùng cộng n như một số phép so sánh chính xác."
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Quan hệ truy hồi đơn giản",
          "content": [
            "1. Dữ kiện\nf(1)=2; f(n)=f(n/3)+1, xét n=3ᵏ.",
            "2. Tính lần lượt\nf(3)=3; f(9)=4; f(27)=5; f(81)=6.",
            "3. Công thức tổng quát\nSau k lần chia 3, về f(1): f(3ᵏ)=k+2."
          ]
        },
        {
          "type": "theorem",
          "title": "Định lý Master (Master Theorem)",
          "content": [
            "Xét T(n) = aT(n/b) + cnᵈ, với T(1) là hằng số dương, a ≥ 1, b > 1, c > 0, d ≥ 0.",
            "Dạng dưới xét n = bᵏ (k nguyên không âm; b nguyên ≥ 2). Các phép làm tròn cần được xử lý khi mở rộng ra mọi n."
          ]
        },
        {
          "type": "formula",
          "content": [
            "T(n) = Θ(nᵈ) nếu a < bᵈ",
            "T(n) = Θ(nᵈ log n) nếu a = bᵈ",
            "T(n) = Θ(n^(logᵦ a)) nếu a > bᵈ"
          ]
        },
        {
          "type": "example",
          "title": "Ví dụ: Áp dụng định lý Master",
          "content": [
            "(a) T(n)=2T(n/2)+n\na=2, b=2, d=1 ⇒ a=bᵈ.\nT(n)=Θ(n log n).",
            "(b) T(n)=4T(n/2)+n\na=4, b=2, d=1 ⇒ a>bᵈ.\nT(n)=Θ(n²).",
            "(c) T(n)=2T(n/2)+n²\na=2, b=2, d=2 ⇒ a<bᵈ.\nT(n)=Θ(n²)."
          ]
        },
        {
          "type": "theorem",
          "title": "Nhân nhanh Karatsuba (Fast Multiplication)",
          "content": [
            "Nhân thông thường hai số n bit có thời gian O(n²) theo mô hình phép toán bit.",
            "Để nhân hai số có tối đa 2n bit, tách a = 2ⁿA₁ + A₀ và b = 2ⁿB₁ + B₀; mỗi khối có tối đa n bit.",
            "ab = (2²ⁿ + 2ⁿ)A₁B₁ + 2ⁿ(A₁−A₀)(B₀−B₁) + (2ⁿ + 1)A₀B₀.",
            "Chỉ cần ba tích A₁B₁, A₀B₀, (A₁−A₀)(B₀−B₁), thay vì bốn tích của cách chia khối trực tiếp. Các phép cộng và dịch bit tốn O(n).",
            "Truy hồi thời gian: T(2n) = 3T(n) + Θ(n).",
            "Theo định lý Master: T(n) = Θ(n^(log₂ 3)), với log₂ 3 ≈ 1,585. O(n^1.6) là cận trên rộng hơn."
          ]
        },
        {
          "type": "note",
          "title": "Master: hiểu bằng tổng công việc mỗi tầng",
          "content": [
            "Ở tầng j có aʲ bài toán cỡ n/bʲ, chi phí ngoài đệ quy tổng cộng c nᵈ(a/bᵈ)ʲ.",
            "a/bᵈ<1: tầng đầu chi phối; =1: các tầng ngang nhau và có Θ(log n) tầng; >1: tầng sâu chi phối.",
            "Không dùng bảng cnᵈ trực tiếp cho g(n)=n log n hoặc T(n)=T(n−1)+n. Với dạng khác, khai triển truy hồi hoặc dùng định lý có giả thiết phù hợp."
          ]
        }
      ]
    },
    {
      "id": "generating-functions",
      "title": "Hàm sinh cơ bản (Generating Functions — Mở rộng)",
      "content": [
        {
          "type": "text",
          "title": "Lưu cả dãy trong một biểu thức",
          "content": "Dãy (a₀,a₁,…) được gói thành A(x)=a₀+a₁x+a₂x²+… . Hệ số của xⁿ lưu số cách hoặc giá trị aₙ; x ở đây là biến hình thức, không cần chọn một giá trị số."
        },
        {
          "type": "theorem",
          "title": "Đọc hệ số và nhân các lựa chọn",
          "content": [
            "Ký hiệu [xⁿ]A(x) là hệ số xⁿ. Dãy 1,1,1,… có hàm sinh 1/(1−x), hiểu như chuỗi hình thức.",
            "Nếu một loại vật có thể chọn 0,1,2,… lần, dùng 1+x+x²+…; nếu chỉ 0 hoặc 1 lần, dùng 1+x. Nhân các nhân tử rồi lấy hệ số tổng số vật cần chọn."
          ]
        },
        {
          "type": "example",
          "title": "Đếm với giới hạn trên",
          "content": [
            "Tìm số nghiệm 0≤a≤2, 0≤b≤2 của a+b=3.",
            "Mỗi biến góp 1+x+x² nên cần [x³](1+x+x²)². Các cặp tạo bậc 3 là x×x² và x²×x, nên hệ số bằng 2.",
            "Hai nghiệm là (1,2) và (2,1). Hàm sinh giữ được ràng buộc tối đa 2 mà công thức Stars and Bars cơ bản chưa xử lý."
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      "id": "q7-1",
      "question": "The Fibonacci sequence is defined by f₁ = f₂ = 1 and fₙ = fₙ₋₁ + fₙ₋₂ for n ≥ 3.",
      "questionVi": "Dãy Fibonacci có thể định nghĩa bằng f₁ = f₂ = 1 và fₙ = fₙ₋₁ + fₙ₋₂ với n ≥ 3.",
      "answer": true,
      "explanation": "Đây là cách đánh chỉ số từ 1; tương thích với quy ước F₀ = 0, F₁ = 1."
    },
    {
      "id": "q7-2",
      "question": "For n ≥ 1, the minimum number of moves to solve the Tower of Hanoi with n disks is 2ⁿ − 1.",
      "questionVi": "Với n ≥ 1, số bước ít nhất để giải Tháp Hà Nội với n đĩa là 2ⁿ − 1.",
      "answer": true,
      "explanation": "H₀ = 0 và Hₙ = 2Hₙ₋₁ + 1 cho Hₙ = 2ⁿ − 1. Từ “ít nhất” phân biệt lời giải tối ưu với lời giải có bước thừa."
    },
    {
      "id": "q7-3",
      "question": "Merge sort has worst-case time complexity Θ(n log n).",
      "questionVi": "Sắp xếp trộn có thời gian xấu nhất Θ(n log n).",
      "answer": true,
      "explanation": "Đây là cận chặt. O(n²) vẫn là cận trên hợp lệ nhưng rộng hơn."
    },
    {
      "id": "q7-4",
      "question": "For T(n) = aT(n/b) + cnᵈ with the assumptions stated in this chapter, a = bᵈ implies T(n) = Θ(nᵈ log n).",
      "questionVi": "Với T(n) = aT(n/b) + cnᵈ thỏa các giả thiết trong chương, a = bᵈ suy ra T(n) = Θ(nᵈ log n).",
      "answer": true,
      "explanation": "Đây là trường hợp cân bằng của định lý Master dạng số hạng đa thức."
    },
    {
      "id": "q7-5",
      "question": "The fast multiplication algorithm reduces complexity from O(n²) to approximately O(n^1.6).",
      "questionVi": "Nhân nhanh giảm thời gian từ O(n²) xuống một cận trên xấp xỉ O(n^1.6).",
      "answer": true,
      "explanation": "Karatsuba có thời gian Θ(n^(log₂ 3)), số mũ khoảng 1,585 nên cũng thuộc O(n^1.6)."
    },
    {
      "id": "q7-6",
      "question": "A divide-and-conquer recurrence has the form f(n) = af(n/b) + g(n).",
      "questionVi": "Truy hồi chia để trị có dạng f(n) = af(n/b) + g(n).",
      "answer": true,
      "explanation": "a bài toán con cỡ n/b và chi phí ngoài đệ quy g(n); cần thêm điều kiện cơ sở."
    },
    {
      "id": "q7-7",
      "question": "For n ≥ 0, the number of length-n bit strings without consecutive zeros is Fₙ₊₂, where F₀ = 0 and F₁ = 1.",
      "questionVi": "Với n ≥ 0, số chuỗi n bit không có hai số 0 liên tiếp là Fₙ₊₂, với F₀ = 0, F₁ = 1.",
      "answer": true,
      "explanation": "a₀ = 1, a₁ = 2 và aₙ = aₙ₋₁ + aₙ₋₂, nên là dãy Fibonacci dịch hai chỉ số."
    },
    {
      "id": "q7-8",
      "question": "If T(1) = 1 and T(n) = 4T(n/2) + n for n = 2ᵏ, then T(n) = O(n log n).",
      "questionVi": "Nếu T(1) = 1 và T(n) = 4T(n/2) + n với n = 2ᵏ thì T(n) = O(n log n).",
      "answer": false,
      "explanation": "a = 4 > 2¹, nên T(n) = Θ(n²). Tỉ số n²/(n log n) tăng vô hạn nên không thuộc O(n log n)."
    },
    {
      "id": "q7-9",
      "question": "With a fixed per-period rate r and no deposits or withdrawals, compound interest follows P(n) = (1+r)P(n−1).",
      "questionVi": "Với lãi suất mỗi kỳ r cố định và không gửi hoặc rút thêm, lãi kép có truy hồi P(n) = (1+r)P(n−1).",
      "answer": true,
      "explanation": "Số dư mỗi kỳ bằng số dư kỳ trước cộng lãi rP(n−1); r và chỉ số n phải dùng cùng đơn vị kỳ."
    },
    {
      "id": "q7-10",
      "question": "The Master Theorem can be applied to any recurrence relation.",
      "questionVi": "Định lý Master áp dụng được cho mọi quan hệ truy hồi.",
      "answer": false,
      "explanation": "Định lý yêu cầu dạng chia để trị và các giả thiết về số hạng ngoài đệ quy. Chương này dùng phiên bản số hạng cnᵈ."
    },
    {
      "id": "q7-11",
      "question": "If a₀=2, a₁=5 and aₙ=3aₙ₋₁−2aₙ₋₂, then aₙ=3·2ⁿ−1.",
      "questionVi": "Nếu a₀=2, a₁=5 và aₙ=3aₙ₋₁−2aₙ₋₂ thì aₙ=3·2ⁿ−1.",
      "answer": true,
      "explanation": "Các nghiệm đặc trưng là 1,2; điều kiện đầu cho α=−1, β=3."
    },
    {
      "id": "q7-12",
      "question": "A repeated characteristic root r gives only solutions of the form Crⁿ.",
      "questionVi": "Nghiệm đặc trưng kép r chỉ cho nghiệm dạng Crⁿ.",
      "answer": false,
      "explanation": "Với truy hồi bậc hai có nghiệm kép khác 0, cần dạng (α+βn)rⁿ để thỏa hai điều kiện đầu tổng quát."
    }
  ]
};
