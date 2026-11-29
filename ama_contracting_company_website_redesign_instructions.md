# Antigravity Agent Instructions: AMA Contracting Company Website Redesign

## 1. Mission Objective

You are tasked with completely redesigning and rebranding an existing static website (built in vanilla **HTML, CSS, and JavaScript**, previously branded as *AS Prime Contracting Company*) into an **ultra-luxury, industry-ready corporate profile website** for **AMA Contracting Company** (`شركة AMA للمقاولات`).

The final website must:

1. Maintain a clean, dependency-light **HTML5, CSS3, and Vanilla JS** stack (no heavy build tools or frameworks required unless already present in the repository).

2. Reflect a **luxury executive architectural aesthetic** anchored strictly to the color palette of the new **AMA Contracting Company** logo (Obsidian Black, Metallic Champagne Gold, Warm Bronze, and Crisp Alabaster White).

3. Integrate all core business capabilities, operational frameworks, HSE/QA standards, and sector expertise extracted from the company profile (provided in full in Section 5), fully rebranded to **AMA Contracting Company**.

4. Feature a seamless, persistent **English ↔ Arabic (`LTR` ↔ `RTL`) language toggle** that translates every visible string, updates layout direction, switches typography to native Arabic fonts, and persists across page reloads.

## 2. Phase 1 — Existing Project Audit (Execute First)

Before editing or deleting any files, analyze the existing repository thoroughly:

1. **Map the File Structure:** Inspect all `.html`, `.css`, `.js`, and `/assets` (or `/images`) files. Identify whether the existing site is a **single-page landing site** or a **multi-page website** (`index.html`, `about.html`, `services.html`, `projects.html`, `contact.html`).

2. **Preserve Useful Functional Integrations:**

   * Check if the existing Contact Form is wired to a backend endpoint (e.g., Formspree, EmailJS, PHP handler, or Netlify Forms). If so, preserve the integration mechanism while updating the recipient email to `Infoprime282@gmail.com`.

   * Check if the existing `projects` section contains real past projects belonging to the company. If authentic project photos/titles exist (without old brand watermarks), preserve and elevate them into the new luxury Portfolio/Projects showcase.

   * Check if the existing codebase specifies a verified office address, Google Maps embed, or social media URLs. Preserve verified links; remove any references to `AS Prime` or `asprimecontracting.com` unless the domain itself is still hosted there.

3. **Locate the New Logo Asset:** Ensure the new **AMA Contracting Company** logo image is placed in `/assets/images/ama-logo.jpeg` (and generate or prepare a transparent/dark-background-friendly treatment — see Section 6.1).

4. **Decide Architecture:**

   * If the current site is single-page with anchor links (`#home`, `#about`, `#services`, `#process`, `#sectors`, `#hse-qa`, `#contact`), retain a cohesive **single-page flagship profile** (or cleanly linked multi-page layout if the existing repo has multiple `.html` pages, ensuring the shared header, footer, and language switcher work identically on every page).

## 3. Phase 2 — Brand Identity & Contact Information Overhaul

### 3.1 Official Updated Company Details (Mandatory)

Replace **100%** of legacy brand names (*AS Prime Contracting Company*, *Luxury Vision*, *Luxury Vision Trading*, *رؤية ترف التجارية*, *لاكشري فيجن*) and legacy contact info with the following verified data:

| Field | English Value | Arabic Value | 
| ----- | ----- | ----- | 
| **Company Name** | `AMA Contracting Company` | `شركة AMA للمقاولات` | 
| **Short Brand Mark** | `AMA Contracting` | `AMA للمقاولات` | 
| **Phone Number (Display)** | `0575621102` | `0575621102` | 
| **Phone Link (`href`)** | `tel:+966575621102` | `tel:+966575621102` | 
| **WhatsApp Link** | `https://wa.me/966575621102` | `https://wa.me/966575621102` | 
| **Email Address** | `Infoprime282@gmail.com` | `Infoprime282@gmail.com` | 
| **Operating Region** | `Kingdom of Saudi Arabia` *(use Jeddah, KSA or existing repo city if verified)* | `المملكة العربية السعودية` *(أو جدة، المملكة العربية السعودية)* | 

### 3.2 Strict Rebranding Guardrails (DO NOT COPY FROM SOURCE PDF)

* **DO NOT** include the old Commercial Registration number (`4030388954`) from the reference PDF.

* **DO NOT** include the old CEO name (`Mohammed Jaber Alotaibi` / `محمد جبر العتيبي`). Attribute the leadership message to **Executive Leadership — AMA Contracting Company** (`الإدارة التنفيذية — شركة AMA للمقاولات`), unless a verified CEO name exists in the current repository.

* **DO NOT** include legacy emails (`Info@luxuryvisionsa.com`), legacy phone numbers (`+966 50 333 4987`), or legacy domains (`www.luxuryvisionsa.com`).

* **DO NOT** copy the third-party client logos from Page 29 of the PDF (Sun & Sand Sports, The North Face, etc.) unless explicitly present in the existing project's verified client list. Instead, build a **"Partner With Confidence" Corporate Credentials & Standards** showcase (see Section 5.10).

## 4. Phase 3 — Luxury Design System (Derived from the AMA Logo)

The **AMA Contracting Company** logo features architectural twin-tone skyscrapers in metallic gold and deep obsidian, framed by a golden arc and anchored on a sharp dark-chevron base. Translate this exact visual DNA into the website UI.

### 4.1 Color Palette (CSS Custom Properties)

Define these exact tokens in `:root`:

```
:root {
  /* Core Luxury Dark Surfaces (Obsidian & Charcoal from Logo) */
  --bg-obsidian: #0B0C0E;        /* Hero, Footer, Dark Statement Sections */
  --bg-charcoal: #14161A;        /* Elevated Dark Cards & Nav */
  --bg-slate-dark: #1E2127;      /* Borders / Subtle Dark Dividers */

  /* Core Luxury Light Surfaces (Editorial Contrast) */
  --bg-alabaster: #F9F8F4;       /* Warm Ivory Primary Light Sections */
  --bg-pure-white: #FFFFFF;      /* Crisp Elevated Light Cards */
  --bg-warm-tint: #F1EFE8;       /* Soft Architectural Section Alternation */

  /* Metallic Gold Palette (Sampled Directly from AMA Logo) */
  --gold-champagne: #F3D574;     /* Specular Highlight */
  --gold-primary: #D4A437;       /* Primary Accent / Buttons / Active States */
  --gold-amber: #C68E23;         /* Logo Outer Arc Accent */
  --gold-bronze: #996E1E;        /* Deep Metallic Shadow / Hover Depth */
  --gold-gradient: linear-gradient(135deg, #F3D574 0%, #D4A437 45%, #A6761E 100%);
  --gold-subtle-bg: rgba(212, 164, 55, 0.08);
  --gold-border: rgba(212, 164, 55, 0.30);

  /* Typography Colors */
  --text-light-primary: #F8F7F4;
  --text-light-muted: #A9AEB8;
  --text-dark-primary: #121418;
  --text-dark-muted: #525866;

  /* Shadows & Radii */
  --shadow-luxury: 0 20px 50px rgba(0, 0, 0, 0.12);
  --shadow-gold-glow: 0 10px 30px rgba(212, 164, 55, 0.22);
  --radius-sm: 4px;
  --radius-md: 10px;
  --radius-lg: 16px;
}

```

### 4.2 Typography Pairing (Google Fonts)

Load these fonts in `<head>` for a high-contrast architectural luxury feel:

* **English Headings:** `'Cinzel'` or `'Cormorant Garamond'` (or `'Playfair Display'`) — weight 600–700 for monumental luxury presence, paired with uppercase micro-eyebrows in `'Plus Jakarta Sans'` (`letter-spacing: 0.18em`).

* **English Body & UI:** `'Plus Jakarta Sans'` (weights 400, 500, 600, 700) — ultra-clean, modern corporate legibility.

* **Arabic Headings & Body (`html[lang="ar"]`):** `'Cairo'` (weights 400, 600, 700, 800) or `'IBM Plex Sans Arabic'` for crisp executive corporate Arabic. Avoid ornate calligraphic fonts for body text; use `'Tajawal'` or `'Cairo'` for razor-sharp UI readability.

### 4.3 Luxury Visual Language & Layout Principles

* **Alternating Dark / Light Architectural Rhythm:** Alternate between **Obsidian Dark (`#0B0C0E`)** and **Warm Alabaster (`#F9F8F4`)** sections so the page feels like an exclusive printed executive dossier come to life.

* **Architectural Accents:** Use subtle 1px hairline gold rules (`1px solid var(--gold-border)`), thin vertical gold accent bars beside section titles, numbered editorial indices (`01`, `02`, `03` in muted metallic gold), and subtle geometric chevron/grid background watermarks echoing the AMA logo's skyscraper silhouette.

* **Glassmorphic Sticky Header:** Transparent over the dark Hero with subtle blur (`backdrop-filter: blur(14px)`), transitioning to solid `rgba(11, 12, 14, 0.94)` with a `1px solid var(--gold-border)` bottom border on scroll.

* **Refined Buttons:**

  * *Primary CTA:* Metallic gold gradient background (`--gold-gradient`), deep obsidian text (`#0B0C0E`), subtle shimmer sweep on hover, crisp uppercase tracking.

  * *Secondary CTA:* Transparent with `1px solid var(--gold-primary)` border, transitioning smoothly to gold fill on hover.

* **Generous Whitespace:** Minimum `96px–120px` vertical padding on desktop sections (`64px` on mobile), max-width container `1280px`. Avoid cramped cards or cluttered borders.

* **Micro-Interactions:** Smooth scroll-reveal animations using `IntersectionObserver` (subtle `translateY(24px)` + opacity fade, `0.6s cubic-bezier(0.22, 1, 0.36, 1)`), subtle card elevation on hover, and smooth tab transitions.

## 5. Phase 4 — Complete Website Architecture & Bilingual Content Blueprint

Use the content below to structure the website. **Every section must support both English and Arabic seamlessly.**

### 5.1 Sticky Navigation Bar

* **Left (Right in RTL):** AMA Contracting Company Logo + Brand Name (`AMA Contracting Company` / `شركة AMA للمقاولات`).

* **Center Nav Links:**

  * Home (`الرئيسية`)

  * About (`من نحن`)

  * Services (`خدماتنا`)

  * Process (`منهجية العمل`)

  * Sectors (`القطاعات`)

  * HSE & Quality (`السلامة والجودة`)

  * Contact (`تواصل معنا`)

* **Right (Left in RTL):**

  * **Language Toggle Pill:** `EN | العربية` (prominent, gold-bordered pill button).

  * **Primary Action Button:** `Request a Proposal` / `اطلب عرض سعر` (scrolls to `#contact`).

* **Mobile:** Smooth slide-in obsidian drawer with full navigation and language toggle.

### 5.2 Section 1: Hero Section (Full-Viewport Dark Obsidian + Architectural Backdrop)

* **Visual:** Full-bleed dark-graded luxury construction/modern Saudi skyline/corporate facility photography with a rich obsidian vignette overlay (`linear-gradient(180deg, rgba(11,12,14,0.80) 0%, rgba(11,12,14,0.65) 50%, rgba(11,12,14,0.95) 100%)`).

* **Eyebrow Badge:**

  * EN: `SAUDI VISION 2030 ALIGNED • INTEGRATED CONTRACTING & FACILITY SOLUTIONS`

  * AR: `متوافق مع رؤية السعودية 2030 • حلول المقاولات وإدارة المرافق المتكاملة`

* **Main Headline (`H1`):**

  * EN: `Where World-Class Ambition Meets Elite Expertise`

  * AR: `حيث يلتقي الطموح العالمي بالخبرة الرفيعة`

* **Subheadline:**

  * EN: `AMA Contracting Company delivers coordinated contracting, skilled workforce supply, specialized cleaning, and facility management across the Kingdom of Saudi Arabia.`

  * AR: `تقدم شركة AMA للمقاولات حلولاً متكاملة في المقاولات، وتوريد القوى العاملة المؤهلة، والتنظيف المتخصص، وإدارة المرافق في جميع أنحاء المملكة العربية السعودية.`

* **CTAs:**

  * Primary: `Explore Our Services` / `استكشف خدماتنا` (`#services`)

  * Secondary: `Contact Our Team` / `تواصل مع فريقنا` (`#contact`)

* **Hero Bottom Strip (3 Executive Pillars):**

  1. `01` — EN: `Integrated Service Coordination` | AR: `تنسيق متكامل للخدمات`

  2. `02` — EN: `Workforce-Led Operational Support` | AR: `دعم تشغيلي قائم على القوى العاملة`

  3. `03` — EN: `Responsive Client Communication` | AR: `تواصل سريع الاستجابة مع العملاء`

### 5.3 Section 2: Corporate Opening & About AMA Contracting Company (Warm Alabaster Light Section)

* **Split 2-Column Editorial Layout:** Left column holds narrative & milestones; right column holds a luxury framed architectural photo with a floating gold-accented badge (`Established 2020 • KSA` — *verify year against existing codebase*).

* **Eyebrow:** EN: `ABOUT AMA CONTRACTING COMPANY` | AR: `عن شركة AMA للمقاولات`

* **Headline:**

  * EN: `Coordinated People. Reliable Support. Clear Delivery.`

  * AR: `كوادر منسقة. دعم موثوق. وتنفيذ واضح.`

* **Body Copy:**

  * EN: `AMA Contracting Company brings together contracting workforce support, specialized cleaning services, technical and mechanical assistance, and property maintenance through one coordinated operating approach. From requirement assessment to mobilization and ongoing site supervision, our focus is to make day-to-day service delivery clear, responsive, and dependable for organizations across the Saudi market.`

  * AR: `تجمع شركة AMA للمقاولات بين دعم القوى العاملة للمقاولات، وخدمات التنظيف المتخصصة، والمساندة الفنية والميكانيكية، وصيانة العقارات ضمن منهج تشغيلي موحد ومنسق. بدءاً من تقييم الاحتياج وحتى التعبئة والإشراف الميداني المستمر، ينصب تركيزنا على جعل تقديم الخدمات اليومية واضحاً وسريع الاستجابة وموثوقاً للمنشآت في السوق السعودي.`

* **3 Highlight Cards:**

  1. EN: `KSA-Wide Operations` — `Serving commercial, industrial, and project sites across the Kingdom.`
     AR: `عمليات تغطي المملكة` — `نخدم المواقع التجارية والصناعية والمشاريع في مختلف أنحاء المملكة.`

  2. EN: `Single-Point Coordination` — `One accountable partner for manpower, maintenance, and facility care.`
     AR: `تنسيق عبر نقطة واحدة` — `شريك واحد موثوق للقوى العاملة والصيانة والعناية بالمرافق.`

  3. EN: `Long-Term Partnerships` — `Built on service quality, responsiveness, and operational continuity.`
     AR: `شراكات طويلة الأمد` — `مبنية على جودة الخدمة وسرعة الاستجابة واستمرارية التشغيل.`

### 5.4 Section 3: Executive Message, Vision, Mission & Vision 2030 (Obsidian Dark Section)

* **Top Feature — Executive Leadership Message & Vision 2030 Alignment:**

  * Include a subtle, dignified gold-accented Vision 2030 alignment badge/call-out.

  * **EN Quote:** *"At AMA Contracting Company, our mission is to deliver reliable, high-quality contracting, workforce, cleaning, and facility support solutions that empower organizations to achieve operational excellence. Inspired by the goals of Saudi Vision 2030, we are committed to building a future driven by innovation, sustainability, and national development. Integrity, professionalism, and a passion for excellence are at the heart of everything we do."*

  * **AR Quote:** *"في شركة AMA للمقاولات، تتمثل رسالتنا في تقديم حلول موثوقة وعالية الجودة في المقاولات والقوى العاملة والتنظيف ودعم المرافق لتمكين المؤسسات من تحقيق التميز التشغيلي. واستلهاماً من مستهدفات رؤية السعودية 2030، نلتزم ببناء مستقبل يقوده الابتكار والاستدامة والتنمية الوطنية، واضعين النزاهة والاحترافية والشغف بالتميز في صميم كل ما نقوم به."*

  * **Attribution:** EN: `Executive Leadership — AMA Contracting Company` | AR: `الإدارة التنفيذية — شركة AMA للمقاولات`

* **Two Side-by-Side Luxury Dark Glass Cards (Vision & Mission):**

  * **Our Vision (`رؤيتنا`):**

    * EN: `To be a trusted regional catalyst for superior contracting, facility, and workforce performance by combining human-centred service, responsible operations, and practical innovation.`

    * AR: `أن نكون محفزاً إقليمياً موثوقاً لتحسين أداء المقاولات والمرافق والقوى العاملة من خلال الجمع بين الخدمة التي تضع الإنسان في المركز والعمليات المسؤولة والابتكار العملي.`

  * **Our Mission (`رسالتنا`):**

    * EN: `To support clients with coordinated people, reliable processes, and responsive service delivery that helps assets, projects, and workplaces operate safely, efficiently, and consistently.`

    * AR: `دعم العملاء بكوادر منسقة وعمليات موثوقة وخدمات سريعة الاستجابة تساعد الأصول والمشاريع وأماكن العمل على التشغيل بأمان وكفاءة واتساق.`

### 5.5 Section 4: Core Values & Why Choose AMA (Warm Alabaster Light Section)

* **Part A — 6 Core Values (3x2 Minimalist Editorial Grid with Gold Icons & Numbers):**

  1. `01` **Safety (`السلامة`):** Protect people and the workplace / حماية الأفراد ومكان العمل

  2. `02` **Reliability (`الموثوقية`):** Deliver what has been agreed / تنفيذ ما تم الاتفاق عليه

  3. `03` **Accountability (`المساءلة`):** Take ownership of actions and outcomes / تحمل مسؤولية الإجراءات والنتائج

  4. `04` **Quality (`الجودة`):** Maintain consistent service standards / الحفاظ على معايير خدمة متسقة

  5. `05` **Responsiveness (`سرعة الاستجابة`):** Act promptly and communicate clearly / التحرك في الوقت المناسب والتواصل بوضوح

  6. `06` **Respect (`الاحترام`):** Work professionally with clients and teams / العمل بمهنية مع العملاء والفرق

* **Part B — "Why Choose AMA Contracting Company" Banner (`Beyond Maintenance. Beyond Expectations.` / `أبعد من الصيانة. وأبعد من التوقعات.`):**

  * 3 High-Impact Pillars:

    * **WE SIMPLIFY (`نُبسّط`):** Coordinated end-to-end support / دعم منسق من البداية إلى النهاية

    * **WE OPTIMIZE (`نُحسّن`):** Practical deployment around your exact requirements / نشر عملي للكوادر وفقاً للاحتياج الفعلي

    * **WE PROTECT (`نحمي`):** Safety, continuity, and transparent communication / السلامة والاستمرارية والتواصل الشفاف

### 5.6 Section 5: Integrated Services Portfolio (Interactive Luxury Showcase — Dark Obsidian Section)

**Design Directive:** Do NOT dump 14 pages of service text into a long static wall. Build an **Interactive Tabbed / Filterable Executive Services Explorer** with 6 core divisions. Clicking any division (or "View Details" modal/panel) displays the full sub-services, high-resolution themed photography, and bulleted deliverables.

#### Division 01: Manpower Contracting (`مقاولات القوى العاملة`)

* **Summary (EN):** Flexible, organized workforce support structured around agreed roles, site locations, assignment durations, and supervision requirements.

* **Summary (AR):** دعم مرن ومنظم للقوى العاملة وفق الأدوار المتفق عليها ومواقع العمل ومدة المهمة ومتطلبات الإشراف.

* **Key Offerings:**

  * Short- or long-duration workforce agreements (`دعم لفترات قصيرة أو طويلة وفقاً للاتفاق`)

  * Skilled & Technical trades (`العمالة الماهرة والفنية — فنيون ومهن متخصصة`)

  * Construction & Mechanical site personnel (`دعم الإنشاءات والميكانيكا — مساندة أنشطة الموقع والمعدات`)

  * General & Operational support (`الدعم العام والتشغيلي — عمال عموميون وسائقون`)

  * Operational follow-up & replacement coordination (`المتابعة التشغيلية وتنسيق الاستبدال عند الاتفاق`)

#### Division 02: Construction Workforce Support (`دعم القوى العاملة للإنشاءات`)

* **Summary (EN):** Practical, site-ready personnel support organized around active construction fronts, client schedules, and site safety controls.

* **Summary (AR):** دعم عملي بالكوادر لبيئات الإنشاءات النشطة، منظمة وفق أولويات الموقع وجبهات العمل اليومية وضوابط السلامة.

* **Key Offerings:**

  * Civil and general site support (`دعم الأعمال المدنية والعامة بالموقع`)

  * Concrete and masonry activity support (`دعم أنشطة الخرسانة والمباني`)

  * Finishing and installation workforce support (`دعم كوادر التشطيبات والتركيبات`)

  * Pre-deployment briefing, PPE compliance & site supervision (`إحاطة ما قبل النشر، والالتزام بمعدات الوقاية، والإشراف الميداني`)

#### Division 03: Technical & Mechanical Services (`الخدمات الفنية والميكانيكية`)

* **Summary (EN):** Coordinated technical and mechanical personnel supporting facilities, industrial equipment, and routine maintenance tasks within strict site procedures.

* **Summary (AR):** دعم فني وميكانيكي منسق للمرافق والمعدات والأصول التشغيلية ضمن إجراءات الموقع ومعايير العمل الآمن.

* **Key Offerings:**

  * Mechanical and equipment assistance (`مساندة الأعمال الميكانيكية والمعدات`)

  * Routine technical support (`الدعم الفني الروتيني`)

  * Maintenance activity assistance (`مساندة أنشطة الصيانة`)

  * Site-coordinated technical roles (`أدوار فنية منسقة بالموقع`)

#### Division 04: Facility Management & Property Maintenance (`إدارة المرافق وصيانة العقارات`)

* **Summary (EN):** Preserving the condition, continuity, and usability of commercial, residential, and occupied properties through proactive daily care.

* **Summary (AR):** الحفاظ على جاهزية واستمرارية المساحات التجارية والسكنية والمشغولة من خلال صيانة منسقة وعناية يومية استباقية.

* **Key Offerings:**

  * Routine facility support & scheduled checks (`دعم المرافق الروتيني والفحوصات المجدولة`)

  * Minor maintenance assistance (`مساندة أعمال الصيانة البسيطة`)

  * Inspection and issue reporting (`الفحص والإبلاغ عن الملاحظات`)

  * Coordination with specialist service providers (`التنسيق مع مقدمي الخدمات المتخصصين`)

#### Division 05: Specialized Cleaning Services (`خدمات التنظيف المتخصصة`)

* **Summary (EN):** Organized, supervised cleaning teams tailored to facility type, operating hours, hygiene standards, and public safety.

* **Summary (AR):** فرق تنظيف منظمة وتحت إشراف مباشر، مصممة وفقاً لنوع المنشأة وساعات العمل ومعايير النظافة والسلامة العامة.

* **5 Specialized Sub-Tracks (Display as interactive sub-pills or cards):**

  1. **Mall & Retail Cleaning (`تنظيف المراكز التجارية والتجزئة`):** Entrances, common areas, floor care, washrooms, and food-court surroundings without disrupting visitors.

  2. **Warehouse & Industrial Cleaning (`تنظيف المستودعات والمنشآت الصناعية`):** Large floor-area cleaning, dust-control routines, loading zones, coordinated safely around live operations.

  3. **Hospital & Healthcare Cleaning (`تنظيف المستشفيات والمنشآت الصحية`):** Disciplined hygiene in waiting spaces, corridors, washrooms, and designated zones adhering strictly to client infection-control protocols.

  4. **High-Rise Building & Glass Cleaning (`تنظيف المباني الشاهقة والزجاج`):** Planned façade and elevated cleaning following site access assessment, approved methods, controlled work zones, and task-specific safety supervision.

  5. **Routine & Commercial Cleaning (`التنظيف الدوري والتجاري`):** Scheduled daily/deep cleaning with dedicated team supervision and equipment organization.

#### Division 06: Hospitality, Logistics & Support Services (`الضيافة والخدمات اللوجستية والدعم الإضافي`)

* **Summary (EN):** People-led operational support spanning warehouse logistics, hospitality staffing, event execution, and pest control.

* **Summary (AR):** دعم تشغيلي قائم على الكوادر يشمل اللوجستيات والمستودعات وضيافة الفنادق والفعاليات ومكافحة الآفات.

* **Key Offerings:**

  * **Loading, Unloading & Logistics Manpower (`التحميل والتنزيل والدعم اللوجستي`):** Loading/unloading crews, material movement, warehouse assistance, and drivers.

  * **Hotel & Restaurant Staffing (`موظفو الفنادق والمطاعم`):** Front-of-house and back-of-house hospitality roles.

  * **Catering & Event Management Support (`دعم خدمات الطعام والفعاليات`):** Organized personnel for corporate events, banquets, and catering.

  * **Pest Control Support (`دعم مكافحة الآفات`):** Coordinated pest management performed under approved scope and safety methods.

### 5.7 Section 6: Operational Excellence — Workforce Supply Model & Delivery Process (Alabaster Light Section)

Present a sleek **interactive toggle** between two structured horizontal/stepped timelines:

* **Tab A: 7-Step Service Delivery Process (`عملية تقديم الخدمة — 7 مراحل`):**

  1. `01` **Enquiry (`الاستفسار`):** Receive initial requirement / استلام المتطلب الأولي

  2. `02` **Assessment (`التقييم`):** Clarify scope, location, timing & constraints / توضيح النطاق والموقع والتوقيت والقيود

  3. `03` **Planning (`التخطيط`):** Define service & deployment approach / تحديد منهج الخدمة والنشر

  4. `04` **Mobilization (`التعبئة`):** Prepare people, documents & site reporting / تجهيز الأفراد والوثائق والتقارير للموقع

  5. `05` **Delivery (`التنفيذ`):** Perform agreed operational activities / أداء الأنشطة المتفق عليها

  6. `06` **Supervision & Reporting (`الإشراف والتقارير`):** Follow service status & feedback / متابعة حالة الخدمة والملاحظات

  7. `07` **Improvement (`التحسين`):** Address issues & refine agreed actions / معالجة الملاحظات وتطوير الإجراءات

* **Tab B: 6-Stage Workforce Supply Model (`نموذج توريد القوى العاملة — 6 مراحل`):**

  1. `01` **Requirement Assessment (`تقييم الاحتياج`):** Confirm roles, quantity, timing & environment / تأكيد الأدوار والعدد والتوقيت وبيئة العمل

  2. `02` **Selection (`الاختيار`):** Match personnel to stated requirements / مواءمة الأفراد مع المتطلب المحدد

  3. `03` **Verification (`التحقق`):** Review identity & role qualification documents / مراجعة وثائق الهوية والمؤهلات

  4. `04` **Onboarding (`التهيئة`):** Communicate assignment, conduct & safety expectations / توضيح المهمة والسلوك ومتطلبات السلامة

  5. `05` **Deployment (`النشر`):** Coordinate reporting, site access & arrival / تنسيق الحضور والدخول والوصول للموقع

  6. `06` **Monitoring (`المتابعة`):** Track attendance, performance & ongoing support / متابعة الحضور والأداء والدعم المتفق عليه

### 5.8 Section 7: Sectors We Serve (8-Card Architectural Grid — Dark Obsidian Section)

Display an elegant 4x2 grid of hover-illuminated dark cards with crisp gold icons:

1. `01` **Construction & Project Sites** / `مواقع الإنشاءات والمشروعات`

2. `02` **Commercial Properties & Offices** / `العقارات التجارية والمكاتب`

3. `03` **Malls & Retail Environments** / `المراكز التجارية وبيئات التجزئة`

4. `04` **Warehouses & Logistics Facilities** / `المستودعات والمنشآت اللوجستية`

5. `05` **Healthcare Facilities** / `منشآت الرعاية الصحية`

6. `06` **Hospitality & Events** / `منشآت الضيافة والفعاليات`

7. `07` **Residential & Managed Properties** / `العقارات السكنية والمدارة`

8. `08` **Industrial Support Environments** / `بيئات الدعم الصناعي`

### 5.9 Section 8: HSE, PPE & Quality Assurance (Dual Executive Showcase — Alabaster Light Section)

Two elevated side-by-side editorial pillars:

* **Left Pillar — HSE, PPE & Safe Working Practices (`الصحة والسلامة والبيئة وممارسات العمل الآمن`):**

  * *Motto:* EN: `"Safety is a shared responsibility. Follow instructions. Speak up. Work safely."` | AR: `"السلامة مسؤولية مشتركة. اتبع التعليمات. تحدث عند الحاجة. اعمل بأمان."`

  * *5 Standards:*

    1. Site induction & task awareness (`تعريف الموقع والوعي بالمهمة`)

    2. Mandatory PPE compliance (`الالتزام بمعدات الوقاية الشخصية المطلوبة`)

    3. Toolbox talks & supervisor observation (`الإحاطات التوجيهية وملاحظة المشرف`)

    4. Prompt hazard & incident reporting (`الإبلاغ الفوري عن المخاطر والحوادث`)

    5. Full adherence to client site controls (`الالتزام التام بضوابط موقع العميل`)

* **Right Pillar — Quality Assurance & Inspection (`ضمان الجودة والتفتيش`):**

  * *Motto:* EN: `"Quality is built through people, process, and communication. We listen, we act, and we follow through."` | AR: `"تُبنى الجودة من خلال الأفراد والعمليات والتواصل. نستمع، نتحرك، ونكمل حتى النهاية."`

  * *5-Step QA Cycle:*

    1. Define clear service expectations (`تحديد توقعات الخدمة بوضوح`)

    2. Inspect work actively during delivery (`فحص العمل ميدانياً أثناء التنفيذ`)

    3. Record & transparently communicate issues (`تسجيل الملاحظات والتواصل بشأنها بشفافية`)

    4. Correct agreed deficiencies promptly (`تصحيح أوجه القصور المتفق عليها سريعاً`)

    5. Follow up systematically with client feedback (`المتابعة المستمرة عبر ملاحظات العميل`)

### 5.10 Section 9: Partner With Confidence / Projects (Optional Existing Projects Integration)

* If the existing codebase (`AS Prime Contracting Company`) has authentic project cards/photos that belong to the client, migrate and restyle them into a luxury dark-gold **Featured Projects Gallery**.

* Additionally, include a clean **"Partner With Confidence" (`شراكة ثقة`)** executive trust bar highlighting:

  * *Dedicated Site Supervision (`إشراف ميداني مخصص`)*

  * *Strict HSE & PPE Compliance (`التزام صارم بالسلامة المهنية`)*

  * *Rapid Workforce Mobilization (`سرعة تعبئة ونشر الكوادر`)*

  * *Transparent Service Reporting (`تقارير خدمة واضحة وشفافة`)*

### 5.11 Section 10: Contact & Request a Proposal + Luxury Footer (Obsidian Dark Section)

* **Headline:**

  * EN: `Let Us Support Your Next Operational Requirement`

  * AR: `دعنا ندعم متطلباتك التشغيلية القادمة`

* **2-Column Layout:**

  * **Left Column (Direct Executive Contact Cards):**

    * **Company:** `AMA Contracting Company` / `شركة AMA للمقاولات`

    * **Phone / WhatsApp:** `0575621102` (clickable `tel:+966575621102` + WhatsApp quick link)

    * **Email:** `Infoprime282@gmail.com` (clickable `mailto:Infoprime282@gmail.com`)

    * **Location:** `Kingdom of Saudi Arabia` *(or verified address from existing repo)*

  * **Right Column (Interactive Consultation / Proposal Form):**

    * Fields: Full Name (`الاسم الكامل`), Company / Organization (`الشركة / المنشأة`), Phone Number (`رقم الجوال`), Email Address (`البريد الإلكتروني`), Service Division Dropdown (`نوع الخدمة المطلوبة` — populated with the 6 divisions), Project Details (`تفاصيل المشروع / المتطلبات`), Submit Button (`Send Inquiry` / `إرسال الطلب`).

    * Include clean JS validation, bilingual success/error feedback banners, and preserve existing form submission endpoint (or fallback smoothly to a pre-filled `mailto:Infoprime282@gmail.com` / WhatsApp message composer option if no backend exists).

* **Footer:**

  * AMA Contracting Company logo, short brand statement, quick anchor links, service links, contact info (`0575621102`, `Infoprime282@gmail.com`), language toggle, and copyright: `© 2026 AMA Contracting Company. All Rights Reserved.` / `© 2026 شركة AMA للمقاولات. جميع الحقوق محفوظة.`

* **Floating Quick-Action Buttons (Bottom-Right in LTR / Bottom-Left in RTL):**

  * Sleek gold-accented WhatsApp button (`https://wa.me/966575621102`) and Back-to-Top button.

## 6. Phase 5 — Imagery & Visual Asset Strategy (CRITICAL)

### 6.1 Handling the Attached AMA Logo

* Use the provided **AMA Contracting Company** logo (`ama-logo.png`).

* **Background Blending Note:** The supplied logo has a white background.

  * **Best Approach:** Remove the white background cleanly using Python (`Pillow` / `rembg` if available) or image editing so the golden skyscrapers and dark base float seamlessly on light sections, OR place the logo inside a refined, crisp architectural white/ivory badge frame (`padding: 6px 10px; border-radius: 8px; border: 1px solid var(--gold-border)`) when rendered on dark obsidian surfaces (Header/Footer) so there is zero awkward white box clash and the dark "CONTRACTING COMPANY" text remains 100% legible.

### 6.2 CRITICAL WARNING About Extracting Photos from the PDF

**DO NOT extract worker or staff photos directly from `LUXURY VISION.pdf`.**

* *Reason:* Nearly every photograph in the PDF (pages 2, 13, 14, 17, 23, 24, 25, 26) has the old **"LUXURY VISION"** blue-and-yellow diamond logo visibly printed on workers' hard hats, safety vests, uniforms, and caution signs. Using those images would leak the wrong brand identity onto AMA Contracting Company's website.

### 6.3 Sourcing Fresh, Luxury, Brand-Free Photography from the Web

Source crisp, high-resolution, royalty-free photographs (from **Unsplash** or **Pexels**, downloaded locally into `/assets/images/` or linked via reliable high-res CDN URLs, with `loading="lazy"` on below-the-fold images) and apply subtle obsidian/gold CSS color-grading overlays so all photos share a unified luxury aesthetic:

| Website Slot | Recommended Photography Subject & Search Queries | 
| ----- | ----- | 
| **Hero Background** | Dramatic architectural skyscraper construction / modern luxury glass tower skyline at dusk (`"modern luxury skyscraper architecture dark dusk"`, `"saudi arabia skyline modern architecture"`) | 
| **About Section** | Engineers reviewing architectural blueprints on a clean modern site (`"construction engineers blueprints modern building"`, `"architects reviewing plans luxury office"`) | 
| **Manpower & Construction** | Professional uniformed engineers/technicians in clean hard hats and high-vis vests (no third-party logos) (`"construction site engineers hard hats team"`, `"civil engineering project site"`) | 
| **Technical & Mechanical** | Modern MEP/HVAC industrial plant room technician inspecting precision piping (`"industrial technician mechanical plant room"`, `"electrical engineer modern facility"`) | 
| **Facility Management** | Polished luxury marble corporate lobby / modern executive office interior (`"luxury modern corporate lobby marble architecture"`, `"executive glass office building interior"`) | 
| **Cleaning Services** | Gleaming luxury shopping mall atrium / high-rise glass facade / spotless hospital corridor (`"luxury shopping mall marble atrium"`, `"high rise glass facade architecture"`) | 
| **Logistics & Hospitality** | Modern organized logistics warehouse / five-star luxury hotel banquet setup (`"modern logistics warehouse operations"`, `"luxury hotel fine dining table setting"`) | 
| **HSE & Quality** | Clean close-up of safety gear / engineer conducting digital tablet inspection (`"industrial safety helmet tablet inspection"`) | 

## 7. Phase 6 — Bilingual Toggle (`EN` ↔ `AR`) Technical Implementation

Implement a clean, scalable, zero-dependency internationalization system in `js/i18n.js` (or integrated into `js/main.js`):

1. **HTML Markup Convention:**

   * Tag every translatable text node with `data-i18n="section.key"`.

   * Tag form placeholders with `data-i18n-placeholder="form.key"`.

   * Tag ARIA labels and `<title>` / `<meta name="description">` dynamically on switch.

2. **Translation Dictionary (`translations` object):**

   * Structure cleanly as `const translations = { en: { ... }, ar: { ... } };` containing **100%** of the bilingual content from Section 5 (zero untranslated strings left behind).

3. **DOM & Direction Switching Logic:**

   ```
   function setLanguage(lang) {
     const isArabic = lang === 'ar';
     document.documentElement.lang = lang;
     document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
     localStorage.setItem('ama_lang', lang);
   
     document.querySelectorAll('[data-i18n]').forEach((el) => {
       const key = el.getAttribute('data-i18n');
       const value = getNestedTranslation(translations[lang], key);
       if (value) el.textContent = value;
     });
   
     document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
       const key = el.getAttribute('data-i18n-placeholder');
       const value = getNestedTranslation(translations[lang], key);
       if (value) el.setAttribute('placeholder', value);
     });
   
     updateToggleButtonState(lang);
   }
   
   ```

4. **RTL CSS Integrity:**

   * Use CSS Logical Properties wherever possible (`margin-inline-start`, `padding-inline-end`, `border-inline-start`, `inset-inline-end`) so layouts mirror flawlessly in RTL without awkward overrides.

   * Flip directional arrow icons (`→` becomes `←` or `transform: scaleX(-1)` under `[dir="rtl"]`).

   * Keep phone numbers (`0575621102`) and email addresses (`Infoprime282@gmail.com`) wrapped in `<span dir="ltr">` so digits never reverse in Arabic mode.

   * Default to English (`en`) on first visit (or detect saved `localStorage.getItem('ama_lang')`).

## 8. Phase 7 — Code Quality, Performance & QA Verification Checklist

Before concluding your work, run every check below and verify in a real browser (both desktop `1440px` and mobile `390px`, in both **English LTR** and **Arabic RTL**):

* \[ \] **Zero Legacy Text Check:** Search the entire workspace (case-insensitive) for `AS Prime`, `asprime`, `Luxury Vision`, `luxuryvision`, `4030388954`, `Alotaibi`, `333 4987`, `رؤية ترف`, `لاكشري`. Result must be **0 matches**.

* \[ \] **Contact Verification:** Confirm `AMA Contracting Company`, `0575621102`, and `Infoprime282@gmail.com` appear accurately in the Contact section, Footer, `tel:`/`mailto:` links, and WhatsApp CTA.

* \[ \] **Logo & Color Harmony:** Verify the AMA logo renders crisply on both the dark header/footer and light surfaces, and the gold/obsidian palette feels cohesive and genuinely luxury.

* \[ \] **Bilingual Completeness:** Toggle `EN ↔ العربية` and inspect every section, modal, tab, dropdown option, placeholder, and footer link. Confirm zero broken layouts, zero horizontal overflow (`overflow-x: hidden`), and proper Arabic font rendering (`Cairo` / `IBM Plex Sans Arabic`).

* \[ \] **Interactive Components:** Test Services division tabs, Process/Supply Model toggle tabs, mobile hamburger menu, smooth scrolling, contact form validation, and floating WhatsApp button.

* \[ \] **SEO & Metadata:** Update `<title>`, `<meta name="description">`, Open Graph tags, and favicon (derived from the AMA logo).

* \[ \] **Zero Console Errors:** Verify the browser console has zero JavaScript errors and zero 404 image/font requests.