// =====================================================================
// Henry Li (Li Hongda) Portfolio Configuration
// Edit copy, image/video paths, or projects here without touching index.html
// Place all media assets in ./assets/
// =====================================================================

window.PORTFOLIO_DATA = {
  profile: {
    brand: "Henry Li",
    fullName: "Henry Li (Li Hongda)",
    badge: "Shanghai · Regulated Systems Product & UX (FinTech · MedTech · B2B SaaS)",
    headline: "Turning Complex, Regulated Systems into Clear Products & Business Growth.",
    subheadline:
      "Purdue HCI M.S. & Industrial Design B.S. — Specializing in high-stakes FinTech, MedTech, and B2B SaaS workflows, from lifting bank online loan conversion (35% → 65%) to Siemens Healthineers CT human factors.",
    avatar: "assets/avatar.webp",
    introVideo: {
      src: "assets/intro.mp4",
      poster: "assets/avatar.webp",
      title: "60-Second Self-Introduction",
      subtitle: "Henry Li (Li Hongda) · Product & UX Specialist",
    },
    location: "Shanghai, China",
    email: "lihongda1010@qq.com",
    wechat: "130 0327 8627",
    phone: "+86 130 0327 8627",
    metrics: [
      { value: "35% → 65%", label: "FinTech Online Loan Conversion" },
      { value: "+30%", label: "MedTech Usability Workflow Efficiency" },
      { value: "300+ / 10+", label: "Yearly SME Clients & CT UX Upgrades" },
    ],
  },

  categories: [
    { id: "all", label: "All Works" },
    { id: "ux", label: "Product & UX" },
    { id: "product", label: "Product Design" },
    { id: "concept", label: "Concept Design" },
  ],

  projects: [
    // ======================== FEATURED · CORE CASE STUDIES ========================
    {
      id: "ccb-inclusive-finance",
      featured: true,
      nda: true,
      category: "ux",
      categoryLabel: "Featured · FinTech Product & UX",
      title: "China Construction Bank · Inclusive Finance",
      subtitle:
        "Redesigning the end-to-end SME digital loan journey, Python risk-warning analytics, and WeCom acquisition pipeline under strict banking compliance.",
      role: "Product Manager · Inclusive Finance Digital Transformation",
      year: "2024 – 2025",
      impact: "35% → 65% Online Conversion · 72h → 48h Doc Prep",
      tags: ["FinTech", "Loan Funnel UX", "Python Risk Dashboard", "Big-Data API & WeCom", "NDA-Sanitized"],
      cover: "assets/ccb-cover.webp",
      accent: "#2563EB",
      overview:
        "Small-business borrowers applying for inclusive-finance loans faced a fragmented, paper-heavy process requiring 72 hours of document preparation and repeated branch visits. On the bank side, relationship managers relied on manual lead screening and disconnected spreadsheets to monitor post-loan risk—limiting both growth velocity and early risk detection.",
      challenge:
        "In regulated commercial banking, simplifying the user journey cannot weaken credit verification, audit trails, or risk governance. The core challenge was uniting three typically siloed tracks—borrower-facing UX, automated lead acquisition, and post-loan risk intelligence—into one compliant digital operating loop. (Production UI and proprietary credit policies are omitted under NDA; visual boards below reconstruct the verified architecture.)",
      approach: [
        "Redesigned the full inclusive-finance loan journey in Figma: audited drop-off points from pre-qualification to approval, replaced ambiguous paper requirements with a guided dynamic document checklist, and removed redundant offline handoffs—cutting document prep time from 72h to 48h and lifting online conversion from 35% to 65%.",
        "Built a 6-metric Python risk-warning dashboard that automatically cross-checked internal loan records against multi-source external signals (cashflow variance, leverage exposure, legal alerts, invoice continuity, entity changes, and liquidity buffer), proactively flagging 3 high-risk accounts before default.",
        "Scaled SME acquisition by integrating enterprise big-data APIs with automated WeCom (Enterprise WeChat) outreach and pre-screening rules—serving 300+ SME clients annually (40% net-new), lifting online applications by 50%, and boosting lead screening efficiency by 70%.",
      ],
      outcome:
        "Delivered measurable commercial and operational impact across the full SME lending lifecycle: online conversion rose from 35% to 65%, document turnaround dropped from 72h to 48h, online applications grew 50%, screening efficiency improved 70% across 300+ annual SME clients, and 3 high-risk clients were intercepted early.",
      gallery: [
        {
          src: "assets/ccb-1.webp",
          caption: "01 · Loan Journey Blueprint (NDA-Sanitized) — Reconstructed before/after flow showing how API pre-checks and guided document checklists cut prep time from 72h to 48h and lifted conversion from 35% to 65%",
        },
        {
          src: "assets/ccb-2.webp",
          caption: "02 · 6-Metric Python Risk-Warning Dashboard (Conceptual Wireframe) — Automated multi-source cross-checking architecture that replaced manual spreadsheet audits and proactively flagged 3 high-risk accounts",
        },
        {
          src: "assets/ccb-3.webp",
          caption: "03 · Big-Data API & WeCom SME Growth Loop (NDA-Sanitized) — Automated lead pre-screening and WeCom touchpoint cadence scaling annual coverage to 300+ SMEs (+50% online apps, +70% screening efficiency)",
        },
      ],
    },
    {
      id: "siemens-healthineers",
      featured: true,
      category: "ux",
      categoryLabel: "Featured · MedTech UX",
      title: "Siemens Healthineers CT",
      subtitle:
        "Redesigning high-pressure CT exam preparation and Fast 3D camera controls while embedding IEC/FDA usability engineering into R&D stage gates.",
      role: "Human Factors & UX Designer · R&D",
      year: "2023 – 2024",
      impact: "10+ UX Upgrades · 30% Faster Usability Testing",
      tags: ["MedTech", "CT Console UI", "Fast 3D Interaction", "Human Factors", "IEC 62366 / V&V"],
      cover: "assets/siemens-cover.webp",
      accent: "#009999",
      overview:
        "In a CT control room, technologists juggle patient positioning, protocol selection, and dose checks in seconds—inside a dimly lit room where one wrong click can trigger rescans or unnecessary radiation. Working alongside R&D and Concept Engineers, I tackled this from two angles: reworking the clinical 'Prepare Exam' UI and restructuring how Usability Engineering (UE) fits into R&D delivery.",
      challenge:
        "Two tensions shaped every decision. Clinically, introducing a Fast 3D camera view risked crowding out critical scan settings and live dose telemetry on an already dense workstation. Organizationally, usability testing and compliance files were often treated as late-stage checklists rather than built into R&D milestones—creating avoidable rework before Verification & Validation (V&V).",
      approach: [
        "Structured the dark-mode 'Prepare Exam' console around clinical scan order: keeping Protocol Selection, visual Patient Orientation, and live Topogram dose readouts (Eff.mAs, CTDIvol, DLP, SSDE) persistently visible while using 'myExam Compass' (breath-hold, contrast, side preference) to turn complex clinical judgment into fast single-choice prompts.",
        "Iterated three navigation patterns for activating the Fast 3D camera—comparing a left header toggle, a right-aligned utility cluster, and explicit 'Preparation | Fast 3D' text tabs—while collapsing secondary parameters (Table Movement, API) into compact controls so the 3D scan box owns maximum viewport space.",
        "Visualized and rebuilt the end-to-end Usability Engineering task flow across 6 R&D lifecycle phases (Product Scope through Validation, R1–R5 gates), tying Use Specifications, Hazard Analysis, Formative/Summative Evaluations, and Usability Engineering Files directly to engineering handoffs.",
      ],
      outcome:
        "Shipped 10+ validated UX improvements across CT consoles and digital touchpoints, reduced usability testing workflow overhead by 30%, and delivered English usability evaluation reports and audit-ready V&V documentation.",
      gallery: [
        {
          src: "assets/Frame138.svg",
          caption: "01 · Lifecycle UE Roadmap — Embedding usability deliverables into R1–R5 R&D stage gates so human-factors risks are caught in Concept, not Validation",
        },
        {
          src: "assets/Frame37.svg",
          caption: "02 · UE Input/Output Matrix — Defining exact handoffs across R&D, Defect Management, and Usability Engineering from Risk Assessment to Proof of Conformity",
        },
        {
          src: "assets/1.svg",
          caption: "03 · Standard Exam Prep (Baseline) — Dark-mode hierarchy separating Protocol Selection, visual Patient Orientation, live dose telemetry (CTDIvol/DLP/SSDE), and myExam Compass",
        },
        {
          src: "assets/5.svg",
          caption: "04 · Fast 3D Active (Option A: Left Toggle) — Direct 243mm scan-range dragging paired with compacted Table Movement arrows and API toggle switch",
        },
        {
          src: "assets/6.svg",
          caption: "05 · Standard Prep (Option B: Right Utility Cluster) — Grouping camera and parameter icons on the top-right to keep the left scan title clean and scannable",
        },
        {
          src: "assets/2.svg",
          caption: "06 · Fast 3D Active (Option B) — Switching the panel header directly to 'Fast 3D' to reinforce mode clarity and maximize viewport focus during positioning",
        },
        {
          src: "assets/4.svg",
          caption: "07 · Fast 3D Exploration (Option C: Explicit Tabs) — Testing 'Preparation | Fast 3D' text tabs against icon toggles to balance mode discoverability with header compactness",
        },
      ],
    },
    {
      id: "onboard-connect",
      featured: true,
      category: "ux",
      categoryLabel: "Featured · B2B SaaS UX",
      title: "OnBoard Connect",
      subtitle:
        "Breaking the 'Friends of the CEO' bottleneck with a structured B2B candidate community for board recruiting.",
      role: "UX Designer · Purdue Capstone & Industry Sponsor",
      year: "2022 – 2023",
      impact: "10+ Hi-Fi Prototypes · 2 Core Features Advanced",
      tags: ["B2B SaaS", "0→1 Product Concept", "User Research", "Heuristic & SUS Testing"],
      cover: "assets/onboard-cover.webp",
      accent: "#6C63FF",
      overview:
        "Nonprofit and corporate boards routinely aim for broader skills and stronger diversity, yet most seats are still filled through personal referrals—what stakeholders bluntly called the 'Friends of the CEO' loop. Sponsored by OnBoard Software, I led research and UX design for OnBoard Connect, a candidate community built to make external board recruiting structured, verifiable, and repeatable.",
      challenge:
        "Board administrators weren't short on intent—they lacked proof and process. Without a shared framework to map skill gaps, vet external candidates, or compare profiles side by side, recruiting defaulted back to executive networks. Any new tool also had to fit busy board admins without turning into a bloated HR system.",
      approach: [
        "Built the research foundation from scratch: authored the interview protocol, synthesized stakeholder sessions via affinity diagrams, and ran a SWOT benchmark across 10+ competing platforms to expose where existing governance tools stopped short of sourcing.",
        "Mapped a 5-stage recruitment lifecycle (Assessing Board Health → Determining Needs → Sourcing → Recruiting → Evaluating) and distilled it into two core product bets: targeted Recruiting Projects (skill & demographic screening) and optional Public Job Postings.",
        "Delivered 10+ high-fidelity interactive prototypes and ran heuristic evaluations, scenario testing, and SUS usability sessions with 10 experienced board administrators—iterating on navigation, filtering criteria, and candidate evaluation clarity.",
      ],
      outcome:
        "Validated a streamlined end-to-end sourcing experience that lifted recruitment-flow conversion in usability testing; the two core feature concepts and high-fidelity designs advanced directly into OnBoard's next stage of detailed design.",
      gallery: [
        {
          src: "assets/onboard-1.webp",
          caption: "01 · Discovery & Competitive Gaps — Affinity synthesis from stakeholder interviews, SWOT findings across 10+ competitors, and the 3-milestone roadmap",
        },
        {
          src: "assets/onboard-2.webp",
          caption: "02 · 5-Stage Recruiting Journey — Turning ad-hoc referrals into a structured flow from Board Health assessment to candidate evaluation, tested via scenarios",
        },
        {
          src: "assets/onboard-3.webp",
          caption: "03 · OnBoard Connect Hi-Fi System — Final wireframes for targeted Recruiting Projects and optional Public Job Postings, refined with 10 experienced board admins",
        },
      ],
    },

    // ======================== ARCHIVE · PRODUCT DESIGN ========================
    {
      id: "public-share-bench",
      featured: false,
      category: "product",
      categoryLabel: "Archive · Product Design",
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
      featured: false,
      category: "product",
      categoryLabel: "Archive · Product Design",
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
      featured: false,
      category: "product",
      categoryLabel: "Archive · Product Design",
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

    // ======================== ARCHIVE · CONCEPT DESIGN ========================
    {
      id: "jdl-logistics-robots",
      featured: false,
      category: "concept",
      categoryLabel: "Archive · Concept Design",
      title: "JDL Winter Olympics Logistics Robots",
      subtitle: "Modular low-carbon autonomous robot system for precise delivery in dense Olympic venues.",
      role: "Product Designer · JD Logistics",
      year: "2020",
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
      featured: false,
      category: "concept",
      categoryLabel: "Archive · Concept Design",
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
      featured: false,
      category: "concept",
      categoryLabel: "Archive · Concept Design",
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
      tier: "core",
      stageTag: "Commercial Impact · Shanghai",
      company: "China Construction Bank",
      role: "Product Manager · Inclusive Finance",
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
      tier: "core",
      stageTag: "Post-Master's R&D · United States",
      company: "Siemens Healthineers",
      role: "UX Designer · Human Factors & R&D",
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
      tier: "core",
      stageTag: "Graduate Industry Project · Purdue HCI",
      company: "OnBoard Software",
      role: "UX Designer · B2B SaaS Governance",
      period: "2022.05 – 2023.05",
      location: "United States",
      logo: "assets/logo-onboard.webp",
      initials: "OB",
      highlights: [
        "Delivered PRDs and 10+ high-fidelity prototypes for a B2B candidate community, advancing <strong>2 core differentiated features</strong>.",
        "Led user interviews, affinity diagramming, and SWOT competitive analysis across <strong>10+ platforms</strong> to validate the product roadmap.",
        "Conducted heuristic evaluations and SUS usability tests with 10 board administrators, lifting recruitment-flow conversion.",
      ],
    },
    {
      tier: "foundation",
      stageTag: "Pre-Master's Full-Time",
      company: "Shiyu (视域)",
      role: "Product Designer",
      period: "2020.08 – 2021.08",
      location: "Beijing",
      logo: "assets/logo-shiyu.webp",
      initials: "SY",
      highlights: [
        "Delivered wayfinding signage, CMF specs, and CAD blueprints for the <strong>2023 Asian Cup Stadium (Xi'an)</strong> lounge areas; partnered with <strong>Zaha Hadid Architects</strong> and CMF engineers to align architectural form and manufacturability.",
      ],
    },
    {
      tier: "foundation",
      stageTag: "Undergraduate Intern",
      company: "JD Logistics",
      role: "Product Designer (Intern)",
      period: "2020.01 – 2020.06",
      location: "Beijing",
      logo: "assets/logo-jdl.webp",
      initials: "JDL",
      highlights: [
        "Designed <strong>5+ modular low-carbon features</strong> and <strong>10+ Rhino/KeyShot 3D models</strong> for the 2022 Beijing Winter Olympics logistics robot system based on 20+ competitive analyses and engineering feasibility manuals.",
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
