export const BRANCHES = [
  {
    id: 0,
    num: '01',
    title: 'Cội nguồn & Bước ngoặt lịch sử',
    shortTitle: 'Cội nguồn & Lịch sử',
    color: '#D9A441',
    slideStart: 0
  },
  {
    id: 1,
    num: '02',
    title: 'Khoa học Quản lý',
    shortTitle: 'Khoa học Quản lý',
    color: '#2DD4BF',
    slideStart: 3
  },
  {
    id: 2,
    num: '03',
    title: 'Quản trị Vận hành',
    shortTitle: 'Quản trị Vận hành',
    color: '#60A5FA',
    slideStart: 6
  },
  {
    id: 3,
    num: '04',
    title: 'Hệ thống, Tình huống & 4.0',
    shortTitle: 'Hệ thống & 4.0',
    color: '#34D399',
    slideStart: 9
  },
  {
    id: 4,
    num: '05',
    title: 'Đánh giá & Tổng kết',
    shortTitle: 'Đánh giá & Tổng kết',
    color: '#FBBF24',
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
          'Huy động hơn 100.000 công nhân trong 20 năm đòi hỏi phân công lao động, dự trữ lương thực và kiểm soát tiến độ chặt chẽ.',
        highlight: 'Hơn 100.000 công nhân · 20 năm xây dựng'
      },
      {
        era: '1780s–1850s',
        short: 'Cách mạng Công nghiệp',
        title: 'Nhà máy lớn, chuyên môn hóa & dự báo',
        detail:
          'Máy hơi nước và dây chuyền cơ khí thúc đẩy nhu cầu hoạch định sản lượng, tính toán chi phí và kiểm soát nguyên vật liệu.',
        highlight: 'Chuyển từ thủ công sang sản xuất công nghiệp'
      },
      {
        era: 'Cuối TK 19 – Đầu 20',
        short: 'Trường phái Cổ điển',
        title: 'Quản trị Khoa học & Quản trị Hành chính',
        detail:
          'Taylor, Gilbreth, Gantt tối ưu thao tác lao động; Fayol và Weber chuẩn hóa 14 nguyên tắc quản trị và bộ máy hành chính.',
        highlight: 'Taylor · Gilbreth · Gantt · Fayol · Weber'
      },
      {
        era: '1930s–1950s',
        short: 'Trường phái Hành vi',
        title: 'Đặt yếu tố con người làm trung tâm',
        detail:
          'Nghiên cứu Hawthorne (Elton Mayo), Tháp nhu cầu Maslow và Thuyết X-Y (McGregor) chứng minh năng suất gắn liền tâm lý và động lực.',
        highlight: 'Mayo · Tháp Maslow · Thuyết X–Y'
      },
      {
        era: 'Thế chiến II',
        short: 'Quản trị Định lượng',
        title: 'Bước ngoặt Toán học hóa quyết định quản trị',
        detail:
          'Ứng dụng mô hình toán học, xác suất thống kê và máy tính để giải quyết bài toán tối ưu nguồn lực trên quy mô toàn cầu.',
        highlight: 'Nghiên cứu tác chiến → Doanh nghiệp hiện đại'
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
      'Chính phủ & nhà khoa học Anh – Mỹ lập nhóm <strong>Nghiên cứu tác chiến (Operations Research)</strong>.',
      'Giải bài toán hậu cần chiến tranh: cung ứng thiết bị và tối ưu triển khai tàu ngầm.',
      'Hậu chiến: <strong>DuPont</strong> và <strong>General Electric</strong> ứng dụng vào nhân sự, vị trí nhà máy và kho bãi.'
    ],
    image: './assets/ww2-or.svg',
    imageCaption: 'Mô hình hóa hậu cần và tuần tra tàu ngầm — Nhấn để phóng to',
    popupTitle: 'Từ Chiến trường đến Tập đoàn DuPont & GE',
    popupText:
      'Sau năm 1945, các chuyên gia Nghiên cứu tác chiến chuyển sang khu vực tư nhân. DuPont xây dựng mô hình lập lịch bảo trì nhà máy hóa chất (tiền thân phương pháp đường găng CPM), còn General Electric ứng dụng mô hình toán để tối ưu phân bổ nhân sự, quy hoạch mạng lưới kho bãi và chọn địa điểm đặt nhà máy mới.'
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
        summary: 'Biểu diễn hệ thống thực tế bằng biến số, hàm mục tiêu và phương trình ràng buộc.',
        detail:
          'Cho phép mô phỏng nhiều phương án trước khi hành động, biến vấn đề quản trị phức tạp thành bài toán tính toán tường minh.'
      },
      {
        num: '02',
        icon: 'cpu',
        title: 'Máy tính & Công cụ số',
        summary: 'Xử lý tính toán nhanh, chính xác trên khối lượng dữ liệu lớn và nhiều biến số.',
        detail:
          'Sự phát triển của máy tính điện tử giúp giải bài toán quy hoạch hàng nghìn biến chỉ trong vài giây thay vì nhiều tháng thủ công.'
      },
      {
        num: '03',
        icon: 'trending-up',
        title: 'Hiệu quả Kinh tế – Kỹ thuật',
        summary: 'Tối ưu chi phí, nguồn lực và ra quyết định dựa trên bằng chứng định lượng.',
        detail:
          'Đo lường rõ ràng lợi ích – chi phí của từng quyết định, hạn chế rủi ro do cảm tính chủ quan.'
      }
    ],
    bridgeText: 'Phân thành 2 nhánh lớn: <strong>Khoa học Quản lý</strong> &amp; <strong>Quản trị Vận hành</strong>'
  },

  // ==================== NHÁNH 2 ====================
  {
    id: '2.1',
    branchId: 1,
    theme: 'light',
    type: 'compare-2',
    eyebrow: 'NHÁNH 02 · SLIDE 2.1',
    title: 'Bản chất &amp; <span class="accent">Phân biệt cốt lõi</span>',
    warningBadge: 'Cảnh báo dễ nhầm lẫn: Khoa học Quản lý ≠ Quản trị Khoa học (Taylor)',
    leftCol: {
      tag: 'Cổ điển · Đầu TK 20',
      title: 'Quản trị Khoa học (Scientific Management)',
      author: 'Đại diện: Frederick W. Taylor',
      points: [
        'Tập trung tối ưu hóa thao tác cá nhân người lao động tại phân xưởng.',
        'Đo thời gian, chuẩn hóa động tác và định mức sản lượng theo ca.',
        'Mục tiêu: Tăng năng suất lao động trực tiếp.'
      ]
    },
    rightCol: {
      tag: 'Định lượng · Hậu Thế chiến II',
      title: 'Khoa học Quản lý (Management Science)',
      author: 'Nền tảng: Toán học & Xác suất',
      points: [
        'Xây dựng mô hình toán học giải quyết quyết định quản trị phức tạp.',
        'Xử lý các bài toán chiến lược: phân bổ vốn, định tuyến, dự báo.',
        'Mục tiêu: Tìm phương án tối ưu toàn hệ thống.'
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
        desc: 'Tối ưu nguồn lực giới hạn để tối đa hóa lợi nhuận hoặc tối thiểu hóa chi phí.',
        formula: 'Max Z = c₁x₁ + c₂x₂   |   s.t. Ax ≤ b, x ≥ 0',
        example: 'Phân bổ ngân sách quảng cáo hoặc phối trộn nguyên liệu sản xuất với chi phí thấp nhất.'
      },
      {
        name: 'Cây quyết định',
        en: 'Decision Tree',
        desc: 'Chọn phương án tối ưu dưới điều kiện rủi ro và xác suất kịch bản.',
        formula: 'EMV = Σ (Pᵢ × Giá trịᵢ) − Chi phí đầu tư',
        example: 'Quyết định xây nhà máy lớn hay mở rộng từng giai đoạn theo xác suất nhu cầu thị trường.'
      },
      {
        name: 'Lý thuyết trò chơi',
        en: 'Game Theory',
        desc: 'Phân tích chiến lược cạnh tranh và phản ứng qua lại giữa các đối thủ.',
        formula: 'Cân bằng Nash: uᵢ(sᵢ*, s₋ᵢ*) ≥ uᵢ(sᵢ, s₋ᵢ*)',
        example: 'Định giá vé máy bay, đấu giá tần số viễn thông hoặc quyết định giảm giá giữa các hãng bán lẻ.'
      },
      {
        name: 'Mô hình thống kê & Dự báo',
        en: 'Statistics & Forecasting',
        desc: 'Dùng hồi quy và chuỗi thời gian để dự báo nhu cầu thị trường tương lai.',
        formula: 'Ŷ = β₀ + β₁X₁ + β₂X₂ + ε',
        example: 'Dự báo doanh số bán lẻ theo mùa vụ để chuẩn bị nguồn hàng và dòng tiền kịp thời.'
      }
    ]
  },
  {
    id: '2.3',
    branchId: 1,
    theme: 'dark',
    type: 'polaroid-cases',
    eyebrow: 'NHÁNH 02 · SLIDE 2.3',
    title: 'Case Study <span class="accent">thực tiễn</span>',
    subtitle: 'Nhấn vào từng thẻ Polaroid để xem phân tích chi tiết',
    cases: [
      {
        title: 'Detroit Edison',
        region: 'Ngành Năng lượng · Hoa Kỳ',
        image: './assets/detroit-edison.svg',
        caption: 'Điều phối đội sửa chữa điện',
        summary:
          'Xây dựng mô hình toán học tìm lộ trình tối ưu để điều phối đội sửa chữa tiếp cận điểm mất điện nhanh nhất.',
        tags: ['Định tuyến tối ưu', 'Giảm thời gian mất điện', 'Toán ứng dụng'],
        didYouKnow:
          'Nhờ thuật toán tối ưu lộ trình, thời gian khôi phục lưới điện sau sự cố giảm đáng kể ngay cả khi bão lớn.'
      },
      {
        title: 'Citizens Bank',
        region: 'Ngân hàng · New England',
        image: './assets/citizens-bank.svg',
        caption: 'Dự báo giao dịch viên theo giờ',
        summary:
          'Dùng mô hình dự báo lưu lượng khách theo từng khung giờ để tính chính xác số giao dịch viên cần trực tại quầy.',
        tags: ['Dự báo lưu lượng', 'Lịch trực nhân sự', 'Cắt giảm chờ đợi'],
        didYouKnow:
          'Ngân hàng vừa giảm chi phí nhân sự giờ thấp điểm vừa giữ thời gian chờ giờ cao điểm dưới ngưỡng cam kết.'
      },
      {
        title: 'Grab / Uber',
        region: 'Kinh tế số · Hiện đại',
        image: './assets/grab-uber.svg',
        caption: 'Định giá động & Ghép chuyến',
        summary:
          'Ứng dụng thuật toán tối ưu thời gian thực để ghép tài xế – hành khách và điều chỉnh giá linh hoạt theo cung – cầu.',
        tags: ['Thuật toán ghép cặp', 'Surge Pricing', 'Dữ liệu thời gian thực'],
        didYouKnow:
          'Mỗi giây, hệ thống xử lý hàng triệu biến vị trí và nhu cầu để cân bằng cung cầu giao thông đô thị.'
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
    title: 'Quản trị Vận hành: <span class="accent">Khái niệm & Phạm vi</span>',
    bullets: [
      'Giúp tổ chức sản xuất sản phẩm và cung cấp dịch vụ hiệu quả hơn mỗi ngày.',
      'Ứng dụng toán học & thống kê ở mức <strong>thực dụng hơn</strong> so với Khoa học quản lý.',
      'Mở rộng từ <strong>Kho bãi, Vật tư, Sản xuất</strong> sang <strong>Tài chính, Marketing, Nhân sự</strong>.'
    ],
    coreDomains: ['Kho bãi', 'Vật tư', 'Sản xuất'],
    expandedDomains: ['Tài chính', 'Marketing', 'Nhân sự', 'Dịch vụ']
  },
  {
    id: '3.2',
    branchId: 2,
    theme: 'dark',
    type: 'ops-wheel-breakeven',
    eyebrow: 'NHÁNH 03 · SLIDE 3.2',
    title: 'Kỹ thuật <span class="accent">Vận hành</span> kinh điển',
    techniques: [
      {
        id: 'breakeven',
        num: '01',
        name: 'Phân tích hòa vốn (Break-even)',
        desc: 'Xác định sản lượng tối thiểu để Doanh thu cân bằng Tổng chi phí. Kéo thanh trượt để thử nghiệm trực tiếp!',
        formula: 'Q* = Định phí (F) / (Giá bán P − Biến phí V)',
        interactive: true
      },
      {
        id: 'eoq',
        num: '02',
        name: 'Quản lý tồn kho (EOQ)',
        desc: 'Cân bằng giữa chi phí lưu kho và chi phí đặt hàng để tìm lượng đặt tối ưu mỗi chu kỳ.',
        formula: 'EOQ = √(2 × D × S / H)',
        example: 'Tránh vừa thiếu hàng bán vừa ứ đọng vốn trong kho.'
      },
      {
        id: 'queuing',
        num: '03',
        name: 'Lý thuyết xếp hàng (Queuing)',
        desc: 'Tính toán tốc độ phục vụ tối ưu nhằm giảm thời gian chờ tại quầy thu ngân, bệnh viện, tổng đài.',
        formula: 'Wq = λ / [μ(μ − λ)]',
        example: 'Giúp chọn số làn thanh toán tối ưu thay vì mở quầy theo cảm tính.'
      },
      {
        id: 'pert',
        num: '04',
        name: 'Mô phỏng & PERT / CPM',
        desc: 'Kiểm thử kịch bản rủi ro và xác định đường găng để kiểm soát tiến độ dự án phức tạp.',
        formula: 'Te = (a + 4m + b) / 6',
        example: 'Quản trị công trình xây dựng, triển khai phần mềm hoặc dây chuyền mới.'
      },
      {
        id: 'lean',
        num: '05',
        name: 'Six Sigma & Lean (Mở rộng)',
        desc: 'Kiểm soát sai lỗi bằng thống kê (3,4 lỗi/triệu cơ hội) và loại bỏ lãng phí quy trình.',
        formula: 'DMAIC: Define → Measure → Analyze → Improve → Control',
        example: 'Chuẩn mực vận hành tại Toyota, Motorola và các tập đoàn toàn cầu.'
      }
    ]
  },
  {
    id: '3.3',
    branchId: 2,
    theme: 'light',
    type: 'enterprise-3d',
    eyebrow: 'NHÁNH 03 · SLIDE 3.3',
    title: 'Doanh nghiệp <span class="accent">ứng dụng</span> thành công',
    cards: [
      {
        company: 'Unilever & Home Depot',
        badge: 'Tồn kho & Chuỗi cung ứng',
        metric: 'Tối ưu EOQ đa kho',
        summary: 'Tối ưu hàng tồn kho tại hệ thống bán lẻ, cân bằng chi phí đặt hàng và chi phí lưu trữ.',
        detail:
          'Bằng cách chuẩn hóa mô hình đặt hàng theo nhu cầu khu vực, doanh nghiệp giảm mạnh hàng tồn ứ đọng mà vẫn đảm bảo tỷ lệ có hàng trên kệ.'
      },
      {
        company: 'United Airlines',
        badge: 'Hàng không · Lập lịch',
        metric: 'Quy hoạch tuyến tính',
        summary: 'Dùng lập trình tuyến tính tối ưu lịch trình bay, cổng đỗ và phân bổ phi hành đoàn.',
        detail:
          'Mỗi lịch bay phải thỏa mãn hàng nghìn ràng buộc về giờ bay, bảo dưỡng kỹ thuật và quy định nghỉ ngơi của tổ bay.'
      },
      {
        company: 'General Instrument',
        badge: 'Sản xuất công nghiệp',
        metric: 'Lập kế hoạch danh mục',
        summary: 'Lập kế hoạch sản xuất tối ưu danh mục dụng cụ và linh kiện theo từng thời điểm.',
        detail:
          'Giúp dây chuyền chuyển đổi linh hoạt theo đơn hàng, tận dụng tối đa công suất máy móc và giảm thời gian chờ.'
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
      desc: 'Tổng thể mạnh hơn tổng từng phần riêng lẻ.',
      example: 'VD: Walt Disney kết nối Phim ảnh → Công viên → Truyền hình → Bản quyền.'
    },
    entropy: {
      title: 'Độ hỗn loạn (Entropy)',
      desc: 'Tổ chức sẽ suy thoái nếu đóng kín hệ thống và bỏ qua phản hồi từ môi trường.'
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
        stat: '24/7',
        title: 'Logistics & SCM',
        summary: 'Quản trị chuỗi cung ứng toàn cầu, tối ưu tồn kho và vận tải đa phương thức.',
        detail: 'Đồng bộ từ nhà cung cấp nguyên liệu đến tay khách hàng cuối cùng theo thời gian thực.'
      },
      {
        icon: 'layers',
        stat: '100%',
        title: 'Hệ thống ERP',
        summary: 'Hoạch định nguồn lực doanh nghiệp hợp nhất Tài chính, Nhân sự, Kho và Sản xuất.',
        detail: 'Loại bỏ dữ liệu phân mảnh, giúp ban lãnh đạo nhìn thấy bức tranh vận hành tức thời.'
      },
      {
        icon: 'database',
        stat: 'Real-time',
        title: 'Big Data & IoT',
        summary: 'Thu thập, khai thác dữ liệu cảm biến thời gian thực và hành vi mạng xã hội.',
        detail: 'Biến dữ liệu phi cấu trúc khổng lồ thành tín hiệu định lượng phục vụ quyết định nhanh.'
      },
      {
        icon: 'brain-circuit',
        stat: 'AI / ML',
        title: 'AI & Machine Learning',
        summary: 'Phân tích dự báo (Predictive) và đề xuất quyết định tự động (Prescriptive).',
        detail: 'Không chỉ trả lời "điều gì sẽ xảy ra" mà còn gợi ý "doanh nghiệp nên làm gì tối ưu nhất".'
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
    thesis: 'Không có một công thức duy nhất đúng cho mọi tổ chức; phương pháp quản trị phụ thuộc 4 biến số:',
    variables: [
      {
        name: 'Quy mô tổ chức',
        desc: 'Doanh nghiệp 20 người vận hành khác hoàn toàn tập đoàn 50.000 nhân sự.'
      },
      {
        name: 'Công nghệ sử dụng',
        desc: 'Sản xuất hàng loạt đòi hỏi chuẩn hóa; công ty sáng tạo cần cơ cấu linh hoạt.'
      },
      {
        name: 'Môi trường biến động',
        desc: 'Thị trường ổn định ưu tiên quy trình chặt; thị trường biến động cần phản ứng nhanh.'
      },
      {
        name: 'Đặc điểm cá nhân',
        desc: 'Trình độ, kinh nghiệm và động lực của đội ngũ quyết định phong cách lãnh đạo.'
      }
    ],
    caseStudy: {
      company: 'Case Cisco Systems (2001)',
      shock: 'Cổ phiếu giảm 86% khi bong bóng Dot-com vỡ',
      action: 'CEO John Chambers chuyển từ quản trị chuyên quyền sang dân chủ linh hoạt, phân quyền cho các hội đồng liên chức năng.',
      lesson: 'Định lượng giúp phát hiện khủng hoảng, nhưng bản lĩnh chuyển đổi mô hình quản trị mới cứu sống doanh nghiệp.'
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
        title: 'Công cụ sắc bén cho Hoạch định & Kiểm soát',
        desc: 'Cung cấp thước đo rõ ràng để lập kế hoạch nguồn lực, kiểm soát tiến độ và sai lệch.'
      },
      {
        num: '02',
        title: 'Giảm cảm tính, minh bạch hóa quyết định',
        desc: 'Thay thế phán đoán chủ quan bằng bằng chứng dữ liệu, tối ưu chi phí và năng lực cạnh tranh.'
      },
      {
        num: '03',
        title: 'Nền móng của Business Analytics',
        desc: 'Đặt nền tảng trực tiếp cho Khoa học dữ liệu trong kinh doanh và quản trị thông minh ngày nay.'
      }
    ]
  },
  {
    id: '5.2',
    branchId: 4,
    theme: 'dark',
    type: 'limitations',
    eyebrow: 'NHÁNH 05 · SLIDE 5.2',
    title: '3 <span class="accent">Hạn chế</span> cần lưu ý',
    items: [
      {
        num: '01',
        title: 'Bỏ qua yếu tố con người',
        summary: 'Khó lượng hóa cảm xúc, động lực, sáng tạo và văn hóa tổ chức vào phương trình.',
        detail: 'Một phương án tối ưu trên bảng tính có thể thất bại nếu nhân sự thiếu đồng thuận hoặc mất động lực.'
      },
      {
        num: '02',
        title: 'Rủi ro dữ liệu ("Garbage In, Garbage Out")',
        summary: 'Dữ liệu đầu vào hoặc giả định mô hình sai sẽ dẫn đến kết quả quyết định sai lệch.',
        detail: 'Toán học không tự sửa được thiên kiến dữ liệu; cần kiểm định giả định thực tế liên tục.'
      },
      {
        num: '03',
        title: 'Chi phí & Tính phức tạp',
        summary: 'Đòi hỏi hạ tầng công nghệ cao, dữ liệu chuẩn hóa và chuyên gia phân tích chuyên sâu.',
        detail: 'Doanh nghiệp nhỏ dễ bị quá tải chi phí nếu áp dụng máy móc các mô hình quá phức tạp.'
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
      { label: 'Kaizen / Sáng tạo', sub: 'Đổi mới' }
    ]
  }
];
