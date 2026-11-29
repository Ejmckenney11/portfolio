// The Resume tab. Mirrors Elijah_McKenney_Resume_2026.
// caseStudy links a role to its case study page(s) in projects.ts.
// Phone number is left off on purpose: this page is public.

export const resume = {
  pdf: "", // optional: put resume.pdf in /public and set this to "/resume.pdf"
  profile:
    "Data Analyst with 4+ years making financial data and AI systems trustworthy across legacy and cloud environments, from anomaly detection and root cause analysis to model validation and KPI reporting. Fluent in SQL, Python, Snowflake, dbt, and Power BI, and in translating technical findings for engineering, risk, and business leaders.",
  experience: [
    {
      role: "AI & Data Governance Analyst",
      org: "Fifth Third Bank",
      place: "Cincinnati, OH",
      period: "June 2024 – Present",
      caseStudies: ["data-quality-framework", "merger-data-scoring"],
      bullets: [
        "Developed a tiered data quality framework layering pipeline health checks (completeness, validity, timeliness), automated anomaly detection (volume swings, distribution shifts, schema drift), and business-rule validation catching data that passed basic checks but would still distort reporting, helping cut average controls validation time by 75% and freeing stakeholders to focus on business output.",
        "Designed the scoring model that ranked the bank's data assets during the Fifth Third-Comerica merger and flagged the top 25% as critical, then authored a proposed Analytic Hierarchy Process (AHP) replacement, stress-tested through sensitivity analysis to make those classifications defensible to Risk, Audit, and regulators.",
        "Diagnosed which source fields could materially change the results of regulatory reports and risk models by tracing each output back through its transformations, expanding monitored critical data fields from 500 to 1,000+ while raising the share meeting all quality requirements from 66% to 95%, closing visibility gaps on what had been over a third of the bank's critical data.",
        "Co-built the bank's AI oversight inventory, tracking agentic workflow deployments, AI usage, third-party AI vendors, and internal AI-driven systems and documented model lineage and deployment pipelines with named owners, providing evidence relied on in regulatory exams.",
        "Evolved the dashboards and metrics leadership used to monitor the bank's top enterprise risks and governance health monthly, quarterly, and annually, presenting findings that accelerated the remediation time of governance control gaps and led to 20+ new Key Risk Indicators.",
      ],
    },
    {
      role: "Project Lead",
      org: "Neo Cincy Data Consulting, University of Cincinnati",
      place: "Cincinnati, OH",
      period: "Aug 2022 – Aug 2023",
      caseStudies: ["geospatial-market-analysis"],
      bullets: [
        "Directed a geospatial analysis of a market research client's customer demographics, building an interactive zip-code map and self-service dashboards that identified high-opportunity markets, enabling the client to reallocate 25% of its marketing budget to targeted areas and grow new customer onboarding 12% quarter over quarter.",
      ],
    },
    {
      role: "Data Analyst",
      org: "Neo Cincy Data Consulting, University of Cincinnati",
      place: "Cincinnati, OH",
      period: "Jan 2022 – Aug 2022",
      caseStudies: [],
      bullets: [
        "Analyzed web and social engagement data across traffic, conversion, and demographics, building Google Analytics dashboards whose findings drove the client's campaign overhaul and contributed to an 80% increase in web traffic.",
        "Audited a client's Salesforce data for duplicate and inaccurate records, presenting findings to their IT team that led to a 38% reduction in wasted marketing spend.",
      ],
    },
    {
      role: "Co-Founder",
      org: "DMI-365",
      place: "Fort Mitchell, KY",
      period: "Oct 2019 – May 2022",
      caseStudies: ["off-market-lead-pipeline"],
      bullets: [
        "Built the company's core data advantage by establishing relationships with county clerks to source property records directly, before they reached commercial data providers, creating an off-market lead database with information no competitor had.",
        "Led the technical build of the lead-generation platform, turning that database into a single automated pipeline that delivered off-market deals directly to investor clients.",
        "Led technical sales and a digital sales team, establishing relationships with clients that created $2.8M in real estate transaction value and generated the capital that funded the business.",
      ],
    },
  ],
  education: [
    {
      school: "University of Cincinnati",
      place: "Cincinnati, OH",
      period: "Jan 2020 – May 2023",
      detail: ["Coursework in Business Analytics", "Organizations: Neo Cincy Data Consulting, Bearcat Ventures"],
    },
  ],
  skills: [
    { group: "Analytics & Visualization", items: ["SQL", "Python", "Pandas", "Tableau", "Power BI", "Matplotlib"] },
    { group: "Data Infrastructure", items: ["Snowflake", "dbt", "Ataccama", "Alation Analytics", "ServiceNow"] },
    { group: "Stakeholder & Delivery", items: ["Stakeholder Management", "Cross-Functional Communication", "Problem-Solving", "Leadership", "Adaptability"] },
  ],
};
