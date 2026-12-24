// =====================================================================
// Henry Lee (Hongda Li) Portfolio Configuration
// 修改文案、替换图片路径或新增项目，只需编辑此文件，无需改动 index.html
// 图片请统一放入 ./assets/ 文件夹，若暂未放图，页面会自动显示简约渐变占位图
// =====================================================================

window.PORTFOLIO_DATA = {
  profile: {
    brand: "Henry Lee",
    fullName: "Henry Lee · 李泓达",
    badge: "Shanghai · MedTech / B2B SaaS / FinTech Product & UX",
    headline: "Bridging Human Factors, Compliance & Business Growth.",
    subheadline:
      "Purdue HCI M.S. & Industrial Design B.S. — End-to-end product delivery spanning Siemens Healthineers CT systems, US B2B SaaS governance, and FinTech digital transformation.",
    avatar: "assets/avatar.webp",
    location: "Shanghai, China",
    email: "lihongda1010@qq.com",
    wechat: "130 0327 8627",
    phone: "+86 130 0327 8627",
    metrics: [
      { value: "35% → 65%", label: "FinTech Online Loan Conversion" },
      { value: "+30%", label: "MedTech Usability Workflow Efficiency" },
      { value: "10+ / 2", label: "CT UX Upgrades & SaaS Core Launches" },
    ],
  },

  categories: [
    { id: "all", label: "All Works" },
    { id: "ux", label: "UI / UX" },
    { id: "product", label: "Product Design" },
    { id: "concept", label: "Concept Design" },
  ],

  projects: [
    // ======================== UI / UX ========================
    {
      id: "onboard-connect",
      category: "ux",
      categoryLabel: "UI / UX",
      title: "OnBoard Connect",
      subtitle: "Simplifying B2B board recruiting to expand candidate diversity beyond closed CEO networks.",
      role: "UX Designer · Purdue Capstone & Industry Sponsor",
      year: "2022 – 2023",
      impact: "2 Core Features Launched",
      tags: ["B2B SaaS", "User Research", "Journey Mapping", "SUS & Usability Testing"],
      cover: "assets/onboard-cover.webp",
      accent: "#6C63FF",
      overview:
        "Board administrators wanted to diversify board composition beyond personal circles, yet lacked verifiable candidate evidence and structured sourcing workflows.",
      challenge:
        "Existing recruiting relied heavily on 'Friends of the CEO', creating diversity bottlenecks and inconsistent candidate evaluation across nonprofit and corporate boards.",
      approach: [
        "Conducted SWOT & competitor analysis alongside stakeholder interviews, observation, and surveys.",
        "Mapped a 5-stage recruitment journey: Assessing Board Health → Determining Needs → Sourcing → Recruiting → Evaluating.",
        "Validated navigation, filtering criteria, and new feature concepts via Scenario Testing and System Usability Scale (SUS).",
      ],
      outcome:
        "Delivered OnBoard Connect hi-fi wireframes anchored by two core modules—targeted recruiting Projects (skill & demographic screening) and optional Public Job Postings.",
      gallery: [
        { src: "assets/onboard-1.webp", caption: "Research synthesis, stakeholder pain points & 3-milestone roadmap" },
        { src: "assets/onboard-2.webp", caption: "5-stage board recruitment journey map & scenario evaluation" },
        { src: "assets/onboard-3.webp", caption: "OnBoard Connect final wireframes & key system definitions" },
      ],
    },
    {
id: "siemens-healthineers",
      category: "ux",
      categoryLabel: "UI / UX",
      title: "Siemens Healthineers CT",
      subtitle:
        "End-to-end CT exam preparation UI, Fast 3D camera interaction, and IEC/FDA usability engineering workflows.",
      role: "UX Designer · R&D & Human Factors",
      year: "2023 – 2024",
      impact: "10+ UX Upgrades · 30% Faster V&V Workflow",
      tags: ["MedTech", "CT Console UI", "myExam Compass", "Human Factors", "IEC 62366 V&V"],
      cover: "assets/siemens-cover.webp",
      accent: "#009999",
      overview:
        "Embedded within Siemens Healthineers R&D to bridge regulatory human-factors engineering with clinical CT workstation UI—optimizing the high-frequency Exam Preparation workflow and standardizing usability V&V across product lifecycle gates.",
      challenge:
        "CT technologists operate under high time pressure in dimly lit control rooms, balancing protocol selection, patient positioning, and radiation dose safety. Simultaneously, every UI iteration must satisfy strict IEC/FDA usability engineering milestones without bottlenecking R&D delivery.",
      approach: [
        "Mapped the end-to-end Usability Engineering (UE) task flow across 6 R&D lifecycle gates (Product Scope → Validation), aligning Use Specifications, Hazard Analysis, and Formative/Summative Evaluations with engineering milestones.",
        "Designed the dark-mode 'Prepare Exam' console UI to reduce cognitive load: pairing Protocol Selection with real-time Topogram dose telemetry (CTDIvol, DLP, SSDE) and 'myExam Compass' decision-support prompts.",
        "Explored progressive disclosure patterns for the Fast 3D Camera mode—iterating across left-icon, right-icon, and tab-based switching while compacting secondary controls (Table Movement, API) to prioritize direct scan-range manipulation.",
      ],
      outcome:
        "Shipped 10+ validated UX improvements across CT consoles and digital touchpoints, streamlined clinical usability testing workflows by 30%, and delivered audit-ready Usability Engineering Files.",
      gallery: [
        {
          src: "assets/Frame138.jpg",
          caption: "Lifecycle UE Roadmap — Embedding usability engineering & V&V deliverables across R1–R5 R&D stage gates",
        },
        {
          src: "assets/Frame37.jpg",
          caption: "Usability Engineering Task Matrix — Input/output structure spanning risk assessment, formative & summative evaluations",
        },
        {
          src: "assets/1.jpg",
          caption: "Standard Preparation (Left Camera Entry) — Protocol selection, patient orientation presets, live dose telemetry & myExam Compass",
        },
        {
          src: "assets/5.jpg",
          caption: "Fast 3D Active (Left Camera Toggle) — Direct scan-range manipulation with compacted Table Movement & API controls",
        },
        {
          src: "assets/6.jpg",
          caption: "Standard Preparation (Right Utility Cluster) — Grouping camera and parameter controls on the right header for cleaner visual hierarchy",
        },
        {
          src: "assets/2.jpg",
          caption: "Fast 3D Active (Right Utility Cluster) — Dedicated 'Fast 3D' header state maximizing viewport space during positioning",
        },
        {
          src: "assets/4.jpg",
          caption: "Fast 3D Exploration (Tab Switching Pattern) — Explicit 'Preparation | Fast 3D' tab navigation tested to improve mode discoverability",
        },
      ],
    },
    {
      id: "ux-case-study-1",
      category: "ux",
      categoryLabel: "UI / UX",
      title: "Digital Product UX · Case Study I",
      subtitle: "End-to-end mobile & web interface architecture from user discovery to high-fidelity system.",
      role: "UX / UI Designer",
      year: "2022",
      impact: "Mobile + Web System",
      tags: ["Interface Design", "Interaction Flow", "Design System"],
      cover: "assets/ux-case1-cover.webp",
      accent: "#E5A952",
      overview:
        "Full-cycle UX research and responsive interface design unifying mobile convenience with structured desktop workflows.",
      challenge:
        "Users struggled with fragmented touchpoints and steep onboarding friction across multi-device tasks.",
      approach: [
        "Synthesized user interviews into structured information architecture and low-to-high fidelity interactive flows.",
        "Built modular dark-mode UI components prioritizing visual hierarchy and rapid task completion.",
      ],
      outcome:
        "Delivered a cohesive multi-platform interface specification validated through iterative usability reviews.",
      gallery: [
        { src: "assets/ux-case1-1.webp", caption: "Board 01 — Problem framing & visual overview" },
        { src: "assets/ux-case1-2.webp", caption: "Board 02 — User research & architecture" },
        { src: "assets/ux-case1-3.webp", caption: "Board 03 — Key interaction flows" },
        { src: "assets/ux-case1-4.webp", caption: "Board 04 — High-fidelity interface showcase" },
      ],
    },
    {
      id: "ux-case-study-2",
      category: "ux",
      categoryLabel: "UI / UX",
      title: "Community & Service UX · Case Study II",
      subtitle: "Human-centered service design connecting offline outdoor scenarios with mobile digital touchpoints.",
      role: "UX Researcher & Designer",
      year: "2021 – 2022",
      impact: "End-to-End Service Flow",
      tags: ["Service Design", "Mobile App", "Field Research"],
      cover: "assets/ux-case2-cover.webp",
      accent: "#5DA9E9",
      overview:
        "Designed an accessible mobile service experience grounded in field observation, user journeys, and iterative wireframing.",
      challenge:
        "Bridging real-world physical context with lightweight mobile interactions without overwhelming users on the move.",
      approach: [
        "Conducted on-site observation, stakeholder mapping, and scenario walkthroughs.",
        "Refined core mobile flows through multi-round prototype testing and visual hierarchy optimization.",
      ],
      outcome:
        "Created an intuitive mobile experience covering discovery, real-time coordination, and community engagement.",
      gallery: [
        { src: "assets/ux-case2-1.webp", caption: "Board 01 — Context & field research" },
        { src: "assets/ux-case2-2.webp", caption: "Board 02 — Insights & user journey" },
        { src: "assets/ux-case2-3.webp", caption: "Board 03 — Wireframes & core screens" },
        { src: "assets/ux-case2-4.webp", caption: "Board 04 — Visual system & final UI" },
      ],
    },

    // ======================== PRODUCT DESIGN ========================
    {
      id: "public-share-bench",
      category: "product",
      categoryLabel: "Product Design",
      title: "The Public Share Bench",
      subtitle: "Modular urban park seating balancing social conversation with personal privacy.",
      role: "Industrial Designer",
      year: "2020",
      impact: "5.8m Modular Urban System",
      tags: ["Industrial Design", "Urban Furniture", "Ergonomics", "Material Research"],
      cover: "assets/bench-cover.webp",
      accent: "#8FB996",
      overview:
        "Reimagined public park seating for high-density Chinese urban districts where residents lacked comfortable, semi-private spaces to rest and converse.",
      challenge:
        "Field surveys in Shanghai's Jing'an district showed seniors bringing their own chairs due to poor bench durability, vandalism, and lack of face-to-face privacy.",
      approach: [
        "Evaluated weather resistance, impact durability, and tactile comfort across wood, PU, metal, concrete, and stone.",
        "Designed a dual-zone curved enclosure separating private conversation pods from open resting edges.",
      ],
      outcome:
        "Delivered a 5.8m × 0.7m modular park bench concept combining structural durability with psychological comfort and personal boundaries.",
      gallery: [
        { src: "assets/bench-1.webp", caption: "Field research, seating distribution & user interviews" },
        { src: "assets/bench-2.webp", caption: "User journey & material durability comparison" },
        { src: "assets/bench-3.webp", caption: "Ideation sketches & structural geometry" },
        { src: "assets/bench-4.webp", caption: "Final modular urban bench 3D rendering" },
      ],
    },
    {
      id: "layered-bottle",
      category: "product",
      categoryLabel: "Product Design",
      title: "The Layered Bottle",
      subtitle: "Medical-grade hydration bottle helping gastric & renal patients control daily water intake.",
      role: "Industrial Designer",
      year: "2020",
      impact: "3-Tier 500ml Precision System",
      tags: ["Healthcare Product", "Industrial Design", "Exploded CAD", "Human Factors"],
      cover: "assets/bottle-cover.webp",
      accent: "#60A5FA",
      overview:
        "A smart modular water bottle engineered for patients with gastric ulcers or kidney conditions who must strictly track intake volume and medication timing.",
      challenge:
        "Patients relied on clumsy measuring glasses and frequently forgot water limits or missed medication schedules.",
      approach: [
        "Interviewed patients across age groups to map hydration deficits and medication routines throughout the day.",
        "Applied a bionic three-layer 500ml titanium hierarchy with a 4-hour mechanical countdown cap and bottom pill compartment.",
      ],
      outcome:
        "Produced complete exploded engineering views and functional prototypes uniting precise volume control, reminders, and medicine storage.",
      gallery: [
        { src: "assets/bottle-1.webp", caption: "Medical hydration research & target crowd analysis" },
        { src: "assets/bottle-2.webp", caption: "Patient interviews, persona & daily water-loss curve" },
        { src: "assets/bottle-3.webp", caption: "Three-layer structure, timer cap & exploded assembly" },
      ],
    },
    {
      id: "earthquake-rescue",
      category: "product",
      categoryLabel: "Product Design",
      title: "Earthquake Rescue Equipment",
      subtitle: "Compact household emergency protection and survival kit inspired by the 'Triangle of Life'.",
      role: "Industrial Designer",
      year: "2019",
      impact: "Integrated Survival System",
      tags: ["Emergency Design", "Structural Safety", "Industrial Design"],
      cover: "assets/rescue-cover.webp",
      accent: "#F87171",
      overview:
        "An integrated home disaster-response device combining rapid physical protection with essential survival supplies during post-quake entrapment.",
      challenge:
        "Standard emergency kits are scattered, hard to locate during sudden tremors, and offer no structural shelter.",
      approach: [
"Surveyed household disaster preparedness gaps and analyzed golden-hour survival priorities (air, water, shelter, signaling).",
        "Engineered a high-strength triangular protective frame with modular compartments for water, rations, and rescue alerts.",
      ],
      outcome:
        "Delivered full industrial design specifications, ergonomic scenarios, and rapid-deployment interaction flows.",
      gallery: [
        { src: "assets/rescue-1.webp", caption: "Disaster research, user interviews & survival priorities" },
        { src: "assets/rescue-2.webp", caption: "Structural sketches ('Triangle of Life' protection) & final concept" },
      ],
    },

    // ======================== CONCEPT DESIGN ========================
    {
      id: "jdl-logistics-robots",
      category: "concept",
      categoryLabel: "Concept Design",
      title: "JDL Winter Olympics Logistics Robots",
      subtitle: "Modular low-carbon autonomous robot system for precise delivery in dense Olympic venues.",
      role: "Product Designer · JD Logistics",
      year: "2020 – 2021",
      impact: "10+ 3D Models · 5+ Modular Features",
      tags: ["Robotics", "Modular Hardware", "Rhino & KeyShot", "Low-Carbon Logistics"],
      cover: "assets/jdl-cover.webp",
      accent: "#E11D48",
      overview:
        "Revamped the last-mile logistics system for the 2022 Beijing Winter Olympics using modular, collaborative autonomous delivery units.",
      challenge:
        "Dense, snow-covered venue environments demanded nimble autonomous transport capable of switching seamlessly between cargo crates and personnel assistance.",
      approach: [
        "Benchmarked 20+ global logistics robotics competitors to define a commercially viable, low-carbon modular architecture.",
        "Built 10+ high-precision Rhino & KeyShot 3D models and co-authored engineering manufacturing feasibility manuals.",
      ],
      outcome:
        "Delivered 5+ system-integrated modular accessories enabling precise multi-scenario transport across Olympic venues.",
      gallery: [
        { src: "assets/jdl-1.webp", caption: "2022 Beijing Winter Olympics outdoor autonomous fleet scenario" },
        { src: "assets/jdl-2.webp", caption: "Modular swappable attachments & human-scale ergonomics" },
        { src: "assets/jdl-3.webp", caption: "Chassis mechanics, wheel system & technical detail views" },
      ],
    },
    {
      id: "intelligent-wheelchair",
      category: "concept",
      categoryLabel: "Concept Design",
      title: "Intelligent Modular Wheelchair",
      subtitle: "Human-centered mobility system with automated indoor/outdoor chassis swap and companion App.",
      role: "Concept & HCI Designer",
      year: "2020",
      impact: "Dual-Chassis Automated Swap",
      tags: ["Assistive Tech", "Smart Hardware", "Companion App", "HCI"],
      cover: "assets/wheelchair-cover.webp",
      accent: "#94A3B8",
      overview:
        "Designed for individuals with lower-limb disabilities below the fourth thoracic vertebra, elevating comfort, dignity, and seamless indoor-to-outdoor transitions.",
      challenge:
        "Conventional wheelchairs force users to transfer manually between compact indoor seats and rugged outdoor frames, creating safety risks and daily fatigue.",
      approach: [
        "Engineered an electric push-rod lift paired with an automated docking mechanism that swaps indoor and outdoor wheelbases without leaving the seat.",
        "Designed a companion mobile App controlling seat elevation, mode switching, smart charging, and one-tap SOS emergency contact.",
      ],
      outcome:
        "Validated mechanical geometry via physical scale prototypes, 3D renderings, and tactile armrest control modules.",
      gallery: [
        { src: "assets/wheelchair-1.webp", caption: "Automated chassis replacement mechanism & indoor living scenario" },
        { src: "assets/wheelchair-2.webp", caption: "Design sketches, scale prototype & armrest control interface" },
      ],
    },
    {
      id: "future-of-farming",
      category: "concept",
      categoryLabel: "Concept Design",
      title: "The Future of Farming",
      subtitle: "Closed-loop home appliance converting daily kitchen waste into smart indoor hydroponic growth.",
      role: "Industrial & System Designer",
      year: "2020",
      impact: "Closed-Loop Eco Appliance",
      tags: ["Sustainability", "Smart Home", "IoT System", "Industrial Design"],
      cover: "assets/farming-cover.webp",
      accent: "#34D399",
      overview:
        "Addresses the 6M+ tons of annual urban Chinese kitchen waste by turning household organic scraps into nutrient-rich compost and purified water for home vegetable cultivation.",
      challenge:
        "Kitchen waste has 70%–90% water content, rots rapidly, clogs drains, and traditionally takes 3–6 months to compost—discouraging urban families from recycling.",
      approach: [
        "Mapped household disposal habits and designed a 3-layer vertical unit: automatic light-sensing planting zone, rapid crushing/fermentation chamber, and greywater purification base.",
        "Balanced automated sensor control with simple manual modes for daily family usability.",
      ],
      outcome:
        "Prototyped and tested the closed-loop composting and indoor cultivation workflow into a clean kitchen-ready appliance concept.",
      gallery: [
        { src: "assets/farming-1.webp", caption: "Urban kitchen waste research, user interviews & pain points" },
        { src: "assets/farming-2.webp", caption: "Closed-loop system flow, persona & sensor architecture" },
        { src: "assets/farming-3.webp", caption: "3-layer appliance breakdown & prototype testing" },
      ],
    },
  ],

  experience: [
    {
      company: "China Construction Bank",
      role: "Product Manager",
      period: "2024.05 – 2025.09",
      location: "Shanghai",
      logo: "assets/logo-ccb.webp",
      initials: "CCB",
      highlights: [
        "Redesigned the inclusive-finance full-loan journey in Figma, lifting online business conversion from <strong>35% to 65%</strong> and cutting document prep time from <strong>72h to 48h</strong>.",
        "Built a 6-metric Python risk-warning dashboard cross-checking multi-source data, proactively flagging <strong>3 high-risk clients</strong>.",
        "Scaled SME acquisition via big-data APIs & WeCom automation, serving <strong>300+ yearly clients</strong> (40% new users) while boosting online applications by <strong>50%</strong> and screening efficiency by <strong>70%</strong>.",
      ],
    },
    {
      company: "Siemens Healthineers",
      role: "UX Designer",
      period: "2023.05 – 2024.05",
      location: "United States",
      logo: "assets/logo-siemens.webp",
      initials: "SH",
      highlights: [
        "Partnered with R&D on CT-software UI iteration and human-factors research to minimize clinical operation errors.",
        "Executed usability tests, authored English reports, and shipped <strong>10+ UX improvements</strong> across the full product lifecycle.",
        "Managed medical-device compliance & V&V documentation, optimizing usability testing workflows for a <strong>30% efficiency gain</strong>.",
      ],
    },
    {
      company: "OnBoard Software",
      role: "UX Designer",
      period: "2022.05 – 2023.05",
      location: "United States",
      logo: "assets/logo-onboard.webp",
      initials: "OB",
      highlights: [
        "Delivered PRDs and high-fidelity prototypes for a B2B candidate community, launching <strong>2 core differentiated features</strong>.",
        "Led user interviews, affinity diagramming, and SWOT competitive analysis to validate the product roadmap.",
        "Conducted heuristic evaluations and usability tests with board administrators, lifting recruitment-flow conversion.",
      ],
    },
    {
      company: "JD Logistics",
      role: "Product Designer",
      period: "2020.06 – 2021.06",
      location: "China",
      logo: "assets/logo-jdl.webp",
      initials: "JDL",
      highlights: [
        "Designed <strong>5+ modular, low-carbon features</strong> for the 2022 Beijing Winter Olympic Logistics Robot System for precise dense-space transport.",
        "Conducted <strong>20+ competitive analyses</strong>, built <strong>10+ Rhino/KeyShot 3D models</strong>, and co-authored engineering feasibility & manufacturing manuals.",
      ],
    },
  ],

  education: [
    {
      school: "Purdue University",
      degree: "M.S. in Computer Graphics Technology (HCI)",
      period: "2021 – 2023",
      location: "United States",
    },
    {
      school: "Inner Mongolia University of Technology",
      degree: "B.S. in Industrial Design",
      period: "2016 – 2020",
      location: "China",
    },
  ],
};
