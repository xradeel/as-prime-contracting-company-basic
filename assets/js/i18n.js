/* ================================================================
   AMA Contracting Company — Bilingual i18n Engine
   EN ↔ AR (LTR ↔ RTL) with localStorage persistence
   © 2026 AMA Contracting Company. All Rights Reserved.
   ================================================================ */

const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      process: 'Process',
      sectors: 'Sectors',
      hse: 'HSE & Quality',
      contact: 'Contact',
      cta: 'Request a Proposal',
      lang: 'العربية'
    },
    hero: {
      eyebrow: 'SAUDI VISION 2030 ALIGNED • INTEGRATED CONTRACTING & FACILITY SOLUTIONS',
      h1a: 'Where World-Class Ambition',
      h1b: 'Meets Elite Expertise',
      sub: 'AMA Contracting Company delivers coordinated contracting, skilled workforce supply, specialized cleaning, and facility management across the Kingdom of Saudi Arabia.',
      cta1: 'Explore Our Services',
      cta2: 'Contact Our Team',
      p1num: '01',
      p1text: 'Integrated Service Coordination',
      p2num: '02',
      p2text: 'Workforce-Led Operational Support',
      p3num: '03',
      p3text: 'Responsive Client Communication'
    },
    about: {
      eyebrow: 'ABOUT AMA CONTRACTING COMPANY',
      h2: 'Coordinated People. Reliable Support. Clear Delivery.',
      body: 'AMA Contracting Company brings together contracting workforce support, specialized cleaning services, technical and mechanical assistance, and property maintenance through one coordinated operating approach. From requirement assessment to mobilization and ongoing site supervision, our focus is to make day-to-day service delivery clear, responsive, and dependable for organizations across the Saudi market.',
      badgeNum: 'KSA',
      badgeLabel: 'Established · 2020',
      card1title: 'KSA-Wide Operations',
      card1text: 'Serving commercial, industrial, and project sites across the Kingdom.',
      card2title: 'Single-Point Coordination',
      card2text: 'One accountable partner for manpower, maintenance, and facility care.',
      card3title: 'Long-Term Partnerships',
      card3text: 'Built on service quality, responsiveness, and operational continuity.'
    },
    vision: {
      eyebrow: 'LEADERSHIP & DIRECTION',
      v2030badge: 'SAUDI VISION 2030 ALIGNED',
      quote: '"At AMA Contracting Company, our mission is to deliver reliable, high-quality contracting, workforce, cleaning, and facility support solutions that empower organizations to achieve operational excellence. Inspired by the goals of Saudi Vision 2030, we are committed to building a future driven by innovation, sustainability, and national development. Integrity, professionalism, and a passion for excellence are at the heart of everything we do."',
      attr: 'Executive Leadership — AMA Contracting Company',
      visionTitle: 'Our Vision',
      visionText: 'To be a trusted regional catalyst for superior contracting, facility, and workforce performance by combining human-centred service, responsible operations, and practical innovation.',
      missionTitle: 'Our Mission',
      missionText: 'To support clients with coordinated people, reliable processes, and responsive service delivery that helps assets, projects, and workplaces operate safely, efficiently, and consistently.'
    },
    values: {
      eyebrow: 'OUR FOUNDATIONS',
      h2: 'The Values We Work By',
      v1num: '01', v1title: 'Safety', v1text: 'Protect people and the workplace in every assignment.',
      v2num: '02', v2title: 'Reliability', v2text: 'Deliver what has been agreed, every time.',
      v3num: '03', v3title: 'Accountability', v3text: 'Take ownership of actions and outcomes.',
      v4num: '04', v4title: 'Quality', v4text: 'Maintain consistent service standards.',
      v5num: '05', v5title: 'Responsiveness', v5text: 'Act promptly and communicate clearly.',
      v6num: '06', v6title: 'Respect', v6text: 'Work professionally with clients and teams.',
      whyH3: 'Beyond Maintenance. Beyond Expectations.',
      whySub: 'Three principles that define how we show up for our clients.',
      wp1label: 'WE SIMPLIFY', wp1text: 'Coordinated end-to-end support under one accountable partner.',
      wp2label: 'WE OPTIMIZE', wp2text: 'Practical deployment around your exact requirements.',
      wp3label: 'WE PROTECT', wp3text: 'Safety, continuity, and transparent communication always.'
    },
    services: {
      eyebrow: 'INTEGRATED SERVICES PORTFOLIO',
      h2: 'Six Core Service Divisions',
      sub: 'Click any division to explore our full scope of coordinated, site-ready service capabilities.',
      tab1: 'Manpower',
      tab2: 'Construction',
      tab3: 'Technical',
      tab4: 'Facility Mgmt',
      tab5: 'Cleaning',
      tab6: 'Logistics',
      d1num: 'DIVISION 01',
      d1title: 'Manpower Contracting',
      d1summary: 'Flexible, organized workforce support structured around agreed roles, site locations, assignment durations, and supervision requirements.',
      d1o1: 'Short- or long-duration workforce agreements',
      d1o2: 'Skilled & Technical trades — technicians and specialized roles',
      d1o3: 'Construction & Mechanical site personnel',
      d1o4: 'General & Operational support — general workers and drivers',
      d1o5: 'Operational follow-up & replacement coordination',
      d2num: 'DIVISION 02',
      d2title: 'Construction Workforce Support',
      d2summary: 'Practical, site-ready personnel support organized around active construction fronts, client schedules, and site safety controls.',
      d2o1: 'Civil and general site support',
      d2o2: 'Concrete and masonry activity support',
      d2o3: 'Finishing and installation workforce support',
      d2o4: 'Pre-deployment briefing, PPE compliance & site supervision',
      d3num: 'DIVISION 03',
      d3title: 'Technical & Mechanical Services',
      d3summary: 'Coordinated technical and mechanical personnel supporting facilities, industrial equipment, and routine maintenance tasks within strict site procedures.',
      d3o1: 'Mechanical and equipment assistance',
      d3o2: 'Routine technical support',
      d3o3: 'Maintenance activity assistance',
      d3o4: 'Site-coordinated technical roles',
      d4num: 'DIVISION 04',
      d4title: 'Facility Management & Property Maintenance',
      d4summary: 'Preserving the condition, continuity, and usability of commercial, residential, and occupied properties through proactive daily care.',
      d4o1: 'Routine facility support & scheduled checks',
      d4o2: 'Minor maintenance assistance',
      d4o3: 'Inspection and issue reporting',
      d4o4: 'Coordination with specialist service providers',
      d5num: 'DIVISION 05',
      d5title: 'Specialized Cleaning Services',
      d5summary: 'Organized, supervised cleaning teams tailored to facility type, operating hours, hygiene standards, and public safety.',
      d5o1: 'Mall & Retail Cleaning — entrances, common areas, floor care, washrooms',
      d5o2: 'Warehouse & Industrial Cleaning — large floor-area and dust-control routines',
      d5o3: 'Hospital & Healthcare Cleaning — strict infection-control protocol adherence',
      d5o4: 'High-Rise Building & Glass Cleaning — planned façade and elevated access cleaning',
      d5o5: 'Routine & Commercial Cleaning — scheduled daily/deep cleaning teams',
      d6num: 'DIVISION 06',
      d6title: 'Hospitality, Logistics & Support Services',
      d6summary: 'People-led operational support spanning warehouse logistics, hospitality staffing, event execution, and pest control.',
      d6o1: 'Loading, Unloading & Logistics Manpower — warehouse and driver support',
      d6o2: 'Hotel & Restaurant Staffing — front- and back-of-house hospitality roles',
      d6o3: 'Catering & Event Management Support — organized event and banquet personnel',
      d6o4: 'Pest Control Support — coordinated pest management under approved methods'
    },
    process: {
      eyebrow: 'OPERATIONAL EXCELLENCE',
      h2: 'Our Delivery Framework',
      tab1: '7-Step Service Delivery',
      tab2: '6-Stage Workforce Supply',
      ps1num: '01', ps1title: 'Enquiry', ps1text: 'Receive initial requirement',
      ps2num: '02', ps2title: 'Assessment', ps2text: 'Clarify scope, location, timing & constraints',
      ps3num: '03', ps3title: 'Planning', ps3text: 'Define service & deployment approach',
      ps4num: '04', ps4title: 'Mobilization', ps4text: 'Prepare people, documents & site reporting',
      ps5num: '05', ps5title: 'Delivery', ps5text: 'Perform agreed operational activities',
      ps6num: '06', ps6title: 'Supervision & Reporting', ps6text: 'Follow service status & feedback',
      ps7num: '07', ps7title: 'Improvement', ps7text: 'Address issues & refine agreed actions',
      ws1num: '01', ws1title: 'Requirement Assessment', ws1text: 'Confirm roles, quantity, timing & environment',
      ws2num: '02', ws2title: 'Selection', ws2text: 'Match personnel to stated requirements',
      ws3num: '03', ws3title: 'Verification', ws3text: 'Review identity & role qualification documents',
      ws4num: '04', ws4title: 'Onboarding', ws4text: 'Communicate assignment, conduct & safety expectations',
      ws5num: '05', ws5title: 'Deployment', ws5text: 'Coordinate reporting, site access & arrival',
      ws6num: '06', ws6title: 'Monitoring', ws6text: 'Track attendance, performance & ongoing support'
    },
    sectors: {
      eyebrow: 'SECTORS WE SERVE',
      h2: 'Eight Core Industry Sectors',
      s1num: '01', s1title: 'Construction & Project Sites',
      s2num: '02', s2title: 'Commercial Properties & Offices',
      s3num: '03', s3title: 'Malls & Retail Environments',
      s4num: '04', s4title: 'Warehouses & Logistics Facilities',
      s5num: '05', s5title: 'Healthcare Facilities',
      s6num: '06', s6title: 'Hospitality & Events',
      s7num: '07', s7title: 'Residential & Managed Properties',
      s8num: '08', s8title: 'Industrial Support Environments'
    },
    hse: {
      eyebrow: 'SAFETY & QUALITY STANDARDS',
      h2: 'HSE, PPE & Quality Assurance',
      hse_title: 'HSE, PPE & Safe Working Practices',
      hse_motto: '"Safety is a shared responsibility. Follow instructions. Speak up. Work safely."',
      hse_s1: 'Site induction & task awareness',
      hse_s2: 'Mandatory PPE compliance',
      hse_s3: 'Toolbox talks & supervisor observation',
      hse_s4: 'Prompt hazard & incident reporting',
      hse_s5: 'Full adherence to client site controls',
      qa_title: 'Quality Assurance & Inspection',
      qa_motto: '"Quality is built through people, process, and communication. We listen, we act, and we follow through."',
      qa_s1: 'Define clear service expectations',
      qa_s2: 'Inspect work actively during delivery',
      qa_s3: 'Record & transparently communicate issues',
      qa_s4: 'Correct agreed deficiencies promptly',
      qa_s5: 'Follow up systematically with client feedback'
    },
    partner: {
      eyebrow: 'PARTNER WITH CONFIDENCE',
      h2: 'Why Organizations Trust AMA Contracting',
      sub: 'Four pillars that anchor every client engagement.',
      t1title: 'Dedicated Site Supervision',
      t2title: 'Strict HSE & PPE Compliance',
      t3title: 'Rapid Workforce Mobilization',
      t4title: 'Transparent Service Reporting'
    },
    contact: {
      eyebrow: 'GET IN TOUCH',
      h2: 'Let Us Support Your Next Operational Requirement',
      sub: 'Reach out for a proposal, consultation, or general inquiry. We respond promptly.',
      info_title: 'Direct Contact',
      card1label: 'Company',
      card1value: 'AMA Contracting Company',
      card2label: 'Phone / WhatsApp',
      card3label: 'Email Address',
      card4label: 'Operating Region',
      card4value: 'Kingdom of Saudi Arabia',
      form_title: 'Request a Proposal',
      f_name: 'Full Name',
      f_company: 'Company / Organization',
      f_phone: 'Phone Number',
      f_email: 'Email Address',
      f_service: 'Service Division',
      f_sopt0: 'Select service division',
      f_sopt1: 'Manpower Contracting',
      f_sopt2: 'Construction Workforce',
      f_sopt3: 'Technical & Mechanical',
      f_sopt4: 'Facility Management',
      f_sopt5: 'Specialized Cleaning',
      f_sopt6: 'Hospitality & Logistics',
      f_sopt7: 'General Inquiry',
      f_details: 'Project Details & Requirements',
      f_submit: 'Send Inquiry',
      success: '✓ Thank you! Your inquiry has been sent. We will be in touch shortly.',
      error: '✗ Please fill in all required fields correctly.'
    },
    footer: {
      brand_stmt: 'Coordinated contracting, workforce supply, cleaning, and facility management across the Kingdom of Saudi Arabia.',
      col1: 'AMA Contracting',
      col2: 'Navigation',
      col3: 'Services',
      col4: 'Contact',
      link_home: 'Home',
      link_about: 'About',
      link_services: 'Services',
      link_process: 'Process',
      link_sectors: 'Sectors',
      link_contact: 'Contact',
      svc1: 'Manpower Contracting',
      svc2: 'Construction Workforce',
      svc3: 'Technical & Mechanical',
      svc4: 'Facility Management',
      svc5: 'Specialized Cleaning',
      svc6: 'Hospitality & Logistics',
      copy: '© 2026 AMA Contracting Company. All Rights Reserved.',
      lang: 'العربية'
    },
    placeholders: {
      f_name: 'Your full name',
      f_company: 'Your company or organization',
      f_phone: '+966 XXXXXXXXX',
      f_email: 'your@email.com',
      f_details: 'Describe your project or requirements...'
    },
    meta: {
      title: 'AMA Contracting Company | Integrated Contracting & Facility Solutions — KSA',
      desc: 'AMA Contracting Company delivers coordinated manpower, construction workforce, technical services, facility management, and specialized cleaning across the Kingdom of Saudi Arabia.'
    }
  },

  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'خدماتنا',
      process: 'منهجية العمل',
      sectors: 'القطاعات',
      hse: 'السلامة والجودة',
      contact: 'تواصل معنا',
      cta: 'اطلب عرض سعر',
      lang: 'English'
    },
    hero: {
      eyebrow: 'متوافق مع رؤية السعودية 2030 • حلول المقاولات وإدارة المرافق المتكاملة',
      h1a: 'حيث يلتقي الطموح العالمي',
      h1b: 'بالخبرة الرفيعة',
      sub: 'تقدم شركة AMA للمقاولات حلولاً متكاملة في المقاولات، وتوريد القوى العاملة المؤهلة، والتنظيف المتخصص، وإدارة المرافق في جميع أنحاء المملكة العربية السعودية.',
      cta1: 'استكشف خدماتنا',
      cta2: 'تواصل مع فريقنا',
      p1num: '٠١',
      p1text: 'تنسيق متكامل للخدمات',
      p2num: '٠٢',
      p2text: 'دعم تشغيلي قائم على القوى العاملة',
      p3num: '٠٣',
      p3text: 'تواصل سريع الاستجابة مع العملاء'
    },
    about: {
      eyebrow: 'عن شركة AMA للمقاولات',
      h2: 'كوادر منسقة. دعم موثوق. وتنفيذ واضح.',
      body: 'تجمع شركة AMA للمقاولات بين دعم القوى العاملة للمقاولات، وخدمات التنظيف المتخصصة، والمساندة الفنية والميكانيكية، وصيانة العقارات ضمن منهج تشغيلي موحد ومنسق. بدءاً من تقييم الاحتياج وحتى التعبئة والإشراف الميداني المستمر، ينصب تركيزنا على جعل تقديم الخدمات اليومية واضحاً وسريع الاستجابة وموثوقاً للمنشآت في السوق السعودي.',
      badgeNum: 'المملكة',
      badgeLabel: 'تأسست · 2020',
      card1title: 'عمليات تغطي المملكة',
      card1text: 'نخدم المواقع التجارية والصناعية والمشاريع في مختلف أنحاء المملكة.',
      card2title: 'تنسيق عبر نقطة واحدة',
      card2text: 'شريك واحد موثوق للقوى العاملة والصيانة والعناية بالمرافق.',
      card3title: 'شراكات طويلة الأمد',
      card3text: 'مبنية على جودة الخدمة وسرعة الاستجابة واستمرارية التشغيل.'
    },
    vision: {
      eyebrow: 'القيادة والتوجه',
      v2030badge: 'متوافق مع رؤية السعودية 2030',
      quote: '«في شركة AMA للمقاولات، تتمثل رسالتنا في تقديم حلول موثوقة وعالية الجودة في المقاولات والقوى العاملة والتنظيف ودعم المرافق لتمكين المؤسسات من تحقيق التميز التشغيلي. واستلهاماً من مستهدفات رؤية السعودية 2030، نلتزم ببناء مستقبل يقوده الابتكار والاستدامة والتنمية الوطنية، واضعين النزاهة والاحترافية والشغف بالتميز في صميم كل ما نقوم به.»',
      attr: 'الإدارة التنفيذية — شركة AMA للمقاولات',
      visionTitle: 'رؤيتنا',
      visionText: 'أن نكون محفزاً إقليمياً موثوقاً لتحسين أداء المقاولات والمرافق والقوى العاملة من خلال الجمع بين الخدمة التي تضع الإنسان في المركز والعمليات المسؤولة والابتكار العملي.',
      missionTitle: 'رسالتنا',
      missionText: 'دعم العملاء بكوادر منسقة وعمليات موثوقة وخدمات سريعة الاستجابة تساعد الأصول والمشاريع وأماكن العمل على التشغيل بأمان وكفاءة واتساق.'
    },
    values: {
      eyebrow: 'ركائزنا الجوهرية',
      h2: 'القيم التي تحكم عملنا',
      v1num: '٠١', v1title: 'السلامة', v1text: 'حماية الأفراد ومكان العمل في كل مهمة.',
      v2num: '٠٢', v2title: 'الموثوقية', v2text: 'تنفيذ ما تم الاتفاق عليه في كل مرة.',
      v3num: '٠٣', v3title: 'المساءلة', v3text: 'تحمل مسؤولية الإجراءات والنتائج.',
      v4num: '٠٤', v4title: 'الجودة', v4text: 'الحفاظ على معايير خدمة متسقة.',
      v5num: '٠٥', v5title: 'سرعة الاستجابة', v5text: 'التحرك في الوقت المناسب والتواصل بوضوح.',
      v6num: '٠٦', v6title: 'الاحترام', v6text: 'العمل بمهنية مع العملاء والفرق.',
      whyH3: 'أبعد من الصيانة. وأبعد من التوقعات.',
      whySub: 'ثلاثة مبادئ تحدد كيفية تعاملنا مع عملائنا.',
      wp1label: 'نُبسّط', wp1text: 'دعم منسق من البداية إلى النهاية عبر شريك واحد.',
      wp2label: 'نُحسّن', wp2text: 'نشر عملي للكوادر وفقاً للاحتياج الفعلي.',
      wp3label: 'نحمي', wp3text: 'السلامة والاستمرارية والتواصل الشفاف دائماً.'
    },
    services: {
      eyebrow: 'محفظة الخدمات المتكاملة',
      h2: 'ست أقسام خدمية متكاملة',
      sub: 'انقر على أي قسم لاستكشاف نطاق خدماتنا الميدانية الكاملة.',
      tab1: 'القسم ٠١ — القوى العاملة',
      tab2: 'القسم ٠٢ — الإنشاءات',
      tab3: 'القسم ٠٣ — الخدمات الفنية',
      tab4: 'القسم ٠٤ — إدارة المرافق',
      tab5: 'القسم ٠٥ — التنظيف',
      tab6: 'القسم ٠٦ — الخدمات اللوجستية',
      d1num: 'القسم ٠١',
      d1title: 'مقاولات القوى العاملة',
      d1summary: 'دعم مرن ومنظم للقوى العاملة وفق الأدوار المتفق عليها ومواقع العمل ومدة المهمة ومتطلبات الإشراف.',
      d1o1: 'دعم لفترات قصيرة أو طويلة وفقاً للاتفاق',
      d1o2: 'العمالة الماهرة والفنية — فنيون ومهن متخصصة',
      d1o3: 'دعم الإنشاءات والميكانيكا — مساندة أنشطة الموقع والمعدات',
      d1o4: 'الدعم العام والتشغيلي — عمال عموميون وسائقون',
      d1o5: 'المتابعة التشغيلية وتنسيق الاستبدال عند الاتفاق',
      d2num: 'القسم ٠٢',
      d2title: 'دعم القوى العاملة للإنشاءات',
      d2summary: 'دعم عملي بالكوادر لبيئات الإنشاءات النشطة، منظمة وفق أولويات الموقع وجبهات العمل اليومية وضوابط السلامة.',
      d2o1: 'دعم الأعمال المدنية والعامة بالموقع',
      d2o2: 'دعم أنشطة الخرسانة والمباني',
      d2o3: 'دعم كوادر التشطيبات والتركيبات',
      d2o4: 'إحاطة ما قبل النشر، والالتزام بمعدات الوقاية، والإشراف الميداني',
      d3num: 'القسم ٠٣',
      d3title: 'الخدمات الفنية والميكانيكية',
      d3summary: 'دعم فني وميكانيكي منسق للمرافق والمعدات والأصول التشغيلية ضمن إجراءات الموقع ومعايير العمل الآمن.',
      d3o1: 'مساندة الأعمال الميكانيكية والمعدات',
      d3o2: 'الدعم الفني الروتيني',
      d3o3: 'مساندة أنشطة الصيانة',
      d3o4: 'أدوار فنية منسقة بالموقع',
      d4num: 'القسم ٠٤',
      d4title: 'إدارة المرافق وصيانة العقارات',
      d4summary: 'الحفاظ على جاهزية واستمرارية المساحات التجارية والسكنية والمشغولة من خلال صيانة منسقة وعناية يومية استباقية.',
      d4o1: 'دعم المرافق الروتيني والفحوصات المجدولة',
      d4o2: 'مساندة أعمال الصيانة البسيطة',
      d4o3: 'الفحص والإبلاغ عن الملاحظات',
      d4o4: 'التنسيق مع مقدمي الخدمات المتخصصين',
      d5num: 'القسم ٠٥',
      d5title: 'خدمات التنظيف المتخصصة',
      d5summary: 'فرق تنظيف منظمة وتحت إشراف مباشر، مصممة وفقاً لنوع المنشأة وساعات العمل ومعايير النظافة والسلامة العامة.',
      d5o1: 'تنظيف المراكز التجارية والتجزئة — المداخل والمساحات المشتركة ودورات المياه',
      d5o2: 'تنظيف المستودعات والمنشآت الصناعية — مساحات الأرضيات الكبيرة ومناطق التحميل',
      d5o3: 'تنظيف المستشفيات والمنشآت الصحية — الالتزام الصارم ببروتوكولات مكافحة العدوى',
      d5o4: 'تنظيف المباني الشاهقة والزجاج — تنظيف الواجهات المرتفعة بأساليب آمنة ومعتمدة',
      d5o5: 'التنظيف الدوري والتجاري — فرق تنظيف يومي وعميق بإشراف مباشر',
      d6num: 'القسم ٠٦',
      d6title: 'الضيافة والخدمات اللوجستية والدعم الإضافي',
      d6summary: 'دعم تشغيلي قائم على الكوادر يشمل اللوجستيات والمستودعات وضيافة الفنادق والفعاليات ومكافحة الآفات.',
      d6o1: 'التحميل والتنزيل والدعم اللوجستي — طواقم المستودعات والسائقون',
      d6o2: 'موظفو الفنادق والمطاعم — أدوار الضيافة الأمامية والخلفية',
      d6o3: 'دعم خدمات الطعام والفعاليات — كوادر منظمة للفعاليات والمأدبات',
      d6o4: 'دعم مكافحة الآفات — إدارة منسقة وفق النطاق المعتمد وأساليب السلامة'
    },
    process: {
      eyebrow: 'التميز التشغيلي',
      h2: 'إطار تقديم الخدمة',
      tab1: 'عملية تقديم الخدمة — 7 مراحل',
      tab2: 'نموذج توريد القوى العاملة — 6 مراحل',
      ps1num: '٠١', ps1title: 'الاستفسار', ps1text: 'استلام المتطلب الأولي',
      ps2num: '٠٢', ps2title: 'التقييم', ps2text: 'توضيح النطاق والموقع والتوقيت والقيود',
      ps3num: '٠٣', ps3title: 'التخطيط', ps3text: 'تحديد منهج الخدمة والنشر',
      ps4num: '٠٤', ps4title: 'التعبئة', ps4text: 'تجهيز الأفراد والوثائق والتقارير للموقع',
      ps5num: '٠٥', ps5title: 'التنفيذ', ps5text: 'أداء الأنشطة المتفق عليها',
      ps6num: '٠٦', ps6title: 'الإشراف والتقارير', ps6text: 'متابعة حالة الخدمة والملاحظات',
      ps7num: '٠٧', ps7title: 'التحسين', ps7text: 'معالجة الملاحظات وتطوير الإجراءات',
      ws1num: '٠١', ws1title: 'تقييم الاحتياج', ws1text: 'تأكيد الأدوار والعدد والتوقيت وبيئة العمل',
      ws2num: '٠٢', ws2title: 'الاختيار', ws2text: 'مواءمة الأفراد مع المتطلب المحدد',
      ws3num: '٠٣', ws3title: 'التحقق', ws3text: 'مراجعة وثائق الهوية والمؤهلات',
      ws4num: '٠٤', ws4title: 'التهيئة', ws4text: 'توضيح المهمة والسلوك ومتطلبات السلامة',
      ws5num: '٠٥', ws5title: 'النشر', ws5text: 'تنسيق الحضور والدخول والوصول للموقع',
      ws6num: '٠٦', ws6title: 'المتابعة', ws6text: 'متابعة الحضور والأداء والدعم المتفق عليه'
    },
    sectors: {
      eyebrow: 'القطاعات التي نخدمها',
      h2: 'ثمانية قطاعات صناعية رئيسية',
      s1num: '٠١', s1title: 'مواقع الإنشاءات والمشروعات',
      s2num: '٠٢', s2title: 'العقارات التجارية والمكاتب',
      s3num: '٠٣', s3title: 'المراكز التجارية وبيئات التجزئة',
      s4num: '٠٤', s4title: 'المستودعات والمنشآت اللوجستية',
      s5num: '٠٥', s5title: 'منشآت الرعاية الصحية',
      s6num: '٠٦', s6title: 'منشآت الضيافة والفعاليات',
      s7num: '٠٧', s7title: 'العقارات السكنية والمدارة',
      s8num: '٠٨', s8title: 'بيئات الدعم الصناعي'
    },
    hse: {
      eyebrow: 'معايير السلامة والجودة',
      h2: 'الصحة والسلامة والبيئة وضمان الجودة',
      hse_title: 'الصحة والسلامة والبيئة وممارسات العمل الآمن',
      hse_motto: '«السلامة مسؤولية مشتركة. اتبع التعليمات. تحدث عند الحاجة. اعمل بأمان.»',
      hse_s1: 'تعريف الموقع والوعي بالمهمة',
      hse_s2: 'الالتزام بمعدات الوقاية الشخصية المطلوبة',
      hse_s3: 'الإحاطات التوجيهية وملاحظة المشرف',
      hse_s4: 'الإبلاغ الفوري عن المخاطر والحوادث',
      hse_s5: 'الالتزام التام بضوابط موقع العميل',
      qa_title: 'ضمان الجودة والتفتيش',
      qa_motto: '«تُبنى الجودة من خلال الأفراد والعمليات والتواصل. نستمع، نتحرك، ونكمل حتى النهاية.»',
      qa_s1: 'تحديد توقعات الخدمة بوضوح',
      qa_s2: 'فحص العمل ميدانياً أثناء التنفيذ',
      qa_s3: 'تسجيل الملاحظات والتواصل بشأنها بشفافية',
      qa_s4: 'تصحيح أوجه القصور المتفق عليها سريعاً',
      qa_s5: 'المتابعة المستمرة عبر ملاحظات العميل'
    },
    partner: {
      eyebrow: 'شراكة ثقة',
      h2: 'لماذا تثق المنشآت بشركة AMA للمقاولات',
      sub: 'أربعة ركائز تُرسي كل تعامل مع عملائنا.',
      t1title: 'إشراف ميداني مخصص',
      t2title: 'التزام صارم بالسلامة المهنية',
      t3title: 'سرعة تعبئة ونشر الكوادر',
      t4title: 'تقارير خدمة واضحة وشفافة'
    },
    contact: {
      eyebrow: 'تواصل معنا',
      h2: 'دعنا ندعم متطلباتك التشغيلية القادمة',
      sub: 'تواصل معنا للحصول على عرض سعر أو استشارة أو استفسار عام. نستجيب في أسرع وقت.',
      info_title: 'التواصل المباشر',
      card1label: 'الشركة',
      card1value: 'شركة AMA للمقاولات',
      card2label: 'الهاتف / واتساب',
      card3label: 'البريد الإلكتروني',
      card4label: 'نطاق العمل',
      card4value: 'المملكة العربية السعودية',
      form_title: 'اطلب عرض سعر',
      f_name: 'الاسم الكامل',
      f_company: 'الشركة / المنشأة',
      f_phone: 'رقم الجوال',
      f_email: 'البريد الإلكتروني',
      f_service: 'نوع الخدمة المطلوبة',
      f_sopt0: 'اختر قسم الخدمة',
      f_sopt1: 'القسم ٠١ — مقاولات القوى العاملة',
      f_sopt2: 'القسم ٠٢ — دعم قوى الإنشاءات',
      f_sopt3: 'القسم ٠٣ — الخدمات الفنية والميكانيكية',
      f_sopt4: 'القسم ٠٤ — إدارة المرافق',
      f_sopt5: 'القسم ٠٥ — خدمات التنظيف المتخصصة',
      f_sopt6: 'القسم ٠٦ — الضيافة والخدمات اللوجستية',
      f_sopt7: 'استفسار عام',
      f_details: 'تفاصيل المشروع / المتطلبات',
      f_submit: 'إرسال الطلب',
      success: '✓ شكراً! تم إرسال طلبك بنجاح. سنتواصل معك قريباً.',
      error: '✗ يرجى ملء جميع الحقول المطلوبة بشكل صحيح.'
    },
    footer: {
      brand_stmt: 'مقاولات منسقة، وتوريد قوى عاملة، وتنظيف متخصص، وإدارة مرافق في أنحاء المملكة العربية السعودية.',
      col1: 'AMA للمقاولات',
      col2: 'التنقل',
      col3: 'الخدمات',
      col4: 'تواصل معنا',
      link_home: 'الرئيسية',
      link_about: 'من نحن',
      link_services: 'خدماتنا',
      link_process: 'منهجية العمل',
      link_sectors: 'القطاعات',
      link_contact: 'تواصل معنا',
      svc1: 'مقاولات القوى العاملة',
      svc2: 'دعم قوى الإنشاءات',
      svc3: 'الخدمات الفنية والميكانيكية',
      svc4: 'إدارة المرافق',
      svc5: 'خدمات التنظيف المتخصصة',
      svc6: 'الضيافة والخدمات اللوجستية',
      copy: '© 2026 شركة AMA للمقاولات. جميع الحقوق محفوظة.',
      lang: 'English'
    },
    placeholders: {
      f_name: 'الاسم الكامل',
      f_company: 'اسم شركتك أو منشأتك',
      f_phone: 'رقم الجوال',
      f_email: 'بريدك@الإلكتروني.com',
      f_details: 'صف مشروعك أو متطلباتك...'
    },
    meta: {
      title: 'شركة AMA للمقاولات | حلول مقاولات ومرافق متكاملة — المملكة العربية السعودية',
      desc: 'تقدم شركة AMA للمقاولات حلولاً منسقة في القوى العاملة والإنشاءات والخدمات الفنية وإدارة المرافق والتنظيف المتخصص في أنحاء المملكة العربية السعودية.'
    }
  }
};

/**
 * Safely resolve a dot-notation key from the translations object
 */
function getNestedTranslation(obj, key) {
  return key.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : null), obj);
}

/**
 * Apply the selected language to the entire document
 */
function setLanguage(lang) {
  const isArabic = lang === 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
  localStorage.setItem('ama_lang', lang);

  const dict = translations[lang];

  // Text nodes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const value = getNestedTranslation(dict, key);
    if (value !== null) el.textContent = value;
  });

  // HTML nodes (for rich content)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    const value = getNestedTranslation(dict, key);
    if (value !== null) el.innerHTML = value;
  });

  // Placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const value = getNestedTranslation(dict, key);
    if (value !== null) el.setAttribute('placeholder', value);
  });

  // Page title & meta
  const metaTitle = getNestedTranslation(dict, 'meta.title');
  if (metaTitle) document.title = metaTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  const metaDescVal = getNestedTranslation(dict, 'meta.desc');
  if (metaDesc && metaDescVal) metaDesc.setAttribute('content', metaDescVal);

  // Update all lang toggle buttons
  document.querySelectorAll('.lang-toggle, .footer-lang-toggle').forEach(btn => {
    btn.textContent = isArabic ? 'English' : 'العربية';
  });

  // Update nav active link styling direction
  updateNavActiveState();
}

/**
 * Toggle between en and ar
 */
function toggleLanguage() {
  const current = document.documentElement.lang || 'en';
  setLanguage(current === 'en' ? 'ar' : 'en');
}

/**
 * Initialize language from localStorage or default to 'en'
 */
function initLanguage() {
  const saved = localStorage.getItem('ama_lang') || 'en';
  setLanguage(saved);
}

function updateNavActiveState() {
  // handled by scroll observer
}

// Export for use in main.js
window.AMAi18n = { setLanguage, toggleLanguage, initLanguage, translations };
