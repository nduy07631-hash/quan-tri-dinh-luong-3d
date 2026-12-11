export const BRANCHES = [
  {
    id: 0,
    num: '01',
    title: 'Cội nguồn & Bước ngoặt lịch sử',
    shortTitle: 'Cội nguồn & Lịch sử',
    thumb: './assets/branch-01.svg',
    slideStart: 0
  },
  {
    id: 1,
    num: '02',
    title: 'Khoa học Quản lý',
    shortTitle: 'Khoa học Quản lý',
    thumb: './assets/branch-02.svg',
    slideStart: 3
  },
  {
    id: 2,
    num: '03',
    title: 'Quản trị Vận hành',
    shortTitle: 'Quản trị Vận hành',
    thumb: './assets/branch-03.svg',
    slideStart: 6
  },
  {
    id: 3,
    num: '04',
    title: 'Hệ thống, Tình huống & 4.0',
    shortTitle: 'Hệ thống & 4.0',
    thumb: './assets/branch-04.svg',
    slideStart: 9
  },
  {
    id: 4,
    num: '05',
    title: 'Đánh giá & Tổng kết',
    shortTitle: 'Đánh giá & Tổng kết',
    thumb: './assets/branch-05.svg',
    slideStart: 12
  }
];

export const SLIDES = [
  // ==================== NHÁNH 1 ====================
  {
    id: '1.1',
    branchId: 0,
    theme: 'dark',
    type: 'timeline',
    eyebrow: 'NHÁNH 01 · SLIDE 1.1',
    title: 'Dòng chảy <span class="accent">kế thừa</span> lý thuyết',
    milestones: [
      {
        era: '3000–2500 TCN',
        short: 'Kim tự tháp Ai Cập',
        title: 'Manh nha hoạch định & kiểm soát quy mô lớn',
        detail:
          'Huy động hơn 100.000 công nhân trong ~20 năm đòi hỏi phân công lao động, dự trữ lương thực và kiểm soát tiến độ chặt chẽ.',
        highlight: '>100.000 công nhân · ~20 năm'
      },
      {
        era: '1780s–1850s',
        short: 'Cách mạng Công nghiệp',
        title: 'Nhà máy lớn, chuyên môn hóa & dự báo',
        detail:
          'Máy hơi nước và dây chuyền cơ khí thúc đẩy nhu cầu hoạch định sản lượng, tính toán chi phí và kiểm soát nguyên vật liệu.',
        highlight: 'Sản xuất công nghiệp quy mô lớn'
      },
      {
        era: 'Cuối TK 19 – Đầu 20',
        short: 'Trường phái Cổ điển',
        title: 'Quản trị Khoa học & Hành chính',
        detail:
          'Taylor, Gilbreth, Gantt tối ưu thao tác lao động; Fayol (14 nguyên tắc) và Weber chuẩn hóa bộ máy hành chính.',
        highlight: 'Taylor · Gilbreth · Gantt · Fayol (14 NT)'
      },
      {
        era: '1930s–1950s',
        short: 'Trường phái Hành vi',
        title: 'Đặt yếu tố con người làm trung tâm',
        detail:
          'Nghiên cứu Hawthorne (Elton Mayo), Tháp Maslow (1943) và Thuyết X–Y (McGregor) chứng minh năng suất gắn với tâm lý.',
        highlight: 'Mayo · Tháp Maslow (1943) · Thuyết X–Y'
      },
      {
        era: 'Thế chiến II',
        short: 'Quản trị Định lượng',
        title: 'Bước ngoặt ứng dụng Toán học quy mô lớn',
        detail:
          'Ứng dụng mô hình toán học, xác suất thống kê và máy tính để giải quyết bài toán tối ưu nguồn lực toàn hệ thống.',
        highlight: 'Nghiên cứu tác chiến → Doanh nghiệp'
      }
    ]
  },
  {
    id: '1.2',
    branchId: 0,
    theme: 'light',
    type: 'split-lightbox',
    eyebrow: 'NHÁNH 01 · SLIDE 1.2',
    title: 'Khởi nguồn từ <span class="accent">Thế chiến II</span>',
    bullets: [
      'Chính phủ & nhà khoa học Anh – Mỹ hợp tác giải bài toán tác chiến (Operations Research).',
      'Ứng dụng toán học vào hậu cần quân sự: cung ứng thiết bị và triển khai tàu ngầm.',
      'Hậu chiến: <strong>DuPont</strong> và <strong>General Electric</strong> áp dụng phân bổ nhân viên, chọn vị trí nhà máy và quy hoạch kho hàng.'
    ],
    image: './assets/ww2-or.svg',
    imageCaption: 'Mô hình hóa hậu cần và tuần tra tàu ngầm — Bấm để phóng to',
    popupTitle: 'Từ Chiến trường đến DuPont & General Electric',
    popupText:
      'Sau Thế chiến II, các chuyên gia Nghiên cứu tác chiến chuyển sang khu vực doanh nghiệp. DuPont phát triển mô hình lập lịch bảo trì nhà máy (tiền thân phương pháp đường găng CPM), còn General Electric ứng dụng mô hình toán để phân bổ nhân sự, chọn vị trí nhà máy và lập kế hoạch mạng lưới kho hàng.'
  },
  {
    id: '1.3',
    branchId: 0,
    theme: 'dark',
    type: 'pillars-3d',
    eyebrow: 'NHÁNH 01 · SLIDE 1.3',
    title: '3 Trụ cột của <span class="accent">Quản trị Định lượng</span>',
    cards: [
      {
        num: '01',
        icon: 'sigma',
        title: 'Mô hình toán học',
        summary: 'Đơn giản hóa hệ thống thực tế thành biến số, hàm mục tiêu và phương trình ràng buộc.',
        detail:
          'Cho phép mô phỏng nhiều kịch bản trước khi thực thi, biến bài toán quản trị phức tạp thành phép tính tường minh.'
      },
      {
        num: '02',
        icon: 'cpu',
        title: 'Máy tính làm công cụ',
        summary: 'Tăng tốc xử lý, tính toán chính xác trên quy mô dữ liệu lớn và nhiều biến số.',
        detail:
          'Máy tính giúp giải các bài toán quy hoạch hàng nghìn biến chỉ trong vài giây thay vì tính tay nhiều tháng.'
      },
      {
        num: '03',
        icon: 'trending-up',
        title: 'Kinh tế – Kỹ thuật',
        summary: 'Tối ưu hiệu quả chi phí, nguồn lực và ra quyết định dựa trên bằng chứng dữ liệu.',
        detail:
          'Đo lường minh bạch chi phí – lợi ích của từng phương án, giảm rủi ro từ phán đoán cảm tính.'
      }
    ],
    bridgeText: 'Chia thành 2 nhánh lớn: <strong>Khoa học Quản lý</strong> &amp; <strong>Quản trị Vận hành</strong>'
  },

  // ==================== NHÁNH 2 ====================
  {
    id: '2.1',
    branchId: 1,
    theme: 'light',
    type: 'compare-2',
    eyebrow: 'NHÁNH 02 · SLIDE 2.1',
    title: 'Bản chất &amp; <span class="accent">Phân biệt quan trọng</span>',
    warningBadge: 'Cảnh báo dễ nhầm lẫn: Khoa học Quản lý ≠ Quản trị theo khoa học (Taylor)',
    leftCol: {
      tag: 'Cổ điển · Đầu TK 20',
      title: 'Quản trị theo khoa học (Scientific Management)',
      author: 'Đại diện: Frederick W. Taylor',
      points: [
        'Chuẩn hóa và tối ưu thao tác cá nhân người lao động tại phân xưởng.',
        'Đo thời gian, định mức động tác và thưởng theo sản lượng.',
        'Trọng tâm: Năng suất lao động trực tiếp.'
      ]
    },
    rightCol: {
      tag: 'Định lượng · Hậu Thế chiến II',
      title: 'Khoa học Quản lý (Management Science)',
      author: 'Nền tảng: Toán học & Thống kê',
      points: [
        'Xây dựng mô hình toán học hỗ trợ quyết định quản trị phức tạp.',
        'Giải bài toán phân bổ nguồn lực, định tuyến, dự báo chiến lược.',
        'Trọng tâm: Phương án tối ưu toàn hệ thống.'
      ]
    }
  },
  {
    id: '2.2',
    branchId: 1,
    theme: 'dark',
    type: 'math-tools',
    eyebrow: 'NHÁNH 02 · SLIDE 2.2',
    title: 'Hệ công cụ <span class="accent">Toán học</span> cốt lõi',
    tools: [
      {
        name: 'Quy hoạch tuyến tính',
        en: 'Linear Programming',
        desc: 'Tối ưu nguồn lực hữu hạn để cực đại lợi nhuận hoặc cực tiểu chi phí.',
        formula: 'Max Z = c₁x₁ + c₂x₂   |   Ax ≤ b, x ≥ 0',
        example: 'Phân bổ ngân sách sản xuất hoặc phối trộn nguyên liệu với tổng chi phí thấp nhất.'
      },
      {
        name: 'Cây quyết định',
        en: 'Decision Tree',
        desc: 'So sánh phương án trong điều kiện rủi ro kèm xác suất xảy ra từng kịch bản.',
        formula: 'EMV = Σ (Pᵢ × Giá trịᵢ) − Chi phí đầu tư',
        example: 'Quyết định mở nhà máy mới ngay hay mở rộng từng giai đoạn theo xác suất nhu cầu.'
      },
      {
        name: 'Lý thuyết trò chơi',
        en: 'Game Theory',
        desc: 'Phân tích và dự đoán nước đi cạnh tranh qua lại giữa các đối thủ.',
        formula: 'Cân bằng Nash: uᵢ(sᵢ*, s₋ᵢ*) ≥ uᵢ(sᵢ, s₋ᵢ*)',
        example: 'Chiến lược định giá vé hàng không, đấu giá tần số hoặc khuyến mãi bán lẻ.'
      },
      {
        name: 'Thống kê & Dự báo',
        en: 'Statistics & Forecasting',
        desc: 'Phân tích hồi quy, dự báo xu hướng và nhu cầu thị trường tương lai.',
        formula: 'Ŷ = β₀ + β₁X₁ + β₂X₂ + ε',
        example: 'Dự báo doanh số theo mùa vụ để chủ động nguồn hàng và dòng tiền.'
      }
    ]
  },
  {
    id: '2.3',
    branchId: 1,
    theme: 'dark',
    type: 'sylva-cases',
    eyebrow: 'NHÁNH 02 · SLIDE 2.3',
    title: 'Case Study <span class="accent">thực tiễn</span>',
    subtitle: 'Bấm vào từng thẻ trắng để mở phân tích chi tiết',
    cases: [
      {
        title: 'Detroit Edison',
        region: 'Ngành Năng lượng · Hoa Kỳ',
        image: './assets/detroit-edison.svg',
        caption: 'Điều phối đội sửa chữa điện',
        summary:
          'Dùng mô hình toán tìm lộ trình tối ưu để điều phối đội sửa chữa khi xảy ra mất điện.',
        tags: ['Định tuyến tối ưu', 'Khôi phục lưới điện', 'Toán ứng dụng'],
        didYouKnow:
          'Thuật toán lộ trình rút ngắn rõ rệt thời gian tiếp cận điểm sự cố trong các đợt bão lớn.'
      },
      {
        title: 'Citizens Bank',
        region: 'Ngân hàng · New England',
        image: './assets/citizens-bank.svg',
        caption: 'Giao dịch viên theo từng khung giờ',
        summary:
          'Tính toán chính xác số giao dịch viên cần trực theo từng khung giờ trong ngày dựa trên dự báo lượng khách.',
        tags: ['Dự báo lưu lượng', 'Lịch trực nhân sự', 'Giảm thời gian chờ'],
        didYouKnow:
          'Ngân hàng vừa tối ưu chi phí nhân sự giờ vắng vừa giữ thời gian chờ giờ cao điểm ở mức thấp.'
      },
      {
        title: 'Grab / Uber',
        region: 'Kinh tế số · Hiện đại',
        image: './assets/grab-uber.svg',
        caption: 'Định giá động & Ghép chuyến',
        summary:
          'Thuật toán định giá động và ghép chuyến thời gian thực cân bằng cung tài xế – cầu hành khách.',
        tags: ['Ghép cặp thời gian thực', 'Surge Pricing', 'Tối ưu đô thị'],
        didYouKnow:
          'Hệ thống xử lý hàng triệu biến vị trí mỗi giây để tối thiểu quãng đường rỗng và thời gian đón khách.'
      }
    ]
  },

  // ==================== NHÁNH 3 ====================
  {
    id: '3.1',
    branchId: 2,
    theme: 'light',
    type: 'ops-scope',
    eyebrow: 'NHÁNH 03 · SLIDE 3.1',
    title: 'Quản trị Vận hành: <span class="accent">Khái niệm &amp; Phạm vi</span>',
    bullets: [
      'Giúp tổ chức sản xuất sản phẩm hoặc cung cấp dịch vụ hiệu quả hơn.',
      'Dùng toán học và thống kê ở mức <strong>đơn giản, thực dụng hơn</strong> Khoa học quản lý.',
      'Từ <strong>vật tư, kho bãi, sản xuất</strong> mở rộng sang <strong>Tài chính, Marketing và Nhân sự</strong>.'
    ],
    coreDomains: ['Vật tư', 'Kho bãi', 'Sản xuất'],
    expandedDomains: ['Tài chính', 'Marketing', 'Nhân sự', 'Dịch vụ']
  },
  {
    id: '3.2',
    branchId: 2,
    theme: 'light',
    type: 'ops-wheel-breakeven',
    eyebrow: 'NHÁNH 03 · SLIDE 3.2',
    title: 'Kỹ thuật <span class="accent">Vận hành</span> kinh điển',
    techniques: [
      {
        id: 'breakeven',
        num: '01',
        name: 'Phân tích hòa vốn (Break-even)',
        desc: 'Xác định điểm Doanh thu = Tổng chi phí. Kéo thử Định phí (F), Giá bán (P) và Biến phí (V)!',
        formula: 'Q* = F / (P − V)',
        interactive: true
      },
      {
        id: 'eoq',
        num: '02',
        name: 'Quản lý tồn kho (EOQ)',
        desc: 'Cân bằng chi phí lưu kho và chi phí đặt hàng để tìm lượng đặt tối ưu mỗi chu kỳ.',
        formula: 'EOQ = √(2 × D × S / H)',
        example: 'Giảm đồng thời rủi ro đứt hàng và chi phí ứ đọng vốn trong kho.'
      },
      {
        id: 'queuing',
        num: '03',
        name: 'Lý thuyết xếp hàng (Queuing)',
        desc: 'Rút ngắn thời gian chờ tại quầy giao dịch, bệnh viện và tổng đài chăm sóc khách hàng.',
        formula: 'Wq = λ / [μ(μ − λ)]',
        example: 'Xác định số quầy phục vụ tối ưu theo tốc độ khách đến từng khung giờ.'
      },
      {
        id: 'pert',
        num: '04',
        name: 'Mô phỏng & PERT / CPM',
        desc: 'Kiểm thử kịch bản rủi ro và tối ưu tiến độ dự án qua đường găng thời gian.',
        formula: 'Te = (a + 4m + b) / 6',
        example: 'Kiểm soát tiến độ công trình xây dựng, triển khai phần mềm hoặc nhà máy mới.'
      },
      {
        id: 'lean',
        num: '05',
        name: 'Six Sigma & Lean (Mở rộng)',
        desc: 'Kiểm soát sai lỗi thống kê và loại bỏ mọi lãng phí trong quy trình vận hành.',
        formula: 'DMAIC: Define → Measure → Analyze → Improve → Control',
        example: 'Chuẩn mực chất lượng tại Toyota, Motorola và chuỗi sản xuất toàn cầu.'
      }
    ]
  },
  {
    id: '3.3',
    branchId: 2,
    theme: 'dark',
    type: 'enterprise-3d',
    eyebrow: 'NHÁNH 03 · SLIDE 3.3',
    title: 'Doanh nghiệp <span class="accent">ứng dụng</span> thành công',
    cards: [
      {
        company: 'Unilever & Home Depot',
        badge: 'Tồn kho & Chuỗi cung ứng',
        metric: 'Tối ưu EOQ',
        summary: 'Áp dụng quản lý tồn kho để tối ưu chi phí lưu trữ và chi phí đặt hàng.',
        detail:
          'Đồng bộ dữ liệu bán hàng từng khu vực giúp giảm ứ đọng kho bãi mà vẫn đảm bảo hàng hóa sẵn sàng trên kệ.'
      },
      {
        company: 'United Airlines',
        badge: 'Hàng không · Lập lịch',
        metric: 'Quy hoạch tuyến tính',
        summary: 'Dùng lập trình tuyến tính lập lịch trình chuyến bay và phân bổ phi hành đoàn tối ưu.',
        detail:
          'Giải bài toán hàng nghìn ràng buộc về đường bay, giờ nghỉ tổ bay và lịch bảo dưỡng máy bay.'
      },
      {
        company: 'General Instrument',
        badge: 'Sản xuất công nghiệp',
        metric: 'Lập lịch sản xuất',
        summary: 'Lập kế hoạch sản xuất dụng cụ nào vào từng thời điểm thích hợp theo nhu cầu.',
        detail:
          'Tối ưu thời gian chuyển đổi dây chuyền, tận dụng tối đa công suất thiết bị và giao hàng đúng hạn.'
      }
    ]
  },

  // ==================== NHÁNH 4 ====================
  {
    id: '4.1',
    branchId: 3,
    theme: 'dark',
    type: 'system-flow',
    eyebrow: 'NHÁNH 04 · SLIDE 4.1',
    title: 'Tiếp cận <span class="accent">Hệ thống mở</span>',
    synergy: {
      title: 'Sức mạnh tổng hợp (Synergy)',
      desc: 'Tổng thể mạnh hơn từng phần cộng lại.',
      example: 'VD: Walt Disney kết nối Phim ảnh, Công viên, Truyền hình & Bản quyền.'
    },
    entropy: {
      title: 'Độ hỗn loạn (Entropy)',
      desc: 'Sự suy giảm khi tổ chức đóng kín, bỏ qua phản hồi từ môi trường bên ngoài.'
    }
  },
  {
    id: '4.2',
    branchId: 3,
    theme: 'light',
    type: 'modern-40',
    eyebrow: 'NHÁNH 04 · SLIDE 4.2',
    title: 'Định lượng Hiện đại &amp; <span class="accent">Chuyển đổi số</span>',
    cards: [
      {
        icon: 'truck',
        numTarget: 24,
        suffix: '/7',
        stat: '24/7',
        title: 'Logistics & SCM',
        summary: 'Hậu cần và quản trị chuỗi cung ứng toàn cầu, tối ưu vận tải đa phương thức.',
        detail: 'Đồng bộ từ nhà cung cấp đến khách hàng cuối cùng bằng dữ liệu theo thời gian thực.'
      },
      {
        icon: 'layers',
        numTarget: 100,
        suffix: '%',
        stat: '100%',
        title: 'Hệ thống ERP',
        summary: 'Hoạch định nguồn lực doanh nghiệp hợp nhất Tài chính, Kho, Nhân sự và Sản xuất.',
        detail: 'Thay thế dữ liệu rời rạc bằng một nguồn sự thật duy nhất cho ban lãnh đạo.'
      },
      {
        icon: 'database',
        numTarget: 360,
        suffix: '°',
        stat: '360°',
        title: 'IoT, Big Data & Social Mining',
        summary: 'Thu thập, khai thác dữ liệu cảm biến thời gian thực và hành vi mạng xã hội.',
        detail: 'Biến khối dữ liệu lớn phi cấu trúc thành tín hiệu dự báo nhu cầu thị trường.'
      },
      {
        icon: 'brain-circuit',
        numTarget: 4,
        suffix: '.0',
        stat: '4.0',
        title: 'AI & Machine Learning',
        summary: 'Dự báo xu hướng (Predictive) và gợi ý ra quyết định tự động (Prescriptive).',
        detail: 'Tự động phát hiện bất thường và đề xuất phương án tối ưu trước khi rủi ro xảy ra.'
      }
    ]
  },
  {
    id: '4.3',
    branchId: 3,
    theme: 'dark',
    type: 'contingency',
    eyebrow: 'NHÁNH 04 · SLIDE 4.3',
    title: 'Quản trị <span class="accent">Tình huống</span> (Contingency)',
    thesis: 'Không có một công thức duy nhất đúng cho mọi tổ chức; phương pháp quản trị phụ thuộc 4 biến ngẫu nhiên:',
    variables: [
      {
        name: 'Quy mô tổ chức',
        desc: 'Tổ chức nhỏ gọn cần linh hoạt; tập đoàn lớn đòi hỏi cơ chế phối hợp chuẩn hóa.'
      },
      {
        name: 'Công nghệ sử dụng',
        desc: 'Dây chuyền hàng loạt ưu tiên quy trình chặt; đơn vị sáng tạo cần trao quyền.'
      },
      {
        name: 'Tính bất định môi trường',
        desc: 'Thị trường biến động nhanh đòi hỏi cấu trúc phản ứng linh hoạt thay vì cứng nhắc.'
      },
      {
        name: 'Sự khác biệt cá nhân',
        desc: 'Năng lực, kinh nghiệm và động lực của nhân sự quyết định phong cách lãnh đạo phù hợp.'
      }
    ],
    caseStudy: {
      company: 'Case Cisco Systems (2001)',
      shock: 'Cổ phiếu giảm 86% sau khủng hoảng Dot-com',
      action: 'CEO John Chambers chuyển từ phong cách chuyên quyền sang dân chủ linh hoạt, phân quyền hội đồng liên chức năng.',
      lesson: 'Số liệu định lượng cảnh báo khủng hoảng, nhưng sự linh hoạt tình huống mới giúp tổ chức hồi sinh.'
    }
  },

  // ==================== NHÁNH 5 ====================
  {
    id: '5.1',
    branchId: 4,
    theme: 'light',
    type: 'contributions',
    eyebrow: 'NHÁNH 05 · SLIDE 5.1',
    title: '<span class="accent">Đóng góp</span> nổi bật của trường phái',
    items: [
      {
        num: '01',
        title: 'Bộ công cụ sắc bén cho Hoạch định & Kiểm soát',
        desc: 'Cung cấp thước đo định lượng rõ ràng để lập kế hoạch nguồn lực và kiểm soát sai lệch.'
      },
      {
        num: '02',
        title: 'Giảm quyết định cảm tính, tối ưu nguồn lực',
        desc: 'Thay thế phán đoán chủ quan bằng bằng chứng dữ liệu, tiết kiệm chi phí vận hành.'
      },
      {
        num: '03',
        title: 'Nền móng của Business Analytics',
        desc: 'Đặt nền tảng trực tiếp cho Khoa học dữ liệu kinh doanh và quản trị thông minh.'
      }
    ]
  },
  {
    id: '5.2',
    branchId: 4,
    theme: 'dark',
    type: 'limitations',
    eyebrow: 'NHÁNH 05 · SLIDE 5.2',
    title: '3 <span class="accent">Hạn chế</span> cần nhìn nhận',
    items: [
      {
        num: '01',
        title: 'Thiếu yếu tố con người',
        summary: 'Khó lượng hóa cảm xúc, động lực, văn hóa và hành vi xã hội vào mô hình toán.',
        detail: 'Giải pháp tối ưu trên giấy có thể thất bại nếu bỏ qua sự đồng thuận và tâm lý đội ngũ.'
      },
      {
        num: '02',
        title: 'Rủi ro dữ liệu ("Garbage In, Garbage Out")',
        summary: 'Giả định hoặc dữ liệu đầu vào sai sẽ dẫn tới quyết định sai lệch nghiêm trọng.',
        detail: 'Mô hình toán không tự sửa được dữ liệu nhiễu; cần kiểm chứng giả định thực tế liên tục.'
      },
      {
        num: '03',
        title: 'Chi phí & Tính phức tạp',
        summary: 'Đòi hỏi công nghệ, chuyên gia và nhiều biến thực tế không thể quy ra con số.',
        detail: 'Áp dụng máy móc mô hình quá phức tạp có thể gây tốn kém vượt quá lợi ích mang lại.'
      }
    ]
  },
  {
    id: '5.3',
    branchId: 4,
    theme: 'dark',
    type: 'finale',
    eyebrow: 'NHÁNH 05 · SLIDE 5.3',
    title: 'Kết luận: <span class="accent">Tư duy Quản trị Tích hợp</span>',
    quote:
      '“Mô hình toán học tìm ra <span>lời giải tối ưu</span>, nhưng con người mới tạo ra <span>giá trị bền vững</span>.”',
    chain: [
      { label: 'Định lượng', sub: 'Chính xác' },
      { label: 'Hành vi', sub: 'Con người' },
      { label: 'Hệ thống & Tình huống', sub: 'Linh hoạt' },
      { label: 'Thuyết Z / Kaizen / Sáng tạo', sub: 'Đổi mới' }
    ]
  }
];
