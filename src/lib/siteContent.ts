export const siteContent = {
  // Meta
  meta: {
    title: 'Spa Hoa Sen Làm Đẹp - Spa Cao Cấp Tại TP.HCM',
    description: 'Trải nghiệm dịch vụ spa đẳng cấp với sản phẩm thiên nhiên, kỹ thuật viên giàu kinh nghiệm, và không gian yên tĩnh như thiền đường ngay giữa lòng thành phố.',
  },

  // Header
  header: {
    logo: 'Spa Hoa Sen',
    nav: [
      { label: 'Trang chủ', href: '#home' },
      { label: 'Về chúng tôi', href: '#about' },
      { label: 'Dịch vụ', href: '#services' },
      { label: 'Quy trình', href: '#process' },
      { label: 'Đánh giá', href: '#testimonials' },
      { label: 'Liên hệ', href: '#contact' },
    ],
    cta: 'Đặt lịch ngay',
  },

  // Hero Section
  hero: {
    badge: 'Spa cao cấp tại TP.HCM',
    headline: 'Làn da khỏe đẹp bắt đầu từ sự chăm sóc',
    headlineAccent: 'chuyên nghiệp',
    subtext: 'Trải nghiệm dịch vụ spa đẳng cấp với sản phẩm thiên nhiên, kỹ thuật viên giàu kinh nghiệm, và không gian yên tĩnh như thiền đường ngay giữa lòng thành phố.',
    primaryCta: 'Đặt lịch ngay',
    secondaryCta: 'Xem dịch vụ',
    trustBadges: [
      '100% sản phẩm thiên nhiên',
      'Kỹ thuật viên chứng nhận',
      'Phòng riêng tư',
    ],
    heroImage: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=80',
    testimonialSnippet: {
      stars: 5,
      quote: 'Da mình sáng mịn hẳn sau 3 buổi trị liệu!',
      author: '— Minh Anh, 32 tuổi',
    },
  },

  // About Section
  about: {
    label: 'Về Spa Hoa Sen',
    heading: 'Nơi sắc đẹp và thư giãn hòa quyện',
    intro: 'Spa Hoa Sen Làm Đẹp được thành lập với sứ mệnh mang đến trải nghiệm chăm sóc sắc đẹp đẳng cấp quốc tế ngay tại Việt Nam. Chúng tôi tin rằng làn da khỏe đẹp không chỉ đến từ sản phẩm cao cấp mà còn từ bàn tay chuyên nghiệp và tâm huyết của người thực hiện.',
    pillars: [
      {
        icon: 'Award',
        title: '10+ Năm Kinh Nghiệm',
        description: 'Đội ngũ kỹ thuật viên được đào tạo chuyên sâu tại Hàn Quốc và Thái Lan',
      },
      {
        icon: 'Leaf',
        title: '100% Thiên Nhiên',
        description: 'Sản phẩm organic được chọn lọc kỹ lưỡng, an toàn cho mọi loại da',
      },
      {
        icon: 'Shield',
        title: 'Cam Kết Chất Lượng',
        description: 'Quy trình vệ sinh nghiêm ngặt, phòng riêng tư, bảo mật thông tin khách hàng',
      },
    ],
  },

  // Services Section
  services: {
    label: 'Dịch vụ',
    heading: 'Trải nghiệm làm đẹp toàn diện',
    subheading: 'Từ chăm sóc da mặt đến thư giãn toàn thân, mỗi liệu trình được thiết kế riêng cho bạn',
    items: [
      {
        title: 'Chăm Sóc Da Mặt',
        description: 'Điều trị chuyên sâu cho từng loại da với công nghệ hiện đại và sản phẩm cao cấp',
        features: ['Trị mụn & thâm', 'Trẻ hóa da', 'Dưỡng ẩm chuyên sâu', 'Massage trẻ hóa'],
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
        price: 'Từ 500.000đ',
      },
      {
        title: 'Massage Body',
        description: 'Kỹ thuật massage Thái cổ truyền kết hợp với tinh dầu thiên nhiên',
        features: ['Massage toàn thân', 'Đá nóng trị liệu', 'Massage chân', 'Xông hơi thảo mộc'],
        image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=800&q=80',
        price: 'Từ 700.000đ',
      },
      {
        title: 'Triệt Lông Công Nghệ Cao',
        description: 'Công nghệ Diode Laser an toàn, không đau, hiệu quả lâu dài',
        features: ['Triệt lông vĩnh viễn', 'Không đau rát', 'Phù hợp mọi vùng da', 'Cam kết hiệu quả'],
        image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80',
        price: 'Từ 300.000đ/vùng',
      },
      {
        title: 'Điều Trị Mụn Chuyên Sâu',
        description: 'Quy trình 5 bước điều trị mụn hiệu quả, phù hợp với da nhạy cảm',
        features: ['Phân tích da AI', 'Lấy nhân mụn công nghệ', 'Tiêm mesotherapy', 'Chăm sóc sau điều trị'],
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80',
        price: 'Từ 800.000đ',
      },
      {
        title: 'Chăm Sóc Toàn Diện',
        description: 'Gói combo chăm sóc từ đầu đến chân với giá ưu đãi đặc biệt',
        features: ['Facial + Body massage', 'Waxing + Làm móng', 'Tư vấn chăm sóc tại nhà', 'Ưu đãi đặc biệt'],
        image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=800&q=80',
        price: 'Từ 1.500.000đ',
      },
    ],
  },

  // Process Section
  process: {
    label: 'Quy trình',
    heading: 'Hành trình làm đẹp của bạn',
    subheading: 'Mỗi bước đều được chăm chút tỉ mỉ để mang lại trải nghiệm tốt nhất',
    steps: [
      {
        number: '01',
        title: 'Tư Vấn & Phân Tích Da',
        description: 'Chuyên gia da liễu của chúng tôi sẽ kiểm tra và phân tích tình trạng da của bạn bằng máy móc hiện đại, từ đó tư vấn liệu trình phù hợp nhất.',
        icon: 'Scan',
      },
      {
        number: '02',
        title: 'Thực Hiện Liệu Trình',
        description: 'Kỹ thuật viên chứng nhận quốc tế thực hiện liệu trình trong phòng riêng tư, sử dụng sản phẩm cao cấp và công nghệ hiện đại nhất.',
        icon: 'Sparkles',
      },
      {
        number: '03',
        title: 'Chăm Sóc Sau & Theo Dõi',
        description: 'Nhận hướng dẫn chăm sóc da tại nhà chi tiết và được theo dõi định kỳ qua Zalo/điện thoại để đảm bảo hiệu quả lâu dài.',
        icon: 'Heart',
      },
    ],
  },

  // Testimonials Section
  testimonials: {
    label: 'Đánh giá',
    heading: 'Khách hàng nói gì về chúng tôi',
    reviews: [
      {
        text: 'Mình đã thử rất nhiều spa nhưng chỉ có Hoa Sen mới giúp mình cải thiện được làn da mụn. Các bạn tư vấn rất tận tâm và quy trình chuyên nghiệp.',
        author: 'Phương Anh',
        location: 'Quận 1, TP.HCM',
        stars: 5,
      },
      {
        text: 'Không gian yên tĩnh, thư giãn, nhân viên chu đáo. Sau buổi massage mình cảm thấy nhẹ người và thoải mái hẳn. Sẽ quay lại thường xuyên!',
        author: 'Thu Hà',
        location: 'Quận 3, TP.HCM',
        stars: 5,
      },
      {
        text: 'Triệt lông ở đây không đau như mình nghĩ, và hiệu quả thật sự tốt. Sau 5 buổi lông đã giảm rõ rệt. Rất hài lòng với dịch vụ.',
        author: 'Minh Châu',
        location: 'Bình Thạnh, TP.HCM',
        stars: 5,
      },
      {
        text: 'Chị tư vấn rất chi tiết về tình trạng da và gợi ý liệu trình phù hợp với túi tiền. Không ép khách hàng mua gói đắt tiền. Đáng tin cậy!',
        author: 'Lan Nhi',
        location: 'Quận 7, TP.HCM',
        stars: 5,
      },
      {
        text: 'Spa sạch sẽ, dụng cụ vô trùng kỹ. Mình là người khó tính nhưng ở đây mình rất yên tâm. Giá cả hợp lý so với chất lượng nhận được.',
        author: 'Kim Ngân',
        location: 'Tân Bình, TP.HCM',
        stars: 5,
      },
      {
        text: 'Liệu trình facial ở đây làm da mình sáng lên trông thấy, lỗ chân lông nhỏ lại. Chị làm massage mặt rất nhẹ nhàng và chuyên nghiệp.',
        author: 'Hương Giang',
        location: 'Quận 2, TP.HCM',
        stars: 5,
      },
    ],
  },

  // Contact Section
  contact: {
    label: 'Liên hệ',
    heading: 'Đặt lịch ngay hôm nay',
    subheading: 'Để lại thông tin, chúng tôi sẽ liên hệ tư vấn trong vòng 30 phút',
    form: {
      namePlaceholder: 'Họ và tên của bạn',
      phonePlaceholder: 'Số điện thoại',
      servicePlaceholder: 'Dịch vụ quan tâm',
      messagePlaceholder: 'Ghi chú thêm (nếu có)',
      submitButton: 'Gửi yêu cầu tư vấn',
    },
    info: {
      address: {
        label: 'Địa chỉ',
        value: '123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
      },
      phone: {
        label: 'Điện thoại',
        value: '0909 123 456',
      },
      email: {
        label: 'Email',
        value: 'contact@spahoasen.vn',
      },
      hours: {
        label: 'Giờ mở cửa',
        value: 'Thứ 2 - Chủ nhật: 9:00 - 21:00',
      },
    },
    map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4967524348434!2d106.69522831533417!3d10.776530192320737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f4b3330bcc9%3A0xb52d38366a1e99bf!2zTmd1eeG7hW4gSHXhu4csIELhur9uIE5nacOqYSwgUXXhuq1uIDEsIFRow6BuaCBwaOG7kSBI4buTIENow60gTWluaCwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1234567890123!5m2!1svi!2s',
  },

  // Footer
  footer: {
    tagline: 'Nơi sắc đẹp và thư giãn hòa quyện',
    about: 'Spa Hoa Sen Làm Đẹp - địa chỉ làm đẹp uy tín hàng đầu tại TP.HCM với đội ngũ chuyên gia giàu kinh nghiệm và sản phẩm cao cấp.',
    columns: [
      {
        title: 'Dịch vụ',
        links: [
          { label: 'Chăm sóc da mặt', href: '#services' },
          { label: 'Massage body', href: '#services' },
          { label: 'Triệt lông', href: '#services' },
          { label: 'Điều trị mụn', href: '#services' },
        ],
      },
      {
        title: 'Về chúng tôi',
        links: [
          { label: 'Giới thiệu', href: '#about' },
          { label: 'Quy trình', href: '#process' },
          { label: 'Đánh giá khách hàng', href: '#testimonials' },
          { label: 'Liên hệ', href: '#contact' },
        ],
      },
      {
        title: 'Chính sách',
        links: [
          { label: 'Chính sách bảo mật', href: '#' },
          { label: 'Điều khoản sử dụng', href: '#' },
          { label: 'Chính sách hoàn tiền', href: '#' },
          { label: 'Câu hỏi thường gặp', href: '#' },
        ],
      },
    ],
    social: [
      { platform: 'Facebook', icon: 'Facebook', url: '#' },
      { platform: 'Instagram', icon: 'Instagram', url: '#' },
      { platform: 'Youtube', icon: 'Youtube', url: '#' },
    ],
    copyright: '© 2024 Spa Hoa Sen Làm Đẹp. Tất cả quyền được bảo lưu.',
  },
} as const;

export type SiteContent = typeof siteContent;
