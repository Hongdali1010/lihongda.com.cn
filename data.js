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
      title: "Siemens Healthineers",
      subtitle: "CT & medical imaging workstation UI, human-factors engineering, and VR/HoloLens usability validation.",
      role: "UX Designer · R&D & Human Factors",
      year: "2023 – 2024",
      impact: "30% Faster Test Workflow",
      tags: ["MedTech", "Human Factors", "Regulatory Compliance", "VR / AR Simulation"],
      cover: "assets/siemens-cover.webp",
      accent: "#009999",
      overview:
        "Partnered with R&D teams across CT imaging systems (ARTIS icono), clinical software interfaces, and patient-facing apps to reduce clinical operation errors.",
      challenge:
        "High-stakes diagnostic hardware and software demand strict regulatory compliance (IEC/FDA usability engineering) while keeping complex clinical workflows intuitive under pressure.",
      approach: [
        "Led hardware-software human-factors optimization and clinical UI iterations for CT consoles and companion mobile apps.",
        "Executed hands-on and VR/HoloLens simulated usability tests, authoring full English-language analytical reports.",
        "Streamlined verification, validation (V&V), and medical-device compliance documentation workflows.",
      ],
      outcome:
        "Delivered 10+ validated UX improvements across imaging consoles and digital touchpoints while cutting usability test workflow overhead by 30%.",
      gallery: [
        { src: "assets/siemens-1.webp", caption: "ARTIS icono hardware-software ecosystem & CT console UI" },
        { src: "assets/siemens-2.webp", caption: "Clinical scheduling dashboards & companion patient mobile interface" },
        { src: "assets/siemens-3.webp", caption: "Human-factors testing, VR workflow simulation & HoloLens rendering study" },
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
        "Surveyed household disaster preparedness
