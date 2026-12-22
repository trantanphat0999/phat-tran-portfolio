import { initialLanding } from './public-profile.js';
/**
 * DB SEED SCRIPT
 * =====================================================
 * Pushes all current portfolio content to Firebase Firestore.
 *
 * HOW TO USE:
 * 1. Make sure you've filled in the apiKey in firebase-config.js
 * 2. Open portfolio in browser (via Live Server or similar)
 * 3. Open DevTools Console (F12)
 * 4. Run: import('/js/db-seed.js').then(m => m.seedAll())
 * 5. Wait for "✅ Seed complete!" message
 * =====================================================
 */

// ─── DATA: HEADER ───────────────────────────────────────────
const headerData = {
  landing: {...initialLanding},
  name: "Phat Tran",
  title: "Quality Assurance Lead",
  tagline:
    "I’m a Quality Assurance Lead with 4+ years of hands-on experience in API automation, performance testing, and security testing. I lead and mentor more than 10 QA engineers, from junior to senior, and oversee release readiness across 15+ products and projects. I tailor test strategies to each project’s risks and build AI tools that help engineers design tests and analyze results faster.",
  location: "Binh Thanh, Ho Chi Minh City",
  email: "trantanphat190999@gmail.com",
  phone: "0971817167",
  experience: "4+ Years in QA Engineering",
  availability: "Available for Remote Work",
  linkedin: "https://www.linkedin.com/in/tran-tan-phat-52631b261/",
  github: "https://github.com/trantanphat0999",
  openToWork: true,
  heroTags: [
    "QA Team Leadership",
    "Release Readiness",
    "API Test Automation",
    "Performance Testing",
    "Security Testing",
    "Test Strategy",
    "Team Coaching",
    "AI-Assisted QA",
  ],
  avatar: "image/phat-tran.png",
};

// ─── DATA: SUMMARY ──────────────────────────────────────────
const summaryData = {
  "overview": "I start by asking what could go wrong for a customer. Could a repair booking fail without warning? Could an incorrect invoice total go unnoticed? I use those questions to decide what to test first. Before a release, I walk product and engineering teams through what passed, what remains untested, and which defects warrant a delay.",
  "coreExpertise": [
    {
      "title": "API Test Automation & CI/CD",
      "description": "I build API regression suites with Postman CLI and Newman. Scheduled runs in GitHub Actions give the team a daily record of which checks passed and which need investigation."
    },
    {
      "title": "Test Strategy & Release Readiness",
      "description": "I work with product managers to clarify acceptance criteria and identify failure scenarios. I use those scenarios to prioritize regression tests and define what would block a release."
    },
    {
      "title": "AI-Assisted QA & Business Analysis",
      "description": "I work with business analysts and QA engineers to turn requirements into test scenarios. AI tools help us draft checklists, document defects, and review test reports."
    },
    {
      "title": "Performance & Security Validation",
      "description": "I use JMeter to check how critical workflows behave under load and OWASP ZAP to identify security issues. I work with engineers to verify fixes before launch."
    }
  ],
  "leadership": [
    {
      "title": "Team Development",
      "description": "I meet one-on-one with each engineer to hear their feedback and discuss where they need support. Monthly workshops give the team time to practice test design, estimation, and automation."
    },
    {
      "title": "Delivery & Release Coordination",
      "description": "I agree on delivery dates with task owners and adjust assignments as priorities change. When a deadline is at risk, I explain the impact on deployment to my manager and the project team."
    },
    {
      "title": "Reusable Team Knowledge",
      "description": "I turn recurring questions into testing guides and reusable instructions for AI tools. I also built Fullstack QA Learning Studio to share what I learn with other testers."
    }
  ],
  "careerObjective": "I want every engineer on my team to be able to explain a release recommendation, challenge an assumption, and back up a decision with evidence."
};

// ─── DATA: EXPERIENCE ───────────────────────────────────────
const experienceData = {
  jobs: [
    {
      company: "Silicon Stack",
      logo: "image/images.png",
      role: "Quality Assurance Lead",
      period: "Aug 2021 - Present",
      badge: "Current role",
      description:
        "At Silicon Stack, I work with product managers and engineers to shape how each project moves from requirements review to deployment. I decide where QA should get involved, which checks to automate, and what the team needs to verify before a client demo or release.\n\nI also build regression tools with Postman CLI and Newman. As part of our AI framework, I connect Jira MCP and Teamwork CLI so engineers can use the context behind a task when drafting tests and documenting defects.",
      highlights: [
        { icon: "ri-team-line", title: "QA Team Leadership", desc: "Lead more than 10 QA engineers, from junior to senior. Match assignments to each engineer’s experience and workload." },
        { icon: "ri-task-line", title: "QA Delivery", desc: "Manage deployment planning and ETA tracking for more than 15 products and projects. Report progress, blockers, and release risks to my manager." },
        { icon: "ri-speed-up-line", title: "Performance Testing", desc: "Worked with backend, database, and DevOps engineers to verify that the system could process 200,000+ records within two seconds in JMeter load and stress tests." },
        { icon: "ri-shield-check-line", title: "Security Testing", desc: "Used OWASP ZAP to assess an automotive CRM and worked with engineers to resolve security findings before launch." },
        { icon: "ri-user-star-line", title: "Team Development", desc: "Run monthly training and hold one-on-one meetings to gather feedback and coach engineers through technical challenges." },
        { icon: "ri-cpu-line", title: "AI Framework Development", desc: "Co-develop AI tools that turn requirements into draft test cases and summarize regression reports for review." },
      ],
    },
    {
      company: "Sutrix Solution",
      logo: "image/sutrix-solutions-logo.webp",
      role: "QA Intern",
      period: "Mar 2021 - May 2021",
      badge: "QA Intern",
      description:
        "At Sutrix Solution, I learned how a QA team takes a feature from a written requirement to a tested release. I worked through manual test cases, documented defects, and shared progress with my team lead during daily stand-ups.",
      highlights: [
        { icon: "ri-eye-line", title: "Manual Testing", desc: "Compared feature behavior with expected results and flagged discrepancies." },
        { icon: "ri-bug-line", title: "Bug Reporting", desc: "Recorded defects in Jira and tracked their status." },
        { icon: "ri-file-list-3-line", title: "Test Case Design", desc: "Wrote reusable test cases with clear steps and expected results." },
        { icon: "ri-group-line", title: "Agile Practices", desc: "Reported progress and discussed sprint assignments in daily stand-ups." },
      ],
    },
  ],
};

// ─── DATA: SKILLS ────────────────────────────────────────────
const skillsData = {
  categories: [
    {"name":"AI Workflow & QA Enablement","icon":"ri-cpu-line","skills":[{"icon":"ri-cpu-line","title":"AI Agents & Workflow Design","desc":"Review requirements, draft test cases and checklists, and trace defects through logs."},{"icon":"ri-task-line","title":"Jira MCP & Teamwork CLI","desc":"Connect AI agents to tasks and issues so they can document defects and attach evidence."},{"icon":"ri-file-list-3-line","title":"Knowledge Base, Skills & Rules","desc":"Capture testing practices in shared guides, agent instructions, and workflow rules."},{"icon":"ri-bar-chart-2-line","title":"AI-Assisted Report Analysis","desc":"Summarize regression, performance, and security reports for QA review."}]},
    {
      name: "Testing Skills",
      icon: "ri-bug-2-line",
      skills: [
        { icon: "ri-function-line", title: "Functional Testing", desc: "Integration, regression, smoke, sanity, exploratory, and end-to-end testing" },
        { icon: "ri-bar-chart-2-line", title: "Non-Functional Testing", desc: "Performance, security, usability, and compatibility testing" },
        { icon: "ri-plug-2-line", title: "API Testing", desc: "API behavior, response times, and security checks" },
        { icon: "ri-file-list-3-line", title: "Test Documentation", desc: "Test plans, test cases, defect reports, and testing guides" },
        { icon: "ri-layout-2-line", title: "UI Testing", desc: "Visual checks and cross-browser testing" },
      ],
    },
    {
      name: "Automation Tools",
      icon: "ri-robot-2-line",
      skills: [
        { icon: "ri-send-plane-2-line", title: "Postman, Postman CLI & Newman", desc: "Collections, environment variables, test scripts, command-line execution, and reporting" },
        { icon: "ri-bar-chart-box-line", title: "JMeter", desc: "Thread groups, ramp-up times, throughput, and load profiles" },
        { icon: "ri-shield-line", title: "OWASP ZAP", desc: "Checks for cross-site scripting, SQL injection, command injection, and authentication issues" },
        { icon: "ri-macbook-line", title: "AkaAT Studio", desc: "Test suites, test steps, variables, and test data" },
      ],
    },
    {
      name: "Programming Languages",
      icon: "ri-code-s-slash-line",
      skills: [
        { icon: "ri-javascript-line", title: "JavaScript", desc: "Automated API checks and assertions in Postman" },
        { icon: "ri-database-2-line", title: "SQL Server", desc: "SQL queries, data extraction, and validation" },
      ],
    },
    {
      name: "Frameworks & Tools",
      icon: "ri-tools-line",
      skills: [
        { icon: "ri-task-line", title: "Jira", desc: "Issue tracking, task assignment, and workflow transitions" },
        { icon: "ri-github-line", title: "GitHub Actions", desc: "Scheduled API tests, report generation, and email delivery" },
        { icon: "ri-time-line", title: "Windows Task Scheduler", desc: "Daily test runs and automated report delivery" },
        { icon: "ri-cpu-line", title: "ChatGPT, Claude & Grok", desc: "Prompt design, test generation, and training for QA engineers and business analysts" },
        { icon: "ri-share-forward-line", title: "n8n", desc: "Webhook integrations and automated customer support workflows" },
      ],
    },
  ],
};

// ─── DATA: PROJECTS (cards) ──────────────────────────────────
const projectsData = {
  items: [
    {
      "id": "qa-ai-workflow",
      "modalId": "qa-ai-workflow",
      "title": "AI-Assisted QA Workflow",
      "badge": "In Development",
      "badgeColor": "bg-primary",
      "cardImage": "image/qa-ai-workflow.svg?v=2",
      "image": "image/qa-ai-workflow.svg?v=2",
      "imageIcon": "ri-cpu-line",
      "description": "I co-develop an AI framework that helps analysts and engineers turn requirements into test cases, defect reports, and regression summaries.",
      "tags": [
        "AI Agents",
        "Jira MCP",
        "Teamwork CLI",
        "Knowledge Base"
      ],
      "detailDuration": "Currently in development",
      "detailClient": "QA, Business Analysis & Test Automation",
      "detailRole": "Key Contributor · AI Framework Design & Development",
      "detailOverview": "Business analysts, testers, and automation engineers often need the same context at different stages of a project. Our framework gives AI agents access to shared testing guides, task details, and workflow rules so they can carry that context from requirements review through reporting.",
      "detailResponsibilities": "Designed workflows for reviewing requirements and drafting test cases and checklists.\nIntegrated Jira MCP and Teamwork CLI to link tasks, defects, and supporting evidence.\nOrganized QA knowledge into reusable agent instructions and connected test reports to AI analysis.",
      "detailTechnologies": "AI Agents, Jira MCP, Teamwork CLI, Knowledge Base, Agent Skills, Workflow Rules",
      "detailResults": "Analysts and engineers can review requirements, test evidence, and results using the same project context.\nEngineers spend less time drafting test cases and summarizing automated runs."
    },
    {
      "id": "qa-api-automation",
      "modalId": "qa-api-automation",
      "title": "API Automation & AI Reporting",
      "badge": "QA Tooling",
      "badgeColor": "bg-primary",
      "cardImage": "image/qa-api-automation.svg?v=2",
      "image": "image/qa-api-automation.svg?v=2",
      "imageIcon": "ri-robot-2-line",
      "description": "I build tools that run API checks and bring regression, performance, and security results together in a single QA summary.",
      "tags": [
        "Postman CLI",
        "Newman",
        "Security Testing",
        "Performance Testing",
        "AI Agents"
      ],
      "detailDuration": "Ongoing development",
      "detailClient": "QA Automation Tooling",
      "detailRole": "QA Automation Tool Developer",
      "detailOverview": "When a test run produces several reports, engineers have to piece together the results before deciding what needs attention. I use Postman CLI and Newman to run API checks, then use AI agents to summarize the findings alongside performance and security results.",
      "detailResponsibilities": "Built repeatable command-line workflows for API regression testing.\nCombined API checks with performance and security testing.\nConfigured AI agents to consolidate findings from the generated reports.",
      "detailTechnologies": "Postman CLI, Newman, API Test Automation, Security Testing, Performance Testing, AI Agents",
      "detailResults": "Engineers spend less time running tests manually and compiling reports.\nThe team can review results across all three types of testing in one place."
    },
    {
      id: "projecthub",
      title: "Communication Hub - SiliconStack",
      badge: "AI Platform",
      badgeColor: "bg-primary",
      description:
        "I tested an automotive chatbot that helps customers book repairs, schedule maintenance, and ask about vehicles.",
      tags: ["AI Chatbot", "n8n", "Postman", "Jira"],
      image: "image/CH.jpg",
      imageIcon: "ri-chat-ai-line",
      modalId: "projecthub",
      detailDuration: "2025 - Present",
      detailClient: "Internal Product – SiliconStack",
      detailRole: "Senior Quality Assurance",
      detailOverview: "Communication Hub uses n8n to route customer conversations to booking and support services. My focus was the handoff between a chatbot response and the action it triggered, including what happened when the bot needed to escalate a request to a person.",
      detailResponsibilities: "Worked with analysts, designers, and developers to define expected responses, fallback behavior, and escalation paths.\nUsed ChatGPT and Claude to draft edge cases and exploratory checklists for conversations.\nAutomated API checks for n8n webhooks and service integrations with Postman.\nTested appointment scheduling and feedback dashboards, tracked defects in Jira, and ran smoke tests after deployment.\nPrepared client demos with the product manager and documented feedback.",
      detailTechnologies: "n8n (Workflow Automation), AI Chatbot, Postman (API Automation), Jira (Bug Tracking), ChatGPT / Claude (AI-Assisted Testing), Chrome DevTools, Agile/Scrum",
      detailResults: "With AI assistance, the team generated test cases 35% faster.\nNo critical integration failures surfaced during user acceptance testing.\nClient demos proceeded without blocking issues."
    },
    {
      id: "project4",
      title: "CRM System - SiliconStack",
      badge: "Automotive",
      badgeColor: "bg-primary",
      description:
        "I tested the security and performance of an automotive CRM that helps dealerships manage service reminders and customer campaigns.",
      tags: ["OWASP ZAP", "JMeter", "Selenium", "Docker"],
      image: "image/CRM.png",
      modalId: "project4",
      detailDuration: "Jan 2025 - Oct 2025",
      detailClient: "Internal Product – SiliconStack",
      detailRole: "Senior Quality Assurance",
      detailOverview: "The CRM connects vehicle purchase records and service history with scheduled reminders, marketing campaigns, and follow-up tasks. Dealership staff use the platform to reach customers by email, SMS, and phone.",
      detailResponsibilities: "Assessed the application with OWASP ZAP and reported security vulnerabilities to engineering.\nDesigned JMeter load tests for critical customer and service workflows.\nAutomated browser checks with Selenium in Docker as part of the CI/CD pipeline.",
      detailTechnologies: "OWASP ZAP, JMeter, Selenium, Docker",
      detailResults: "The team resolved 12 security vulnerabilities before launch.\nLoad tests validated platform stability with 50,000+ concurrent users."
    },
    {
      id: "project3",
      title: "Time Keeper - Silicon Stack",
      badge: "HRTech",
      badgeColor: "bg-primary",
      description:
        "I tested how time entries move from Jira tasks through manager approval to workload reports.",
      tags: ["Agile/Scrum", "Jira", "SQL", "Chrome DevTools"],
      image: "image/TKP.png",
      modalId: "project3",
      detailDuration: "Jan 2022 - Dec 2023",
      detailClient: "Internal Product – SiliconStack",
      detailRole: "Junior Quality Assurance",
      detailOverview: "Time Keeper lets employees record regular hours and overtime against projects or Jira tasks. Managers review entries, approve or reject them, and use dashboards and exports to track workload.",
      detailResponsibilities: "Designed tests for time entry, approvals, dashboard data, and Jira synchronization.\nMaintained test cases in Excel Online and tracked defects in Jira.\nChecked functionality and layout across staging, user acceptance testing, and production.\nReported progress daily and verified the deployment after launch.",
      detailTechnologies: "Agile/Scrum, Jira, SQL, Chrome DevTools",
      detailResults: "Tests covered the core time entry, approval, and reporting workflows.\nEarly defect reports helped developers address critical issues before user acceptance testing."
    },
    {
      id: "project1",
      title: "Promotion Claim Automation - Kraft Heinz",
      badge: "RetailTech",
      badgeColor: "bg-yellow-500",
      description:
        "I automated checks for a system that extracts invoice data from PDF and Excel files and calculates claim amounts for Kraft Heinz.",
      tags: ["Postman", "Javascript", "Jira", "PDF & Excel Parsers"],
      image: "image/Promotionclaim.png",
      modalId: "project1",
      detailDuration: "May 2024 - Dec 2024",
      detailClient: "Kraft Heinz Company",
      detailRole: "Middle Quality Assurance",
      detailOverview: "The same invoice data can appear in different layouts. My testing focused on whether the system extracted the right values, calculated totals, tax, and profit correctly, and preserved edits before the nightly transfer to Kraft Heinz.",
      detailResponsibilities: "Translated calculation rules into test cases for different invoice formats.\nBuilt API regression tests to validate data extraction from large and inconsistent files.\nRan smoke tests after deployments and tracked defects in Jira.\nReported risks to my team lead and used recurring defects to suggest usability improvements.",
      detailTechnologies: "Postman (API Automation), Jira (Bug Tracking), Excel (Test Case Management), Chrome DevTools, PDF & Excel Data Parsers, SQL Server",
      detailResults: "API automation reduced validation time for large and inconsistent files by more than 60%.\nTest coverage reached 95%, and defect leakage into user acceptance testing fell by 40%.\nThe team delivered nine production releases with no critical issues after deployment."
    },
    {
      id: "project2",
      title: "Stuck Claim - Kraft Heinz",
      badge: "RetailTech",
      badgeColor: "bg-yellow-500",
      description:
        "I tested how Kraft Heinz matches promotional claims in Australia and New Zealand, including imports of more than 100,000 rows per file.",
      tags: ["Postman", "Jira", "SQL Server", "Excel"],
      image: "image/SCbanner.png",
      modalId: "project2",
      detailDuration: "Jan 2024 - May 2024",
      detailClient: "Kraft Heinz Company",
      detailRole: "Junior Quality Assurance",
      detailOverview: "The system compares claim lines with promotion records using market-specific rules. It marks matches as complete and sends exceptions for manual review. A nightly job returns completed records to the central system.",
      detailResponsibilities: "Designed end-to-end tests for automatic matches, pending claims, and manual review.\nAutomated recurring regression checks in Postman and tested large imports under load.\nTracked defects in Jira and shared daily QA reports.\nWhen the business analyst was unavailable, I clarified requirements with the client, coordinated estimates and assignments, and led sprint demos.",
      detailTechnologies: "Postman, Jira, Chrome DevTools, Agile/Scrum, SQL, Excel",
      detailResults: "Targeted automation reduced repetitive regression work.\nLoad tests confirmed stable processing of large imports, and the team caught high-priority defects before release.\nRequirements reviews and sprint demos continued during the business analyst’s absence."
    }
  ],
};

// ─── DATA: ACHIEVEMENTS ──────────────────────────────────────
const achievementsData = {
  items: [
    {
      title: "Bug Hunter 2025",
      subtitle: "Annual Recognition Award",
      description:
        "Received the 2025 Bug Hunter award for identifying critical defects before they reached production.",
      icon: "ri-bug-fill",
      color: "yellow",
      borderClass: "border-yellow-200",
      iconBgClass: "bg-yellow-100",
      iconTextClass: "text-yellow-600",
      subtitleClass: "text-yellow-600",
      cornerBgClass: "bg-yellow-50",
      cornerIconClass: "ri-trophy-fill text-yellow-400",
    },
    {
      title: "Performance Benchmark",
      subtitle: "Load & Stress Testing",
      description:
        "Worked with backend, database, and DevOps engineers to validate a processing time of two seconds or less for 200,000+ records using JMeter.",
      icon: "ri-bar-chart-fill",
      color: "blue",
      borderClass: "border-blue-200",
      iconBgClass: "bg-blue-100",
      iconTextClass: "text-blue-600",
      subtitleClass: "text-blue-600",
      cornerBgClass: "bg-blue-50",
      cornerIconClass: "ri-speed-fill text-blue-400",
    },
    {
      title: "CI/CD Pipeline",
      subtitle: "GitHub Actions Automation",
      description:
        "Built a GitHub Actions pipeline that runs API tests daily, generates reports, and emails results to the support team.",
      icon: "ri-github-fill",
      color: "green",
      borderClass: "border-green-200",
      iconBgClass: "bg-green-100",
      iconTextClass: "text-green-600",
      subtitleClass: "text-green-600",
      cornerBgClass: "bg-green-50",
      cornerIconClass: "ri-git-branch-fill text-green-400",
    },
    {
      title: "AI-Driven QA",
      subtitle: "40% Increase in Testing Productivity",
      description:
        "Trained QA engineers and business analysts to use ChatGPT, Claude, and Grok for test design. Testing productivity rose by 40%.",
      icon: "ri-cpu-fill",
      color: "purple",
      borderClass: "border-purple-200",
      iconBgClass: "bg-purple-100",
      iconTextClass: "text-purple-600",
      subtitleClass: "text-purple-600",
      cornerBgClass: "bg-purple-50",
      cornerIconClass: "ri-sparkling-2-fill text-purple-400",
    },
    {
      title: "QA Team Development",
      subtitle: "Monthly Training & Coaching",
      description:
        "Established monthly training on test design, API automation, estimation, and AI-assisted testing, alongside individual coaching for engineers at every level.",
      icon: "ri-user-star-fill",
      color: "primary",
      borderClass: "border-primary/20",
      iconBgClass: "bg-primary/10",
      iconTextClass: "text-primary",
      subtitleClass: "text-primary",
      cornerBgClass: "bg-primary/5",
      cornerIconClass: "ri-team-fill text-primary/40",
    },
    {
      title: "No Critical Production Incidents",
      subtitle: "Release Validation",
      description:
        "Supported 9+ production releases with no critical incidents after deployment. I verified each rollout with smoke tests and reported the results to stakeholders.",
      icon: "ri-shield-check-fill",
      color: "teal",
      borderClass: "border-teal-200",
      iconBgClass: "bg-teal-100",
      iconTextClass: "text-teal-600",
      subtitleClass: "text-teal-600",
      cornerBgClass: "bg-teal-50",
      cornerIconClass: "ri-shield-check-fill text-teal-400",
    },
  ],
};

// ─── DATA: EDUCATION ────────────────────────────────────────
const educationData = {
  degrees: [
    {
      title: "Bachelor of Information Technology Engineering",
      institution: "Ho Chi Minh City University of Industry and Trade",
      logo: "image/HUIT.svg",
      period: "2017 - 2022",
      description:
        "Specialized in software engineering, with a focus on software testing and quality assurance.",
    },
  ],
  certifications: [
    {
      title: "5-Day AI Agents: Intensive Vibe Coding Course With Google",
      issuer: "Google",
      year: "2026",
      link: "https://developers.google.com/profile/badges/events/cloud/five-day-ai-agents",
      color: "blue",
      group: "google",
    },
    {
      title: "Gemini Certified Educator",
      issuer: "Google",
      year: "2025",
      link: "https://edu.google.accredible.com/fca194cb-605b-4f77-b7f3-37896f6702d6#acc.WB2QebPL",
      color: "blue",
      group: "google",
    },
    {
      title: "Introduction to Model Context Protocol",
      issuer: "Anthropic",
      year: "2025",
      link: "http://verify.skilljar.com/c/chskx55fdhfq",
      color: "orange",
      group: "anthropic",
    },
    {
      title: "Introduction to agent skills",
      issuer: "Anthropic Education",
      year: "2026",
      link: "https://verify.skilljar.com/c/5dgf3j2yp4jy",
      color: "orange",
      group: "anthropic",
    },
    {
      title: "Teaching AI Fluency",
      issuer: "Anthropic",
      year: "2025",
      link: "http://verify.skilljar.com/c/2tywqqdk2nsd",
      color: "orange",
      group: "anthropic",
    },
    {
      title: "AI Fluency for Educators",
      issuer: "Anthropic",
      year: "2025",
      link: "http://verify.skilljar.com/c/gpdrwzut7cei",
      color: "orange",
      group: "anthropic",
    },
    {
      title: "ISTQB Certified Tester - Finance Testing (CT-FT) (Vietnamese)",
      issuer: "Udemy",
      year: "2026",
      link: "https://www.udemy.com/certificate/UC-32858cb1-8096-424b-84a5-4f04490a2951/",
      color: "primary",
      group: "udemy",
    },
    {
      title: "ISTQB Test Management (Vietnamese)",
      issuer: "Udemy",
      year: "2026",
      link: "https://www.udemy.com/certificate/UC-92bc0efe-5003-47b6-a8a4-1133ffe60f92/",
      color: "primary",
      group: "udemy",
    },
    {
      title: "Language Certificate",
      issuer: "Ho Chi Minh City University of Industry and Trade",
      credentialNote: "Credential ID: DCTNN0000229",
      year: "2023",
      link: null,
      color: "primary",
      group: "other",
    },
    {
      title: "Exploratory Testing",
      issuer: "Udemy",
      year: "2024",
      link: "https://www.udemy.com/certificate/UC-01d1dc60-f840-4900-9515-df5d09e10710/",
      color: "primary",
      group: "udemy",
    },
  ],
};

// ─── DATA: CONTACT ───────────────────────────────────────────
const contactData = {
  email: "trantanphat190999@gmail.com",
  phone: "0971817167",
  location: "Binh Thanh, Ho Chi Minh City",
  socials: [
    { name: "Fullstack QA Learning Studio", landingLabel: "QA Learning Studio", icon: "ri-graduation-cap-line", url: "https://fullstack-qa-studio-2611.web.app/" },
    { name: "LinkedIn", icon: "ri-linkedin-fill", url: "https://www.linkedin.com/in/tran-tan-phat-52631b261/" },
    { name: "GitHub", icon: "ri-github-fill", url: "https://github.com/trantanphat0999" },
    { name: "Facebook", icon: "ri-facebook-fill", url: "https://www.facebook.com/trantanphat1909/" },
    { name: "TikTok", icon: "ri-tiktok-fill", url: "https://www.tiktok.com/@learnqa?lang=vi-VN" },
    { name: "Zalo", icon: "ri-message-3-fill", url: null, isZalo: true },
  ],
};

// ─── SEED ALL ────────────────────────────────────────────────
export const PORTFOLIO_SEED_DOCS = {
  header: headerData,
  summary: summaryData,
  experience: experienceData,
  skills: skillsData,
  projects: projectsData,
  achievements: achievementsData,
  education: educationData,
  contact: contactData,
};

export function getSeedPortfolioData() {
  return JSON.parse(JSON.stringify(PORTFOLIO_SEED_DOCS));
}

async function writeSeedDoc(docId, data) {
  const { writePortfolioDoc } = await import("./firebase-config.js");
  return writePortfolioDoc(docId, data);
}

export async function seedAll() {
  console.log("🚀 [Seed] Starting to seed portfolio data to Firestore...");

  const docs = getSeedPortfolioData();

  for (const [docId, data] of Object.entries(docs)) {
    try {
      await writeSeedDoc(docId, data);
      console.log(`  ✅ Seeded: portfolio/${docId}`);
    } catch (err) {
      console.error(`  ❌ Failed: portfolio/${docId}`, err);
    }
  }

  console.log("🎉 [Seed] Seed complete! All portfolio data is now in Firestore.");
  console.log("📋 Documents created:");
  Object.keys(docs).forEach((key) => console.log(`   • portfolio/${key}`));
}

// ─── INDIVIDUAL SEED FUNCTIONS ───────────────────────────────
export const seedHeader = () => writeSeedDoc("header", headerData);
export const seedSummary = () => writeSeedDoc("summary", summaryData);
export const seedExperience = () => writeSeedDoc("experience", experienceData);
export const seedSkills = () => writeSeedDoc("skills", skillsData);
export const seedProjects = () => writeSeedDoc("projects", projectsData);
export const seedAchievements = () => writeSeedDoc("achievements", achievementsData);
export const seedEducation = () => writeSeedDoc("education", educationData);
export const seedContact = () => writeSeedDoc("contact", contactData);
