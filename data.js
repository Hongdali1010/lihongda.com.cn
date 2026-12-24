// =====================================================================
// Henry Lee (Hongda Li) Portfolio — Bespoke Case Study Data
// 每个项目拥有独立的 layout（排版模板）与 theme（专属配色），彻底告别模板化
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
    // ======================== 1. SIEMENS HEALTHINEERS (MEDTECH LAYOUT) ========================
    {
      id: "siemens-healthineers",
      layout: "medtech",
      category: "ux",
      categoryLabel: "MedTech · CT Systems",
      title: "Siemens Healthineers CT",
      subtitle:
        "Hardware-software human factors, myExam Companion workflow optimization, and FDA/IEC regulatory V&V for next-gen CT systems.",
      role: "UX Designer · R&D & Human Factors (US)",
      year: "2023.05 – 2024.05",
      impact: "10+ UX Upgrades · +30% Test Efficiency",
      tags: ["Computed Tomography", "Human Factors", "myExam Companion", "Regulatory V&V", "VR Simulation"],
      cover: "assets/siemens-cover.webp",
      accent: "#009999",
      accentSecondary: "#EC6602",
      // 专属遥测参数条（MedTech 模板独有）
      kpis: [
        { label