// Hand-written case studies. Each one becomes a page at /work/<slug>/.
//   type "personal"     → listed under Projects on the home page
//   type "professional" → linked from the matching role on the Resume page
// Figures come from the resume and the project READMEs; edit freely.

export interface Project {
  slug: string;
  type: "personal" | "professional";
  title: string;
  org: string;
  period: string;
  role: string;
  summary: string; // one line, shown in lists
  figure?: { value: string; label: string }; // the one result to lead with
  problem: string;
  approach: string[];
  outcome: string[];
  caveats?: string[]; // honest limits of the analysis
  stack: string[];
  links?: { label: string; url: string }[];
  repo?: string; // GitHub URL, so the repo isn't listed twice
  dashboard?: { title: string; url: string; embed: string }; // a live Tableau (or similar) dashboard
  draft?: boolean;
}

export const projects: Project[] = [
  {
    slug: "nyc-sba-lending",
    type: "personal",
    title: "Where NYC small business lending falls short",
    org: "Independent project",
    period: "2026",
    role: "Sole analyst",
    summary:
      "Sixteen years of SBA 504 loans joined to Census population by zip code, to show where a fintech lender should expand in New York City.",
    figure: { value: "0.67 vs 1.52", label: "SBA 504 loans per 10,000 residents, Bronx vs Manhattan" },
    problem:
      "Where should a fintech expand its small business lending product in New York City, and where do traditional lenders leave the most room? The goal was a recommendation a product or strategy team could act on.",
    approach: [
      "Loaded about 3,800 NYC SBA 504 loans from 2009 to 2025 (SBA FOIA data) and Census ACS 5-year population estimates for 2014, 2019 and 2023 at zip-code level into PostgreSQL.",
      "Built a borough lookup and ran five analysis queries, in order, covering penetration, charge-offs, trends over time, market concentration and zip-code targeting.",
      "Ranked Bronx and Staten Island zip codes with a blended target score (weights 35/35/20/10), excluding low-population zips and job-impact outliers.",
      "Published an interactive Tableau Public dashboard, and documented the repo so a reviewer can reproduce it in under 30 minutes.",
    ],
    outcome: [
      "The Bronx and Staten Island are the most underserved boroughs per person. The Bronx gets 0.67 loans per 10,000 residents, less than half of Manhattan's 1.52, yet each Bronx loan supports more jobs (13.3 vs 10.2).",
      "Lending tracked interest rates more than COVID: it rose 55% in the 2021 low-rate boom, then fell 36% by 2023.",
      "One Certified Development Company administers 83.3% of NYC 504 loans, while the bank side is fragmented (the top bank holds 11.6%). The opening for a new entrant is the intermediary layer, not the capital layer.",
      "Recommendation: enter through the Bronx and Staten Island, which are the most underserved, have the highest impact per loan and face the least competition. The zip-code ranking gives a starting list.",
    ],
    caveats: [
      "Penetration uses population, not business counts. Loans per business would be the better measure.",
      "Charge-off results rest on 51 charge-offs, so they are directional rather than statistically significant.",
      "The interest-rate explanation is an inference; the dataset has no rate data.",
      "The top-ranked zip codes rest on two or three loans each.",
    ],
    stack: ["PostgreSQL", "SQL", "DBeaver", "Tableau", "Census ACS"],
    links: [
      { label: "Code on GitHub", url: "https://github.com/Ejmckenney11/nyc-sba-lending-analysis" },
      { label: "Tableau dashboard", url: "https://public.tableau.com/views/ProjectManhattan/PJM1Dashboard" },
    ],
    repo: "https://github.com/Ejmckenney11/nyc-sba-lending-analysis",
    dashboard: {
      title: "ProjectManhattan dashboard",
      url: "https://public.tableau.com/views/ProjectManhattan/PJM1Dashboard",
      embed: "https://public.tableau.com/views/ProjectManhattan/PJM1Dashboard?:showVizHome=no&:embed=true&:toolbar=bottom",
    },
  },
  {
    slug: "this-site",
    type: "personal",
    title: "This site: a small data pipeline",
    org: "Independent project",
    period: "2026",
    role: "Builder",
    summary: "Pulls in my Substack posts and GitHub repos every six hours, with a health check on every source.",
    problem:
      "A portfolio that needs manual updates goes stale. I wanted one that updates itself, and that reports on the quality of its own data.",
    approach: [
      "One config file lists every source.",
      "A scheduled GitHub Action fetches each source, normalizes it into one schema and rebuilds the site.",
      "Each source fails on its own. A failed source keeps its last good data and is flagged in the feed health table.",
      "Each run's data is committed to the repo, so the feed has a full history.",
    ],
    outcome: ["New Substack posts and GitHub repos appear within a few hours, without any manual step."],
    stack: ["Astro", "Node.js", "GitHub Actions", "RSS"],
    links: [{ label: "Source on GitHub", url: "https://github.com/Ejmckenney11/portfolio" }],
    repo: "https://github.com/Ejmckenney11/portfolio",
  },
  {
    slug: "data-quality-framework",
    type: "professional",
    title: "A tiered data quality framework",
    org: "Fifth Third Bank",
    period: "2024 – present",
    role: "AI & Data Governance Analyst",
    summary: "Layered pipeline checks, anomaly detection and business rules so bad data gets caught before it reaches a report.",
    figure: { value: "75%", label: "less time to validate controls" },
    problem:
      "Data could pass basic checks and still distort regulatory reporting. Validating controls by hand was slow, and stakeholders spent their time checking data instead of using it.",
    approach: [
      "Pipeline health checks for completeness, validity and timeliness.",
      "Automated anomaly detection for volume swings, distribution shifts and schema drift.",
      "Business-rule validation to catch data that looked fine technically but was wrong in context.",
    ],
    outcome: [
      "Average controls validation time fell by 75%.",
      "Monitored critical data fields grew from 500 to more than 1,000.",
      "The share meeting every quality requirement rose from 66% to 95%.",
    ],
    stack: ["SQL", "Snowflake", "dbt", "Ataccama", "Alation"],
  },
  {
    slug: "merger-data-scoring",
    type: "professional",
    title: "Ranking critical data during a bank merger",
    org: "Fifth Third Bank",
    period: "2024 – present",
    role: "AI & Data Governance Analyst",
    summary: "A scoring model that ranked the bank's data assets during the Comerica merger, and a more defensible method to replace it.",
    figure: { value: "Top 25%", label: "of data assets flagged as critical" },
    problem:
      "During the Fifth Third–Comerica merger, the bank had to decide which data assets mattered most, and defend those calls to Risk, Audit and regulators.",
    approach: [
      "Designed the scoring model that ranked the bank's data assets.",
      "Proposed an Analytic Hierarchy Process (AHP) replacement to make the weighting explicit.",
      "Stress-tested the method with sensitivity analysis.",
    ],
    outcome: [
      "The top 25% of assets were flagged as critical.",
      "The AHP proposal gave Risk, Audit and regulators a classification they could check.",
    ],
    stack: ["Scoring models", "AHP", "Sensitivity analysis"],
  },
  {
    slug: "geospatial-market-analysis",
    type: "professional",
    title: "Finding high-opportunity markets by zip code",
    org: "Neo Cincy Data Consulting",
    period: "2022 – 2023",
    role: "Project Lead",
    summary: "Mapped a market-research client's customers by zip code so they could move budget to the markets that convert.",
    figure: { value: "12%", label: "quarter-over-quarter growth in new customers" },
    problem: "The client spent its marketing budget evenly and couldn't see which markets were worth more.",
    approach: [
      "Analyzed customer demographics geographically.",
      "Built an interactive zip-code map and self-service dashboards for the client team.",
    ],
    outcome: [
      "The client moved 25% of its marketing budget to targeted areas.",
      "New customer onboarding grew 12% quarter over quarter.",
    ],
    stack: ["Geospatial analysis", "Interactive maps", "Dashboards"],
  },
  {
    slug: "off-market-lead-pipeline",
    type: "professional",
    title: "An off-market real estate lead pipeline",
    org: "DMI-365",
    period: "2019 – 2022",
    role: "Co-founder, technical lead",
    summary: "Sourced property records straight from county clerks and turned them into an automated deal pipeline for investors.",
    figure: { value: "$2.8M", label: "in real estate transaction value" },
    problem:
      "Commercial data providers sold the same leads to everyone. Getting to deals first meant reaching the data before it reached them.",
    approach: [
      "Built relationships with county clerks to source property records directly.",
      "Led the technical build that turned the database into one automated pipeline delivering deals to investor clients.",
      "Led technical sales and a digital sales team.",
    ],
    outcome: ["Client relationships created $2.8M in real estate transaction value, which funded the business."],
    stack: ["Data sourcing", "Automation", "Sales"],
  },
];
