// ==========================================================================
// PHASE 8H: FULL BILINGUAL INTEGRATION & LOCALIZATION ARCHITECTURE
// English (en) and Indonesian (id) State Management & Dictionaries
// ==========================================================================
let currentLang = 'en';

const LOCALES = {
  en: {
  "meta": {
    "siteTitle": "Azhara Rahma Effendi — Portfolio",
    "siteDescription": "The portfolio of Azhara Rahma Effendi — Information Systems graduate focused on IT governance, business analysis, BI, software engineering and digital experiences.",
    "role": "Information Systems Graduate"
  },
  "nav": {
    "skipToContent": "Skip to content",
    "brand": "AR",
    "brandAria": "Go to home",
    "menuToggleAria": "Toggle navigation",
    "moreMenuAria": "More navigation links",
    "langMenuAria": "Available languages",
    "home": "Home",
    "about": "About",
    "education": "Education",
    "experience": "Experience",
    "projects": "Projects",
    "organizations": "Organizations",
    "capabilities": "Professional Capabilities",
    "skills": "Skills & Toolkit",
    "research": "Research & Publication",
    "languages": "Languages & Communication",
    "contact": "Contact",
    "downloadCv": "Download CV",
    "viewCv": "View CV",
    "viewCvAria": "View CV — Azhara Rahma Effendi PDF in a new tab",
    "mainNavAria": "Main navigation",
    "more": "More"
  },
  "hero": {
    "yearLabel": "Portfolio 2026",
    "roleLabel": "Information Systems Graduate",
    "scriptTitle": "Portfolio",
    "portraitAlt": "Azhara Rahma Effendi — Information Systems Graduate, Telkom University",
    "silhouetteLabel": "PORTRAIT PLACEHOLDER",
    "name": "Azhara Rahma Effendi",
    "email": "azhararhm.e13@gmail.com",
    "contactButton": "Contact Me",
    "contactAria": "Scroll to Contact section",
    "exploreButton": "Explore",
    "exploreAria": "Scroll to About section",
    "ariaLabel": "Portfolio home"
  },
  "about": {
    "ariaLabel": "About Azhara Rahma Effendi",
    "eyebrow": "01 / INTRODUCTION",
    "title": "ABOUT <em>ME</em>",
    "visualCaption": "A MULTIDISCIPLINARY PERSPECTIVE",
    "portraitAlt": "Azhara Rahma Effendi holding academic achievement award at Telkom University",
    "typingAria": "Professional focus areas",
    "lead": "Connecting <span>business thinking</span>, technology, and thoughtful design.",
    "bioParagraph1": "I'm Azhara Rahma Effendi, an Information Systems graduate from Telkom University with a strong interest in IT Business Analysis, business process improvement, and IT Governance, Risk & Compliance (IT GRC). I enjoy connecting business needs with technology through requirements analysis, process modeling, and structured problem-solving.",
    "bioParagraph2": "During my internship at PT Pertamina Hulu Rokan, I contributed to Power BI dashboard development and E-Tax user documentation. Through academic and organizational projects, I have also explored IT governance assessments, risk and compliance concepts, business intelligence, software development, and user-centered design.",
    "quickFacts": {
      "gpaValue": "3.51 / 4.00",
      "gpaLabel": "GPA",
      "gpaAria": "GPA: 3.51 out of 4.00",
      "projectsValue": "05",
      "projectsLabel": "ACADEMIC PROJECTS",
      "projectsAria": "Academic Projects: 05 Completed",
      "gradValue": "Class of 2026",
      "gradLabel": "GRADUATION",
      "gradAria": "Graduation: Class of 2026",
      "careerValue": "IT Business Analyst",
      "careerLabel": "CAREER INTEREST",
      "careerAria": "Career Interest: IT Business Analyst"
    },
    "exploreLink": "Explore selected work",
    "greeting": "Hi! I'm Azhara 👋🏻",
    "typingPhrases": [
      "I'm an Aspiring IT Business Analyst",
      "I'm an Information Systems Graduate",
      "I'm an IT Governance Enthusiast",
      "I'm Interested in IT Risk & Compliance",
      "I'm Passionate About Digital Transformation"
    ]
  },
  "education": {
    "ariaLabel": "Education and credentials",
    "ruleNo": "02 / LEARNING JOURNEY",
    "ruleCategory": "EDUCATION & CREDENTIALS",
    "title": "EDUCATION",
    "scriptTitle": "Education",
    "academicTag": "LEARN · BUILD · IMPROVE",
    "logosAria": "Official University and Faculty Logos",
    "degree": {
      "period": "AUG 2022 — AUG 2026",
      "institution": "Telkom University",
      "major": "Bachelor of Information Systems",
      "location": "Bandung, Indonesia",
      "gpa": "GPA 3.51 / 4.00 (Cumlaude)"
    },
    "academicDesc": "My studies in Information Systems provided a foundation in bridging technology and business, where I learned to develop enterprise software, analyze big data for strategic decision-making, and design efficient business processes to optimize organizational performance, with a specialization in System Architecture and Governance (SAG).",
    "locationLabel": "LOCATION",
    "gpaLabel": "GPA",
    "campusTitle": "Telkom University Landmark Tower (TULT)",
    "campusSub": "Bandung, West Java, Indonesia",
    "campusCaption": "Telkom University Landmark Tower (TULT) — Bandung, West Java, Indonesia",
    "campusAria": "View Telkom University Campus photograph in full size",
    "viewCampusPill": "View Campus ↗",
    "viewPhotoPill": "View Photo ↗",
    "viewCertPill": "View Cert ↗",
    "certFocusAria": "Core focus areas",
    "milestonesKicker": "ACADEMIC MILESTONES",
    "milestonesTitle": "Campus Journey & Milestones",
    "milestonesHint": "CLICK TO ENLARGE ↗",
    "milestoneLabel1": "MILESTONE 01",
    "milestoneLabel2": "MILESTONE 02",
    "milestoneLabel3": "MILESTONE 03",
    "milestoneDate1": "January 14, 2026",
    "milestoneDate2": "August 6, 2026",
    "milestoneDate3": "November 24, 2026",
    "milestone1": "Thesis Proposal Seminar",
    "milestone2": "Final Thesis Defense",
    "milestone3": "Graduation Day",
    "milestoneDesc1": "Presenting my undergraduate thesis proposal.",
    "milestoneDesc2": "Completing my undergraduate thesis defense.",
    "milestoneDesc3": "Celebrating my graduation from Telkom University.",
    "milestoneCaption1": "Thesis Proposal Seminar — Presenting my undergraduate thesis proposal, Telkom University",
    "milestoneCaption2": "Final Thesis Defense — Completing my undergraduate thesis defense, Telkom University",
    "milestoneCaption3": "Graduation Day — Celebrating my graduation from Telkom University",
    "milestoneAria1": "View Thesis Proposal Seminar photograph in full size",
    "milestoneAria2": "View Final Thesis Defense photograph in full size",
    "milestoneAria3": "View Graduation Day photograph in full size",
    "milestoneSub": "Telkom University · Academic Journey",
    "gallery": {
      "ariaLabel": "Academic milestones photo gallery",
      "controlsAria": "Academic milestones gallery navigation",
      "prevAria": "Previous milestone photograph",
      "nextAria": "Next milestone photograph",
      "dotsAria": "Select academic milestone",
      "dotAriaTemplate": "Go to milestone {index}: {title}",
      "altTemplate": "Azhara Rahma Effendi — {title}",
      "comingSoon": "Photo Coming Soon"
    },
    "certificationsHeading": "CERTIFICATIONS & CREDENTIALS",
    "certificationsSub": "Verified Professional Credentials",
    "certificationsHint": "CLICK TO PREVIEW ↗",
    "certGallery": {
      "ariaLabel": "Certifications and credentials gallery",
      "controlsAria": "Certifications gallery navigation",
      "prevAria": "Previous certification",
      "nextAria": "Next certification",
      "dotsAria": "Select certification",
      "dotAriaTemplate": "Go to certification {index}: {title}",
      "altTemplate": "{title} Preview"
    },
    "certifications": [
      {
        "badge": "ARCHITECTURE & GOVERNANCE",
        "date": "MAY 2025",
        "title": "Enterprise Architecture Foundation with TOGAF 10 Standard",
        "issuer": "Udemy · Instructors: Dr. Christopher Schulz, Tobias Smuda",
        "desc": "Enterprise architecture principles, TOGAF 10 framework, architecture governance, and strategy.",
        "caption": "Enterprise Architecture Foundation with TOGAF 10 Standard — Verified Certificate issued by Udemy (Completed May 2025)",
        "aria": "View TOGAF 10 Certificate in full size",
        "focusAreas": [
          "Enterprise Architecture",
          "TOGAF 10",
          "Architecture Governance",
          "IT Strategy"
        ]
      },
      {
        "badge": "SYSTEMS & IT SUPPORT",
        "date": "NOV 2022",
        "title": "Google IT Support Professional Certificate",
        "issuer": "Google via Coursera",
        "desc": "Troubleshooting, system administration, networking, security fundamentals, and IT infrastructure.",
        "caption": "Google IT Support Professional Certificate — Verified Certificate issued by Google via Coursera (Completed November 2022)",
        "aria": "View Google IT Support Certificate in full size",
        "focusAreas": [
          "Technical Troubleshooting",
          "Networking",
          "System Administration",
          "Cybersecurity Fundamentals"
        ]
      }
    ]
  },
  "experience": {
    "ariaLabel": "Work experience",
    "ruleNo": "03 / PROFESSIONAL JOURNEY",
    "ruleCategory": "ENTERPRISE SOLUTIONS & BI",
    "heading": "WORK <em>EXPERIENCE</em>",
    "period": "JUNE 2025 — AUGUST 2025",
    "role": "IT Business Solutions Intern",
    "company": "PT Pertamina Hulu Rokan",
    "location": "Enterprise Systems · Data Operations & Governance",
    "lead": "Contributed to enterprise business solutions through operational Power BI dashboard development, enterprise reporting support, and technical documentation for internal applications.",
    "tabsAria": "Work experience details",
    "tabs": {
      "responsibilities": "RESPONSIBILITIES",
      "tools": "TOOLS & TECH",
      "learnings": "KEY LEARNINGS"
    },
    "bullets": [
      "<strong>Power BI Dashboard Development:</strong> Developed operational Power BI dashboards to visualize material availability and monitor employee attendance data, supporting leadership decision-making.",
      "<strong>Interactive Attendance Views:</strong> Designed interactive attendance dashboards with daily, weekly, and monthly reporting views.",
      "<strong>Targeted Data Filtering:</strong> Implemented multi-dimensional filters by function, team, and date to streamline operational reporting and trend evaluation.",
      "<strong>Technical Documentation (TKPA):</strong> Prepared standardized technical documentation including <em>Tata Kerja Penggunaan Alat (TKPA)</em> for operational procedures.",
      "<strong>E-Tax Application User Manual:</strong> Developed an end-user manual for the E-Tax web application to guide users in accessing and monitoring processed invoice data.",
      "<strong>Operational Reporting Workflows:</strong> Supported recurring operational reporting using relational database extractions and enterprise system data."
    ],
    "tools": {
      "activelyApplied": "ACTIVELY APPLIED",
      "activelyAppliedAria": "Tools and technologies actively applied",
      "exposure": "PROFESSIONAL EXPOSURE",
      "exposureAria": "Systems encountered through professional exposure",
      "activeTags": [
        "Microsoft Power BI",
        "Databases & SQL",
        "Technical Documentation (TKPA & Manuals)",
        "Enterprise Information Systems"
      ],
      "exposureTags": [
        "MySAP ERP <em>(Exposure)</em>",
        "IT Governance & ISO Standards <em>(Exposure)</em>"
      ]
    },
    "learnings": [
      "<strong>Operational Data Visualization:</strong> Translating operational records into intuitive, decision-ready Power BI reporting interfaces.",
      "<strong>Enterprise Reporting Workflows:</strong> Structuring data collection and recurring review routines across corporate functions.",
      "<strong>Technical Documentation:</strong> Authoring comprehensive TKPA procedures and user manuals bridging system logic with end users.",
      "<strong>Business &amp; Technology Alignment:</strong> Aligning IT business solutions with enterprise operating requirements and team workflows.",
      "<strong>IT Governance &amp; Compliance Awareness:</strong> Understanding regulatory baselines, corporate operating standards, and data governance."
    ],
    "hostCompany": "HOST COMPANY",
    "logoCaption": "PT Pertamina Hulu Rokan — Official Corporate Logo",
    "logoAria": "View PT Pertamina Hulu Rokan logo in full size",
    "gallery": {
      "ariaLabel": "Interactive internship documentation gallery",
      "enlargePreview": "Enlarge Preview ↗",
      "controlsAria": "Gallery controls",
      "prevAria": "Previous photograph",
      "nextAria": "Next photograph",
      "thumbGroupAria": "Select photograph to view",
      "viewFullTemplate": "View {title} in full size",
      "thumbPills": [
        "01 · Featured",
        "02 · Workplace",
        "03 · Milestone"
      ],
      "thumbArias": [
        "Select photo 1: On-Site Internship Documentation",
        "Select photo 2: Professional Collaboration",
        "Select photo 3: Milestone Documentation"
      ],
      "photos": [
        {
          "alt": "Azhara Rahma Effendi during IT Business Solutions Internship at PT Pertamina Hulu Rokan",
          "title": "On-Site Internship Documentation",
          "sub": "IT Business Solutions · PT Pertamina Hulu Rokan (June – August 2025)",
          "caption": "Azhara Rahma Effendi — IT Business Solutions Internship Documentation at PT Pertamina Hulu Rokan (June – August 2025)"
        },
        {
          "alt": "Internship collaboration and workplace engagement at PT Pertamina Hulu Rokan",
          "title": "Professional Collaboration",
          "sub": "Enterprise Workplace Engagement · PT Pertamina Hulu Rokan",
          "caption": "Internship Documentation & Professional Engagement — PT Pertamina Hulu Rokan"
        },
        {
          "alt": "On-site internship milestone documentation at PT Pertamina Hulu Rokan",
          "title": "Milestone Documentation",
          "sub": "On-Site Experience Milestone · PT Pertamina Hulu Rokan",
          "caption": "Internship Field & Office Milestone Documentation — PT Pertamina Hulu Rokan"
        }
      ]
    },
    "dashboard": {
      "kicker": "POWER BI",
      "title": "CONCEPTUAL DASHBOARD SCHEMATIC",
      "badge": "CONCEPT ONLY",
      "badgeAria": "Status: Concept only",
      "desc": "An illustrative employee attendance dashboard concept demonstrating the proposed reporting layout, filtering structure, and visualization approach.",
      "viewBtn": "View Dashboard Schematic",
      "hideBtn": "Hide Dashboard Schematic",
      "previewCaption": "Power BI Conceptual Attendance Dashboard Schematic — Illustrative employee attendance reporting concept demonstrating layout, multi-dimensional filtering, and visualization approach (Conceptual only — Not actual corporate data)",
      "previewAlt": "Power BI Conceptual Attendance Dashboard Schematic",
      "previewAria": "Enlarge Power BI Conceptual Dashboard Schematic in full screen",
      "zoomPill": "Click to Enlarge Fullscreen ↗",
      "disclosure": "<strong>Conceptual illustration only.</strong> Not actual PT Pertamina Hulu Rokan data. All figures and charts are illustrative."
    },
    "projectsCta": "See applied academic projects",
    "disclaimer": "CONCEPTUAL UI SCHEMATIC · NO ACTUAL CORPORATE DATA"
  },
  "projects": {
    "ariaLabel": "Selected work projects",
    "ruleNo": "04 / SELECTED PROJECTS",
    "ruleCategory": "DISCIPLINES · CASE SUMMARIES",
    "title": "WORK <em>PROJECTS</em>",
    "scriptTitle": "WORK <em>PROJECTS</em>",
    "lead": "Five academic and applied projects spanning IT governance, data analytics & BI, software engineering, and business process engineering with UI/UX design.",
    "filterRowAria": "Filter projects by discipline",
    "carouselNavAria": "Projects carousel navigation",
    "prevAria": "Previous project",
    "nextAria": "Next project",
    "viewportAria": "Selected projects showcase",
    "liveAll": "Showing all 5 projects.",
    "liveCountSingle": "Showing {count} project.",
    "liveCountPlural": "Showing {count} projects.",
    "filters": {
      "all": "All Work",
      "governance": "IT Governance",
      "analytics": "Data & BI",
      "engineering": "Software Engineering",
      "systemsUx": "Business Analysis & UX"
    },
    "transparencyNote": "Project cards summarize academic work and collaborative course achievements described in my CV. Artwork visuals are conceptual representations; internal enterprise data is not published.",
    "transparencyNoteHtml": "<strong>Transparency Note:</strong> Project cards summarize academic work and collaborative course achievements described in my CV. Artwork visuals are conceptual representations; internal enterprise data is not published.",
    "viewCaseLink": "View Case Details",
    "artProjectPrefix": "PROJECT",
    "cardAriaTemplate": "Read details about project: {title}",
    "closeModalAria": "Close project details",
    "closeModal": "Close Project Case Study",
    "standardModal": {
      "scopeHeading": "Scope & contributions",
      "academicNoteLabel": "Academic Note:"
    },
    "modalTabs": {
      "tab0": "Overview & Scope",
      "tab1": "Architecture & Methodology",
      "tab2": "Implementation & Systems",
      "tab3": "Assessment & Outcomes",
      "tab4": "Technical Specifications"
    },
    "items": {
      "adigov": {
        "type": "IT GOVERNANCE & COMPLIANCE",
        "title": "ADIGOV — Strategic Governance Assessment Tool",
        "period": "NOV 2025 — JUL 2026",
        "short": "An integrated IT governance assessment tool based on the Adaptive Digital IT Governance framework.",
        "intro": "Final-year project: an integrated IT governance assessment approach designed under the Adaptive Digital IT Governance (ADIGOV) framework, focusing on the GOVERN domain to bridge business strategy and IT oversight.",
        "artSubtitle": "Strategic Assessment Tool",
        "tags": [
          "IT Governance",
          "COBIT 2019",
          "ITIL 4",
          "TOGAF",
          "ISO/IEC 38500",
          "Compliance"
        ],
        "bullets": [
          "Designed structured assessment indicators across three strategic pillars: Strategic Alignment, Digital Value Realization, and Risk & Compliance Oversight.",
          "Mapped governance criteria directly to leading global standards and frameworks: COBIT 2019, ITIL 4, TOGAF 10, and ISO/IEC 38500.",
          "Established an assessment method to evaluate baseline IT governance conditions and generate actionable improvement recommendations aligned with organizational goals."
        ]
      },
      "bi": {
        "type": "DATA ANALYTICS & BUSINESS INTELLIGENCE",
        "title": "Business Intelligence & Process Optimization",
        "period": "MAY 2025",
        "short": "Interactive sales intelligence dashboard connected to a cloud-based MySQL data warehouse for KPI analysis.",
        "intro": "Data Warehousing and Business Intelligence course project integrating cloud-hosted MySQL data storage with Looker Studio for multidimensional sales performance analysis.",
        "artSubtitle": "Looker Studio + MySQL",
        "tags": [
          "Looker Studio",
          "MySQL",
          "Aiven Cloud",
          "Data Warehousing",
          "BI Analytics"
        ],
        "bullets": [
          "Configured a cloud-based MySQL database hosted on Aiven Cloud and established live connectivity with Looker Studio.",
          "Visualized critical business performance KPIs, including annual sales growth, average discount per customer, and sales quantity by product sub-category.",
          "Built interactive dashboard views with dynamic filtering to analyze operational bottlenecks and support data-driven decision-making."
        ]
      },
      "skillhub": {
        "type": "SOFTWARE ENGINEERING",
        "title": "SkillHub — Web-Based Coding Learning Platform",
        "period": "MAR — MAY 2025",
        "short": "Web-based coding learning platform built with Laravel and MySQL, featuring dashboards, quizzes, and automated testing.",
        "intro": "Collaborative final project for a Software Engineering course: a comprehensive web application delivering coding education with student workspaces and course management.",
        "artSubtitle": "Laravel & MySQL Platform",
        "linkLabel": "View GitHub Repository ↗",
        "tags": [
          "Laravel",
          "MySQL",
          "Laravel Dusk",
          "Automated Testing",
          "PHP"
        ],
        "bullets": [
          "Contributed directly to the Student Dashboard and Quiz modules using Laravel and MySQL.",
          "Collaborated on wider platform modules featuring live classes, student subscriptions, article publishing, and automated certificate generation.",
          "Conducted automated UI and functional test suites using Laravel Dusk to validate critical workflows and interface reliability."
        ]
      },
      "transtrack": {
        "type": "IT GOVERNANCE & AUDIT",
        "title": "Transtrack — IT Governance Capability Analysis",
        "period": "MAR — JUN 2024",
        "short": "Capability and governance gap analysis for the BAI11 Manage Project process using COBIT 2019 and PAM.",
        "intro": "IT Governance & Management coursework evaluating enterprise project governance for the Transtrack case study using COBIT 2019 and the Process Assessment Model (PAM).",
        "artSubtitle": "COBIT 2019 Capability Analysis",
        "tags": [
          "COBIT 2019",
          "PAM",
          "BAI11 Manage Project",
          "Gap Analysis",
          "Roadmap"
        ],
        "bullets": [
          "Assessed Transtrack's BAI11 (Manage Project) process capability using COBIT 2019 guidelines and the Process Assessment Model (PAM).",
          "Conducted gap analysis on process documentation, work products, and governance controls to determine current capability levels.",
          "Formulated strategic recommendations and created an improvement roadmap to strengthen enterprise project management and IT governance maturity."
        ]
      },
      "istock": {
        "type": "BUSINESS ANALYSIS & UI/UX DESIGN",
        "title": "iStock — Procurement & Inventory Information System",
        "period": "JAN — SEP 2024",
        "short": "Proposed MR.DIY information system backed by BPMN process redesign, simulation analysis, and high-fidelity Figma prototypes.",
        "intro": "Integrated final project spanning Business Process Engineering, Information Systems Analysis & Design, and User Experience Design for MR.DIY operations.",
        "artSubtitle": "BPMN & Figma Prototype",
        "note": "Academic simulation outcomes (33% lead time, 20% cost reduction); not verified production results.",
        "tags": [
          "BPMN",
          "Process Simulation",
          "Requirements Analysis",
          "UI/UX Design",
          "Figma"
        ],
        "bullets": [
          "Analyzed and redesigned core operational workflows across procurement, inventory, recruitment, and marketing using BPMN process modeling.",
          "Translated enterprise business needs into functional and non-functional requirements, system architecture diagrams, and high-fidelity interactive UI prototypes in Figma.",
          "Conducted process simulation evaluating time, cost, quality, and flexibility improvements.",
          "Academic Simulation Note: Simulation results indicated a 33% reduction in procurement lead time and a 20% reduction in procurement cost (these are academic simulation outcomes, not verified production results)."
        ]
      }
    },
    "caseStudies": {
      "adigov": {
        "scopeNotice": "<strong>Collaborative Capstone Project:</strong> ADIGOV was developed as a final-year academic group project at Telkom University covering three core domains: <strong>GOVERN</strong>, <strong>MANAGE</strong>, and <strong>ADAPT</strong>. My individual contribution focused exclusively on the <strong>GOVERN</strong> domain (bridging enterprise business strategy with IT oversight), while MANAGE and ADAPT were developed by fellow team members.",
        "highlightsKicker": "PERSONAL SCOPE",
        "highlightsTitle": "MY CORE CONTRIBUTIONS",
        "highlights": [
          {
            "title": "GOVERN Domain Architecture",
            "sub": "Strategic Alignment, Value & Risk indicators"
          },
          {
            "title": "Assessment Worksheet Instrument",
            "sub": "Spreadsheet scoring & gap analysis modeling"
          },
          {
            "title": "Methodological Validation",
            "sub": "Usability evaluation & field testing"
          }
        ],
        "tabsAria": "ADIGOV Case Study Sections",
        "tabs": [
          "PROJECT OVERVIEW",
          "MY CONTRIBUTIONS",
          "EVALUATION & TOOLS",
          "KEY LEARNINGS"
        ],
        "overview": {
          "bgTitle": "Project Background",
          "bgText": "A spreadsheet-based IT governance assessment tool developed as part of the Adaptive Digital IT Governance (ADIGOV) final-year capstone project at Telkom University. The tool operationalizes complex enterprise governance standards into structured, measurable evaluation indicators.",
          "ctxTitle": "Academic Research Context",
          "ctxText": "Conducted as final-year research bridging academic governance theory with public-sector organizational assessment. The framework aims to establish consistent baseline governance maturity while maintaining strategic alignment with enterprise goals.",
          "objTitle": "Verified Project Objectives",
          "objectives": [
            "<strong>Formulate Assessment Pillars:</strong> Develop structured evaluation criteria across three core strategic dimensions: <em>Strategic Alignment</em>, <em>Digital Value Realization</em>, and <em>Risk &amp; Compliance Oversight</em>.",
            "<strong>Operationalize Global Frameworks:</strong> Map and integrate industry governance standards (COBIT 2019, ITIL 4, TOGAF 10, ISO/IEC 38500) into actionable assessment worksheets.",
            "<strong>Bridge Strategy with Technical Controls:</strong> Enable decision-makers to evaluate baseline maturity, recognize governance deficits, and prioritize evidence-based remediation roadmaps."
          ],
          "fwTitle": "Governance Frameworks & Global Standards",
          "frameworks": [
            {
              "name": "COBIT 2019",
              "desc": "Governance objectives, enterprise goals alignment, and process evaluation principles."
            },
            {
              "name": "ITIL 4",
              "desc": "Service Value System, continual improvement, and stakeholder value co-creation."
            },
            {
              "name": "TOGAF 10",
              "desc": "Enterprise architecture governance and business-IT strategic alignment principles."
            },
            {
              "name": "ISO/IEC 38500",
              "desc": "Corporate governance of IT: Evaluate, Direct, and Monitor model."
            }
          ]
        },
        "contributions": {
          "intro": "Direct individual contributions focused strictly on the <strong>GOVERN</strong> domain (MANAGE and ADAPT domains were developed by other team members):",
          "cards": [
            {
              "badge": "DOMAIN LEADERSHIP",
              "title": "GOVERN Domain Instrument Design",
              "desc": "Architected and developed the spreadsheet-based assessment instrument focusing specifically on the GOVERN domain to evaluate how organizations govern IT strategy, realize digital value, and enforce compliance oversight."
            },
            {
              "badge": "CRITERIA FORMULATION",
              "title": "Strategic Indicator Development",
              "desc": "Formulated measurable assessment indicators for Strategic Alignment, Digital Value Realization, and Risk & Compliance Oversight, establishing clear evaluation metrics and scoring rules."
            },
            {
              "badge": "FRAMEWORK SYNTHESIS",
              "title": "International Standards Mapping",
              "desc": "Mapped governance evaluation criteria directly to COBIT 2019, ITIL 4, TOGAF 10, and ISO/IEC 38500, ensuring theoretical validity and international benchmark alignment."
            },
            {
              "badge": "EVIDENCE MODELING",
              "title": "Assessment & Validation Worksheet Engineering",
              "desc": "Created the spreadsheet evaluation templates and validation models supporting consistent evidence logging, gap analysis, and instrument feedback aggregation."
            }
          ]
        },
        "eval": {
          "delivKicker": "DELIVERABLES",
          "delivTitle": "PROJECT DELIVERABLES",
          "delivSubtitle": "Assessment Tools & Validation Documentation",
          "doc1Badge": "ASSESSMENT TEMPLATE",
          "doc1Title": "Governance Assessment Template",
          "doc1Desc": "Spreadsheet-based governance assessment worksheet developed for the ADIGOV project.",
          "doc1Btn": "View Assessment Template",
          "doc1Aria": "View Governance Assessment Template in Google Sheets (opens in new tab)",
          "doc2Badge": "VALIDATION TEMPLATE",
          "doc2Title": "Assessment Validation Template",
          "doc2Desc": "Spreadsheet template associated with the validation of ADIGOV governance assessment results.",
          "doc2Note": "Academic research validation worksheet. References Diskominfo Jawa Barat study context; not an officially endorsed enterprise assessment.",
          "doc2Btn": "View Validation Template",
          "doc2Aria": "View Assessment Validation Template in Google Sheets (opens in new tab)",
          "metricsKicker": "EVALUATION METRICS",
          "metricsDomainTag": "GOVERN DOMAIN ONLY",
          "metricsTitle": "ADIGOV — GOVERN Domain Evaluation",
          "metricsSubtitle": "Assessment Instrument Usability Feedback",
          "kpi1Label": "RESPONDENTS",
          "kpi1Sub": "Anonymized evaluators",
          "kpi2Label": "EVALUATION CRITERIA",
          "kpi2Sub": "Usability dimensions",
          "kpi3Label": "AVERAGE RATING",
          "kpi3Sub": "Overall GOVERN feedback",
          "chartAria": "GOVERN domain assessment usability feedback chart",
          "chartMaxLabel": "4.0 (Max)",
          "feedback": [
            {
              "criterion": "Clarity & Understandability",
              "note": "Feedback breakdown: 1× rating of 3, 1× rating of 4 (Scale 1–4)",
              "aria": "Clarity & Understandability: 3.50 out of 4.00. Rating distribution: one 3, one 4."
            },
            {
              "criterion": "Practicality & Ease of Use",
              "note": "Feedback breakdown: 1× rating of 3, 1× rating of 4 (Scale 1–4)",
              "aria": "Practicality & Ease of Use: 3.50 out of 4.00. Rating distribution: one 3, one 4."
            },
            {
              "criterion": "Perceived Usefulness",
              "note": "Feedback breakdown: 1× rating of 3, 1× rating of 4 (Scale 1–4)",
              "aria": "Perceived Usefulness: 3.50 out of 4.00. Rating distribution: one 3, one 4."
            }
          ],
          "explanatoryNote": "<strong>Explanatory Note:</strong> Results represent anonymized descriptive feedback from two respondents evaluating the clarity, practicality, and perceived usefulness of the GOVERN assessment instrument.",
          "disclaimer": "<strong>Methodological Disclaimer:</strong> These results describe instrument evaluation feedback and do not represent organizational IT governance maturity or performance.",
          "photoKicker": "ON-SITE DOCUMENTATION",
          "photoTitle": "On-Site Assessment Documentation",
          "photoSubtitle": "ADIGOV GOVERN Domain Assessment — Diskominfo Jawa Barat",
          "photoCaption": "ADIGOV GOVERN Domain Assessment — Diskominfo Jawa Barat",
          "photoAlt": "ADIGOV GOVERN domain assessment session and documentation review at Diskominfo Jawa Barat",
          "photoAria": "Enlarge On-Site Assessment Documentation photograph in full screen",
          "photoZoomPill": "Click to Enlarge Fullscreen ↗",
          "photoDesc": "Field assessment and indicator review session for the ADIGOV GOVERN domain conducted at Diskominfo Jawa Barat.",
          "photoDisclaimer": "(Academic study context; does not imply official endorsement by the host organization)."
        },
        "learnings": {
          "heading": "Key Project Learnings",
          "items": [
            {
              "title": "Deconstructing Complex Governance Standards",
              "desc": "Learned to deconstruct theoretical governance frameworks (COBIT, ITIL, TOGAF, ISO/IEC 38500) into practical, measurable assessment indicators tailored for real-world enterprise evaluation."
            },
            {
              "title": "Strategic Alignment & Value Realization",
              "desc": "Deepened practical understanding of aligning operational IT capabilities with executive governance priorities, digital investment oversight, and regulatory compliance."
            },
            {
              "title": "Methodological Validation & Practical Rigor",
              "desc": "Gained hands-on experience in assessment instrument validation, evaluating indicator clarity and usability with field evaluators while maintaining strict distinction between academic study instruments and official organizational endorsements."
            }
          ]
        }
      },
      "bi": {
        "scopeNotice": "<strong>Academic Group Project:</strong> Collaborative coursework developed for <strong>Data Warehousing &amp; Business Intelligence</strong> at Telkom University, focused on relational data modeling, cloud MySQL database hosting on Aiven Cloud, and executive sales KPI dashboard visualization in <strong>Google Looker Studio</strong>.",
        "highlightsKicker": "PERSONAL SCOPE",
        "highlightsTitle": "MY CORE CONTRIBUTIONS",
        "highlights": [
          {
            "title": "Cloud Database Architecture",
            "sub": "MySQL on Aiven Cloud & live connectivity"
          },
          {
            "title": "Executive KPI Modeling",
            "sub": "Sales growth, discount & sub-category metrics"
          },
          {
            "title": "Looker Studio Dashboard",
            "sub": "Interactive filtering & multi-dimensional views"
          }
        ],
        "tabsAria": "Business Intelligence Case Study Sections",
        "tabs": [
          "PROJECT OVERVIEW",
          "MY CONTRIBUTIONS",
          "DASHBOARD & TECH",
          "DEVELOPMENT & LEARNINGS"
        ],
        "overview": {
          "ctxTitle": "Academic Project Context",
          "ctxText": "Final project coursework developed for the <strong>Data Warehousing &amp; Business Intelligence</strong> course (May 2025) in Information Systems at Telkom University, demonstrating end-to-end cloud data pipeline engineering and executive reporting.",
          "probTitle": "Business Problem & Scope",
          "probText": "Multi-regional commercial operations face challenges monitoring disaggregated sales trends, product profitability, and customer discounting patterns. The project addressed the need for consolidated operational metrics to identify sales bottlenecks and support data-driven decision-making.",
          "objTitle": "Verified Project Objectives",
          "objectives": [
            "<strong>Cloud Database Infrastructure:</strong> Structure a normalized relational sales schema and host it on an Aiven Cloud MySQL managed instance.",
            "<strong>Live Reporting Pipeline:</strong> Establish secure, real-time connectivity between the cloud MySQL database and Google Looker Studio.",
            "<strong>Executive Performance Metrics:</strong> Design and visualize critical commercial KPIs, including annual sales velocity, discount rates, and category distribution.",
            "<strong>Multi-Dimensional Filtering:</strong> Implement dynamic dimension filters (date ranges, geographic location, product lines) to empower rapid drill-down analysis."
          ]
        },
        "contributions": {
          "intro": "Direct personal responsibilities within the collaborative business intelligence team:",
          "cards": [
            {
              "badge": "DATA ENGINEERING",
              "title": "Cloud MySQL Database Configuration",
              "desc": "Configured the managed MySQL database instance hosted on Aiven Cloud, managing relational tables and establishing secure live database connectivity with Google Looker Studio."
            },
            {
              "badge": "KPI MODELING",
              "title": "Executive Performance Metric Design",
              "desc": "Formulated SQL aggregation queries and calculated metrics to visualize annual sales growth, average customer discount rates, and sales quantity by product sub-category."
            },
            {
              "badge": "VISUALIZATION & UX",
              "title": "Interactive Dashboard Development",
              "desc": "Authored interactive dashboard layouts in Google Looker Studio with dynamic dimension filters (date, region, product category) to analyze operational bottlenecks and support data-driven decision-making."
            }
          ]
        },
        "dashboard": {
          "kicker": "DASHBOARD SHOWCASE",
          "title": "SALES PERFORMANCE DASHBOARD",
          "subtitle": "Business Intelligence & Data Visualization",
          "caption": "Sales Performance Dashboard — Academic Business Intelligence project originally developed with Google Looker Studio and cloud MySQL",
          "alt": "Sales Performance Dashboard developed with Google Looker Studio showing sales KPIs, product filters, and sub-category performance visualizations",
          "aria": "Enlarge Sales Performance Dashboard in full screen",
          "zoomPill": "Click to Enlarge Fullscreen ↗",
          "pills": [
            "Google Looker Studio",
            "MySQL",
            "Cloud Data Warehouse",
            "Executive KPI Reporting"
          ],
          "desc": "A visual reconstruction of an academic Sales Performance Dashboard originally developed using Google Looker Studio. The dashboard design includes date, location, and product filters, sales performance indicators, and sub-category sales visualizations.",
          "disclosure": "<strong>Reconstruction Disclosure:</strong> Portfolio illustration reconstructed from an academic project demonstration. The original live dashboard and database are no longer available.",
          "enlargeBtn": "Enlarge Fullscreen Preview",
          "enlargeAria": "Enlarge Sales Performance Dashboard in full screen preview",
          "toolsTitle": "Tools & Technologies Employed",
          "tools": [
            {
              "name": "Google Looker Studio",
              "role": "Dashboard authoring, interactive filtering, scorecard formatting & visualization design."
            },
            {
              "name": "MySQL (Aiven Cloud)",
              "role": "Cloud-hosted relational database instance, schema management & live reporting connection."
            },
            {
              "name": "SQL Data Aggregation",
              "role": "Query formulation, transactional aggregation, and dimensional data preparation."
            },
            {
              "name": "Executive KPI Design",
              "role": "KPI scorecards, time-series growth tracking, and sub-category sales distribution charts."
            }
          ]
        },
        "learnings": [
          {
            "title": "Cloud BI Connectivity & Infrastructure",
            "desc": "Gained hands-on competency establishing reliable live reporting pipelines between cloud database engines (Aiven MySQL) and business intelligence visualization platforms."
          },
          {
            "title": "Executive KPI Operationalization",
            "desc": "Learned to translate raw relational records into structured, high-level business indicators that highlight commercial performance patterns and operational bottlenecks."
          },
          {
            "title": "Visual Hierarchy & Ergonomics",
            "desc": "Developed an appreciation for executive dashboard layout, intuitive filter placement, and maintaining visual clarity to support rapid decision-making."
          },
          {
            "title": "Collaborative Analytical Workflows",
            "desc": "Collaborated effectively across team members to coordinate database schema definitions with dashboard requirements, ensuring cohesive analytical deliverables."
          }
        ]
      },
      "istock": {
        "modalTitle": "iStock — Procurement & Inventory Information System for MR.DIY",
        "leadIntro": "Integrated academic project spanning Business Process Engineering, Information Systems Analysis & Design, and User Experience Design, focused on operational workflow redesign and high-fidelity prototype modeling for MR.DIY.",
        "scopeNotice": "<strong>Integrated Academic Project:</strong> Coursework bridging Business Process Engineering, IS Analysis &amp; Design, and UX Design at Telkom University. Evaluated operational workflows and structured a proposed procurement and inventory management system for <strong>MR.DIY</strong>.",
        "highlightsKicker": "PERSONAL SCOPE",
        "highlightsTitle": "MY CORE CONTRIBUTIONS",
        "highlights": [
          {
            "title": "BPMN Process Modeling",
            "sub": "As-is & to-be workflow redesign in Bizagi"
          },
          {
            "title": "Process Simulation & CQTF",
            "sub": "-33% lead time & -20% cost in simulation"
          },
          {
            "title": "Requirements & UI/UX Prototyping",
            "sub": "System specs & interactive Figma prototypes"
          }
        ],
        "tabsAria": "iStock Case Study Sections",
        "tabs": [
          "PROJECT OVERVIEW",
          "MY CONTRIBUTIONS",
          "PROCESS & DESIGN",
          "KEY LEARNINGS"
        ],
        "overview": {
          "ctxTitle": "Academic Project Context",
          "ctxText": "Integrated final coursework uniting three core disciplines—<strong>Business Process Engineering</strong>, <strong>Information Systems Analysis &amp; Design</strong>, and <strong>User Experience Design</strong> (January – September 2024) at Telkom University.",
          "entTitle": "Enterprise Context: MR.DIY",
          "entText": "Analyzed retail operational processes at MR.DIY, investigating existing procedural handovers between retail branch stores, regional warehouses, and procurement teams to define a unified management system named <strong>iStock</strong>.",
          "objTitle": "Verified Project Objectives",
          "objectives": [
            "<strong>Identify Operational Bottlenecks:</strong> Examine procedural delays and inventory visibility gaps across procurement, inventory, recruitment, and marketing workflows.",
            "<strong>Model &amp; Optimize Workflows:</strong> Redesign as-is business processes into standardized to-be workflows using BPMN 2.0 notation in Bizagi Modeler.",
            "<strong>Validate via Simulation:</strong> Quantify prospective improvements using discrete-event simulation under Cost, Quality, Time, and Flexibility (CQTF) criteria.",
            "<strong>Engineer System Specifications:</strong> Translate optimized business flows into functional &amp; non-functional requirements, use cases, and system architecture diagrams.",
            "<strong>Design Interactive UI Prototypes:</strong> Create user-centered wireframes in Miro and high-fidelity interactive prototypes in Figma for store and warehouse personnel."
          ]
        },
        "contributions": {
          "intro": "Direct personal responsibilities within the Business Analysis and UI/UX pipeline:",
          "cards": [
            {
              "badge": "PROCESS MODELING & REDESIGN",
              "title": "BPMN Workflow Analysis & Optimization",
              "desc": "Analyzed and redesigned core operational workflows across procurement, inventory, recruitment, and marketing using standard BPMN notation in Bizagi Modeler to eliminate procedural handoff delays and operational bottlenecks."
            },
            {
              "badge": "PROCESS SIMULATION",
              "title": "CQTF Simulation & Performance Modeling",
              "desc": "Conducted discrete-event process simulations in Bizagi Modeler using Cost, Quality, Time, and Flexibility (CQTF) parameters, validating modeled reductions of 33% in procurement lead time and 20% in process operating cost."
            },
            {
              "badge": "REQUIREMENTS & SYSTEMS ANALYSIS",
              "title": "Requirements Engineering & System Diagrams",
              "desc": "Translated operational business needs into formal functional and non-functional specifications, structured use case models, and system workflow diagrams for the proposed iStock information system."
            },
            {
              "badge": "USER EXPERIENCE DESIGN",
              "title": "UI/UX Prototyping & User Journey Mapping",
              "desc": "Applied user journey mapping, information architecture, and user-centered design principles to build wireframes in Miro and interactive, high-fidelity UI prototypes in Figma for store and warehouse staff."
            }
          ]
        },
        "process": {
          "cards": [
            {
              "title": "Process Modeling",
              "lead": "BPMN 2.0 & Bizagi Modeler",
              "desc": "Mapped as-is and to-be swimlane processes across store branches, central warehouses, and procurement departments, establishing standardized handoff points and approval gateways."
            },
            {
              "title": "Process Simulation",
              "lead": "CQTF Simulation Analysis",
              "desc": "Modeled operational throughput, queue delays, and activity expenses in Bizagi Modeler under Cost, Quality, Time, and Flexibility criteria to objectively validate redesigned processes."
            },
            {
              "title": "Requirements Engineering",
              "lead": "System Specifications & Use Cases",
              "desc": "Authored functional & non-functional requirements, use case specifications, and data flow models linking operational retail processes to system software capabilities."
            },
            {
              "title": "UI/UX Prototyping",
              "lead": "Figma & Miro Prototypes",
              "desc": "Created user journey maps, low-fidelity wireframes in Miro, and high-fidelity component-driven interactive prototypes in Figma optimized for rapid warehouse and retail store data entry."
            }
          ],
          "simHeading": "Process Simulation Outcomes (Bizagi Modeler)",
          "metrics": [
            {
              "label": "PROCUREMENT LEAD TIME",
              "val": "-33%",
              "sub": "Simulation model reduction"
            },
            {
              "label": "PROCUREMENT PROCESS COST",
              "val": "-20%",
              "sub": "Simulation model reduction"
            },
            {
              "label": "PROCESS SCOPE",
              "val": "4 Flows",
              "sub": "Procurement, inventory, recruitment, marketing"
            }
          ],
          "disclosure": "<strong>Academic Simulation Note:</strong> These figures (-33% lead time and -20% cost) represent theoretical academic simulation outcomes modeled in Bizagi Modeler, not commercial production telemetry at MR.DIY."
        },
        "learnings": [
          {
            "title": "Bridging Business Analysis with UX Design",
            "desc": "Mastered the connection between business process modeling (BPMN) and user interface design (Figma), ensuring that every screen and input field maps directly to an underlying operational process task."
          },
          {
            "title": "Objective Process Simulation & Validation",
            "desc": "Learned to leverage discrete-event simulation in Bizagi Modeler and CQTF frameworks to provide quantitative, data-driven justification for workflow redesigns prior to software engineering investment."
          },
          {
            "title": "Requirements Precision & Traceability",
            "desc": "Developed the capability to translate unstructured retail operational challenges into clear, verifiable functional and non-functional requirements bridging business stakeholders with technical development teams."
          },
          {
            "title": "User-Centered Design in High-Velocity Environments",
            "desc": "Deepened user journey mapping and usability concepts through the UI/UX Design study group and coursework, optimizing interface ergonomics for rapid data entry and inventory management accuracy."
          }
        ]
      },
      "skillhub": {
        "scopeNotice": "<strong>Collaborative Academic Project:</strong> Developed as a software engineering group project at Telkom University. My direct contributions focused on the <strong>Student Dashboard</strong>, <strong>Quiz Module</strong>, and <strong>Automated Testing with Laravel Dusk</strong>, alongside wider team features including live classes, subscriptions, articles, and certificate generation.",
        "highlightsKicker": "PERSONAL SCOPE",
        "highlightsTitle": "MY CORE CONTRIBUTIONS",
        "highlights": [
          {
            "title": "Student Dashboard",
            "sub": "Workspace interface & progress views"
          },
          {
            "title": "Quiz Module",
            "sub": "Interactive knowledge check assessments"
          },
          {
            "title": "Automated Testing",
            "sub": "Laravel Dusk UI & functional suites"
          }
        ],
        "tabsAria": "SkillHub Case Study Sections",
        "tabs": [
          "PROJECT OVERVIEW",
          "MY CONTRIBUTIONS",
          "TECHNOLOGY STACK",
          "DEVELOPMENT & TESTING"
        ],
        "overview": {
          "ctxTitle": "Academic Project Context",
          "ctxText": "Developed as a collaborative final project for the Software Engineering course (March – May 2025) at Telkom University. The project tasked student teams with designing, building, and testing a multi-featured educational web application.",
          "purposeTitle": "Platform Purpose & Objectives",
          "purposeText": "SkillHub was engineered to deliver coding education through structured learning workspaces, interactive knowledge assessments, and centralized course management. The platform unites student learning journeys with administrative course oversight.",
          "scopeTitle": "Full Platform Scope",
          "scopeText": "The complete team platform incorporates student workspace dashboards, interactive quizzes, live class sessions, subscription management, article publishing, and automated certificate generation upon course completion."
        },
        "contributions": {
          "intro": "Direct personal responsibilities within the collaborative engineering team:",
          "cards": [
            {
              "badge": "CORE FEATURE",
              "title": "Student Dashboard Module",
              "desc": "Contributed directly to the architecture and implementation of the Student Dashboard using Laravel and MySQL, providing learners with a clear workspace to access registered courses, track educational milestones, and navigate platform modules."
            },
            {
              "badge": "CORE FEATURE",
              "title": "Quiz & Assessment Module",
              "desc": "Developed the interactive Quiz module using Laravel and MySQL, enabling students to participate in modular coding assessments, evaluate comprehension, and record evaluation outcomes."
            },
            {
              "badge": "QUALITY ASSURANCE",
              "title": "Automated UI & Functional Testing",
              "desc": "Authored and executed automated UI and functional test suites using Laravel Dusk to systematically validate critical user workflows, form inputs, and interface reliability across the application."
            }
          ],
          "distinction": "<strong>Scope Distinction:</strong> Broader platform modules—including live streaming integration, subscription payment processing, article CMS, and certificate PDF generation—were developed by fellow team members."
        },
        "tech": {
          "intro": "Core technologies organized strictly by architectural purpose as verified in the project repository and CV:",
          "backendTitle": "Backend Development",
          "laravelDesc": "PHP Web Framework",
          "phpDesc": "Server-Side Language",
          "dbTitle": "Database",
          "mysqlDesc": "Relational Database Management",
          "testingTitle": "Testing",
          "duskDesc": "Browser Automation & UI Testing"
        },
        "dev": [
          {
            "title": "Engineering & Implementation Workflow",
            "desc": "Implemented using Laravel's Model-View-Controller (MVC) pattern and MySQL relational database tables. Developed back-end controller logic, data models, and view templates supporting student dashboard navigation and quiz execution."
          },
          {
            "title": "Automated UI & Functional Testing",
            "desc": "Conducted end-to-end automated testing with Laravel Dusk. Browser-level test scripts validated critical user paths—including user authentication, dashboard data loading, quiz navigation, and response submission—ensuring interface stability and preventing functional regressions."
          },
          {
            "title": "Collaborative Version Control",
            "desc": "Collaborated within a team Git workflow hosted on GitHub, participating in branch management, code review, and continuous testing to coordinate module development across team members."
          }
        ],
        "repoBtn": "View GitHub Repository",
        "repoAria": "View SkillHub GitHub Repository (opens in new tab)"
      },
      "transtrack": {
        "scopeNotice": "<strong>Academic IT Governance Case Study:</strong> Final coursework project for the <strong>IT Governance &amp; Management</strong> course at Telkom University. Evaluated enterprise project governance capability for the <strong>Transtrack</strong> case study using the <strong>COBIT 2019</strong> framework and the <strong>Process Assessment Model (PAM)</strong> for process <strong>BAI11 (Manage Project)</strong>.",
        "highlightsKicker": "ASSESSMENT SCOPE",
        "highlightsTitle": "CORE GOVERNANCE EVALUATION",
        "highlights": [
          {
            "title": "COBIT 2019 & PAM",
            "sub": "BAI11 Manage Project capability assessment"
          },
          {
            "title": "Documentation & Gap Analysis",
            "sub": "Evidence review & governance practice gaps"
          },
          {
            "title": "Improvement Roadmap",
            "sub": "Strategic recommendations for IT maturity"
          }
        ],
        "tabsAria": "Transtrack Case Study Sections",
        "tabs": [
          "PROJECT OVERVIEW",
          "MY CONTRIBUTIONS",
          "FRAMEWORK & METHODOLOGY",
          "KEY LEARNINGS"
        ],
        "overview": {
          "ctxTitle": "Academic Project Context",
          "ctxText": "Conducted as final coursework for the <strong>IT Governance &amp; Management</strong> curriculum (March – June 2024) in the Information Systems department at Telkom University. The project tasked student analysts with conducting a rigorous IT capability assessment on enterprise case studies.",
          "focusTitle": "Case Study Focus: Transtrack",
          "focusText": "Transtrack provided the empirical context for assessing enterprise IT project management practices. The evaluation centered on how project initiatives are governed, authorized, monitored, and documented against recognized international standards.",
          "objTitle": "Verified Project Objectives",
          "objectives": [
            "<strong>Assess Process Capability:</strong> Benchmark Transtrack's project management capability using the COBIT 2019 framework and the Process Assessment Model (PAM).",
            "<strong>Target BAI11 Governance Domain:</strong> Specifically evaluate process <em>BAI11 (Manage Programs and Projects / Manage Project)</em> across practice execution and work products.",
            "<strong>Conduct Evidence Gap Analysis:</strong> Analyze process documentation to identify discrepancies between operational practices and target governance criteria.",
            "<strong>Formulate Improvement Roadmap:</strong> Develop prioritized recommendations and an actionable roadmap to elevate IT governance and project management practices."
          ]
        },
        "contributions": {
          "intro": "Direct personal responsibilities within the IT governance assessment project:",
          "cards": [
            {
              "badge": "CORE EVALUATION",
              "title": "BAI11 Process Capability Assessment",
              "desc": "Assessed Transtrack's <strong>BAI11 (Manage Project)</strong> process capability using COBIT 2019 guidelines and the Process Assessment Model (PAM), evaluating process execution, management practices, and work product completeness."
            },
            {
              "badge": "ANALYSIS & EVIDENCE",
              "title": "Process Documentation & Artifact Review",
              "desc": "Examined operational records, project documentation, and management artifacts to assess procedural compliance and identify concrete gaps between existing practices and standard governance criteria."
            },
            {
              "badge": "STRATEGIC PLANNING",
              "title": "Improvement Roadmap & Recommendations",
              "desc": "Synthesized findings into an actionable improvement roadmap, formulating phased recommendations to strengthen governance controls, process standardization, and enterprise project management maturity."
            }
          ]
        },
        "framework": [
          {
            "title": "IT Governance Framework",
            "lead": "COBIT 2019 (ISACA)",
            "desc": "Utilized the globally recognized COBIT 2019 framework for information and technology governance. Specifically focused on the <strong>Build, Acquire, and Implement (BAI)</strong> domain, analyzing process <strong>BAI11 — Manage Programs and Projects (Manage Project)</strong>."
          },
          {
            "title": "Assessment Approach",
            "lead": "Process Assessment Model (PAM)",
            "desc": "Applied Process Assessment Model (PAM) guidelines based on ISO/IEC standards to systematically examine process activities, work product evidence, and capability level indicators."
          },
          {
            "title": "Analysis Methodology",
            "lead": "Documentation & Gap Analysis",
            "desc": "Compared documented operational workflows and management artifacts against COBIT 2019 baseline requirements to identify capability deficits and risk areas."
          },
          {
            "title": "Tools & References",
            "lead": "Evaluation Tooling",
            "desc": "COBIT 2019 Governance and Management Objectives publications, Process Assessment Model worksheets, and structured gap analysis matrix templates."
          }
        ],
        "learnings": [
          {
            "title": "Operationalizing Governance Frameworks",
            "desc": "Gained hands-on experience translating COBIT 2019 guidance into structured, measurable evaluation criteria for enterprise project management environments."
          },
          {
            "title": "Evidence-Based Assessment Rigor",
            "desc": "Developed competency in assessing organizational documentation, distinguishing between informal project practices and auditable, governed work products."
          },
          {
            "title": "Translating Gaps into Strategic Roadmaps",
            "desc": "Learned to formulate phased, practical improvement roadmaps that align technical project governance recommendations with organizational capabilities."
          },
          {
            "title": "Foundation for Advanced IT Governance Work",
            "desc": "Established core capability assessment methodologies that directly informed subsequent research and development in the <strong>ADIGOV</strong> strategic governance assessment framework."
          }
        ]
      }
    }
  },
  "organizations": {
    "ariaLabel": "Organizational experience and leadership",
    "ruleNo": "06 / LEADERSHIP & ENGAGEMENT",
    "ruleCategory": "ORGANIZATIONAL EXPERIENCE",
    "heading": "ORGANIZATIONAL <em>EXPERIENCE</em>",
    "lead": "Leadership, Collaboration & Academic Engagement",
    "filterBarAria": "Filter organizational experience by category",
    "filterRowAria": "Organizational experience categories",
    "carouselNavAria": "Organizational experience carousel navigation",
    "prevAria": "Previous experience",
    "nextAria": "Next experience",
    "viewportAria": "Organizational experience showcase",
    "liveAll": "Showing all 6 organizational experiences.",
    "liveCountSingle": "Showing {count} organizational experience.",
    "liveCountPlural": "Showing {count} organizational experiences.",
    "closeModalAria": "Close organization details",
    "filters": {
      "all": "All Experiences",
      "leadership": "Leadership",
      "academicResearch": "Academic & Research",
      "eventsCommittees": "Events & Committees"
    },
    "exploreBtn": "Explore Experience",
    "photos": "Photos",
    "certificate": "Certificate",
    "photosAndCert": "Photos + Certificate",
    "competencies": {
      "ariaLabel": "Professional competencies developed",
      "label": "COMPETENCIES DEVELOPED",
      "items": [
        "Leadership & Ownership",
        "Cross-functional Collaboration",
        "Communication",
        "Analytical Thinking"
      ]
    },
    "modalTabs": {
      "overview": "Overview & Scope",
      "contributions": "Contributions & Skills",
      "documentation": "Documentation",
      "documentationCert": "Documentation & Certificate"
    },
    "modalHeadings": {
      "verifiedCv": "Verified CV Record",
      "myContributions": "MY CORE CONTRIBUTIONS",
      "focus": "Focus",
      "focusRoles": {
        "Leadership": "Leadership Focus",
        "Study Group": "Study Group Focus",
        "Study Club": "Study Club Focus",
        "Committee": "Committee Focus",
        "Design": "Design Focus",
        "Research": "Research Focus"
      },
      "contextMandate": "Organizational Context & Mandate:",
      "coreResponsibilities": "Core Responsibilities",
      "appliedCompetencies": "Applied Competencies",
      "keyIndividualContributions": "Key Individual Contributions",
      "detailedContributions": "Detailed Contributions & Initiatives",
      "outcomesImpact": "Verified Outcomes & Impact",
      "toolsPlatforms": "Methodologies & Tools Utilized",
      "activityDocTitle": "Activity Photographic Documentation",
      "labDocTitle": "Laboratory Activity Documentation",
      "eventDocTitle": "Event Photographic Documentation",
      "photoCounterTemplate": "Photo {current} of {total}",
      "clickExpand": "Click to expand ↗",
      "clickExpandCert": "Click to expand certificate ↗",
      "clickPhotoTitle": "Click to view high-resolution photo in lightbox",
      "clickCertTitle": "Click to open official certificate in lightbox",
      "prevPhotoAria": "Previous photo",
      "nextPhotoAria": "Next photo",
      "thumbStripAria": "Photo thumbnails",
      "viewPhotoAriaTemplate": "View photo {index}: {title}",
      "verifiedCertHeading": "Verified Certificate of Completion / Appointment",
      "verifiedCredential": "Verified Credential",
      "tablistAriaTemplate": "{title} details tabs",
      "sourceNote": "Source: Azhara Rahma Effendi's verified Academic & Professional Curriculum Vitae (CV) records.",
      "closeDetails": "Close Details"
    },
    "cards": {
      "hmsi": {
        "roleType": "Leadership Role",
        "period": "FEB — DEC 2025",
        "role": "Coordinator, Academic, Research & Technology",
        "entity": "HMSI Telkom University",
        "desc": "Directed departmental academic support initiatives, technical skill seminars, and student research development cohorts in structured collaboration with Information Systems faculty leadership.",
        "tags": [
          "Academic Leadership",
          "Technical Workshops",
          "Faculty Liaison"
        ],
        "mediaCount": "4 Photos Available",
        "mediaTitle": "4 activity photos available",
        "exploreAria": "Explore HMSI experience details"
      },
      "sag": {
        "roleType": "Research Study Group",
        "period": "MAY 2024",
        "role": "Business Process Study Group",
        "entity": "SAG Laboratory — Telkom University",
        "desc": "Applied BPM principles and Bizagi Modeler to model, simulate, and optimize institutional workflows and enterprise processes.",
        "tags": [
          "BPMN Modeling",
          "Bizagi",
          "Process Simulation"
        ],
        "mediaCount": "",
        "mediaTitle": "",
        "exploreAria": "Explore SAG Laboratory experience details"
      },
      "esd": {
        "roleType": "Design Study Group",
        "period": "JAN — SEP 2024",
        "role": "UI/UX Design Study Group",
        "entity": "ESD Laboratory — Telkom University",
        "desc": "Conducted human-centered design research, user journey mapping, wireframing, and interactive prototyping using Figma and Miro.",
        "tags": [
          "Figma Prototyping",
          "Miro",
          "User Journeys"
        ],
        "mediaCount": "2 Photos + Certificate",
        "mediaTitle": "2 activity photos and official certificate available",
        "exploreAria": "Explore ESD Laboratory experience details"
      },
      "search": {
        "roleType": "Academic Society",
        "period": "NOV 2023 — SEP 2024",
        "role": "Essay Club Study Member",
        "entity": "SEARCH Telkom University",
        "desc": "Participated in collaborative peer-review sessions and structured essay development to refine academic argumentation and writing.",
        "tags": [
          "Peer Review",
          "Academic Writing",
          "Critical Analysis"
        ],
        "mediaCount": "",
        "mediaTitle": "",
        "exploreAria": "Explore SEARCH experience details"
      },
      "eaLecture": {
        "roleType": "Event Committee",
        "period": "SEP 2024",
        "role": "Publication, Decoration & Documentation",
        "entity": "Enterprise Architecture Public Lecture — Telkom University",
        "desc": "Designed official promotional visual media and attendee certificates, managing event photography and digital publishing.",
        "tags": [
          "Visual Media",
          "Event Documentation",
          "Publishing"
        ],
        "mediaCount": "1 Photo + 1 Certificate",
        "mediaTitle": "1 activity photo and 1 certificate available",
        "exploreAria": "Explore Enterprise Architecture Lecture experience details"
      },
      "jbc": {
        "roleType": "National Competition",
        "period": "JUL — OCT 2023",
        "role": "Fundraising Division",
        "entity": "Java Business Competition — Telkom University",
        "desc": "Prepared corporate sponsorship proposals, conducted partner outreach, and assisted in fundraising strategies and sponsor coordination.",
        "tags": [
          "Corporate Sponsorship",
          "Partner Outreach",
          "Fundraising"
        ],
        "mediaCount": "",
        "mediaTitle": "",
        "exploreAria": "Explore Java Business Competition experience details"
      }
    },
    "details": {
      "hmsi": {
        "title": "Coordinator, Academic, Research & Technology",
        "organization": "HMSI Telkom University",
        "period": "Feb 2025 — Dec 2025",
        "category": "STUDENT ASSOCIATION DEPARTMENT LEADERSHIP",
        "headline": "Coordinated academic development, research initiatives, and technical seminars for the Information Systems student body in collaboration with faculty leadership.",
        "keyContributions": [
          {
            "title": "Academic Program Leadership",
            "desc": "Planned and directed educational workshops, curriculum tutoring sessions, and study support initiatives for undergraduate students."
          },
          {
            "title": "Technical Skill Seminars",
            "desc": "Facilitated technical skill-building seminars, software engineering discussions, and undergraduate research workshops."
          },
          {
            "title": "Faculty & Stakeholder Liaison",
            "desc": "Served as departmental bridge between Information Systems faculty members, student committees, and external guest speakers."
          }
        ],
        "summary": "As Coordinator of Akademik, Riset, & Teknologi in Himpunan Mahasiswa Sistem Informasi (HMSI) Telkom University from February to December 2025, led departmental initiatives designed to elevate student academic performance, foster technical competency, and stimulate undergraduate research participation.",
        "context": "The Academic, Research, and Technology department serves as the core academic catalyst within the Information Systems Student Association, bridging curriculum requirements with industry-relevant technical competencies and faculty research agendas.",
        "responsibilities": [
          "Coordinated departmental academic programs, workshops, seminars, and technical mentoring sessions throughout the 2025 term.",
          "Collaborated directly with Telkom University Information Systems faculty members and departmental heads to align student initiatives with academic standards.",
          "Facilitated academic study circles, exam preparation bootcamps, and technical skill development cohorts across multiple student batches.",
          "Monitored program attendance, feedback metrics, and learning outcomes to drive continuous iterative enhancement of student initiatives."
        ],
        "skills": [
          "Program Leadership",
          "Cross-Functional Collaboration",
          "Academic Mentoring",
          "Stakeholder Communication",
          "Workshop Facilitation",
          "Event Management"
        ],
        "contributions": [
          {
            "label": "Strategic Program Planning",
            "text": "Architected semester-long roadmaps for technical workshops, ensuring topic alignment with emerging IT fields including Data Analytics, Software Engineering, and Enterprise Architecture."
          },
          {
            "label": "Faculty Collaboration",
            "text": "Organized consultative dialogues with university lecturers to identify student learning hurdles, securing faculty endorsements and guest speakers for specialized review sessions."
          },
          {
            "label": "Student Empowerment & Mentorship",
            "text": "Mentored junior committee members, delegating operational responsibilities, reviewing workshop curricula, and establishing standard operating procedures for event documentation."
          },
          {
            "label": "Impact & Evaluation",
            "text": "Gathered structured post-event participant evaluations to benchmark satisfaction, attendee engagement, and knowledge acquisition across all conducted sessions."
          }
        ],
        "outcomes": [
          "Successfully executed full-year schedule of academic tutorials and technical workshops with sustained high student attendance.",
          "Strengthened communicative linkages between undergraduate students and faculty administration.",
          "Formally recognized for dedicated departmental leadership and organizational service."
        ],
        "tools": [
          "Google Workspace",
          "Notion",
          "Figma",
          "Trello",
          "Zoom / Google Meet"
        ],
        "photos": [
          {
            "title": "Technical Seminar & Student Forum",
            "caption": "Interactive student seminar session facilitating technology discussions and academic guidance with student participants."
          },
          {
            "title": "Departmental Collaboration & Planning Session",
            "caption": "Collaborative working session with student association leaders planning academic milestones and event logistics."
          },
          {
            "title": "Student Body Community Gathering",
            "caption": "Broad student assembly and departmental presentation engaging the Telkom University Information Systems community."
          },
          {
            "title": "Academic Milestone Review & Evaluation",
            "caption": "End-of-term evaluation and departmental wrap-up reviewing program outcomes and operational achievements."
          }
        ]
      },
      "sag": {
        "title": "Business Process Study Group Member",
        "organization": "SAG Laboratory — Telkom University",
        "period": "May 2024",
        "category": "ACADEMIC RESEARCH LABORATORY STUDY GROUP",
        "headline": "Applied BPM methodologies and Bizagi Modeler to analyze, model, and simulate enterprise workflows within the Software Engineering & Architecture Group Laboratory.",
        "keyContributions": [
          {
            "title": "BPMN 2.0 Process Modeling",
            "desc": "Created standardized business process models using Bizagi Modeler adhering to BPMN 2.0 specifications."
          },
          {
            "title": "Workflow Simulation & Analysis",
            "desc": "Simulated process flow paths, cycle times, and resource constraints to identify operational bottlenecks."
          },
          {
            "title": "Collaborative Architecture Review",
            "desc": "Participated in laboratory study group sessions benchmarking enterprise business architecture best practices."
          }
        ],
        "summary": "Participated as an active member in the Business Process Study Group at the Software Engineering & Architecture Group (SAG) Laboratory, Telkom University in May 2024, focusing on advanced business process modeling, workflow simulation, and enterprise architecture concepts.",
        "context": "SAG Laboratory specializes in software engineering, enterprise systems, and business architecture research, providing structured study groups for students to gain rigorous practical competence in industry-standard modeling tools.",
        "responsibilities": [
          "Modeled end-to-end business workflows and process architectures using Bizagi Modeler and BPMN 2.0 notation standards.",
          "Simulated operational execution paths, analyzing queue times, resource allocation, and workflow efficiency.",
          "Formulated process improvement recommendations by identifying redundant handoffs and operational bottlenecks.",
          "Engaged in collaborative review sessions, presenting workflow models and incorporating peer feedback."
        ],
        "skills": [
          "Business Process Modeling (BPMN)",
          "Bizagi Modeler",
          "Process Simulation",
          "Workflow Optimization",
          "Gap Analysis",
          "Business Architecture"
        ],
        "contributions": [
          {
            "label": "Process Decomposition",
            "text": "Deconstructed complex organizational procedures into clear swimlanes, events, gateways, and automated vs manual task classifications."
          },
          {
            "label": "Simulation & Metric Analysis",
            "text": "Conducted discrete simulation runs to evaluate throughput times, processing delays, and human resource utilization rates."
          },
          {
            "label": "Optimization Proposals",
            "text": "Designed 'To-Be' process models that streamlined approvals, reduced transition latency, and enhanced operational transparency."
          }
        ],
        "outcomes": [
          "Successfully completed intensive Business Process study group curriculum with verified competence in Bizagi Modeler.",
          "Demonstrated proficiency in BPMN 2.0 standards, workflow simulation, and enterprise business process re-engineering.",
          "Awarded official SAG Laboratory Study Group completion certificate."
        ],
        "tools": [
          "Bizagi Modeler",
          "BPMN 2.0",
          "Microsoft Visio / Diagrams.net",
          "Google Docs"
        ]
      },
      "esd": {
        "title": "UI/UX Design Study Group Member",
        "organization": "ESD Laboratory — Telkom University",
        "period": "Jan 2024 — Sep 2024",
        "category": "ACADEMIC RESEARCH LABORATORY STUDY GROUP",
        "headline": "Conducted user experience research, wireframing, and interactive prototyping using Figma and Miro within the Enterprise Systems Development Laboratory.",
        "keyContributions": [
          {
            "title": "User-Centered Interface Design",
            "desc": "Created wireframes, user personas, and high-fidelity interactive prototypes adhering to human-centered design principles."
          },
          {
            "title": "User Journey & Empathy Mapping",
            "desc": "Mapped end-to-end customer journeys and empathy diagrams to identify friction points and user pain areas."
          },
          {
            "title": "Heuristic Review & Usability",
            "desc": "Participated in regular design critique sessions, evaluating usability heuristics and component accessibility."
          }
        ],
        "summary": "Participated in the UI/UX Design Study Group at the Enterprise Systems Development (ESD) Laboratory, Telkom University from January to September 2024, acquiring deep practical skills in user research, wireframing, interaction design, and design systems.",
        "context": "ESD Laboratory conducts applied research in enterprise applications, software engineering, and digital product design, offering study groups focused on industry-standard UI/UX methodologies.",
        "responsibilities": [
          "Conducted exploratory user research, developing user personas, empathy maps, and problem statements for digital products.",
          "Architected user flows, site maps, and low-fidelity wireframes using Miro to establish intuitive navigation hierarchies.",
          "Designed pixel-precise high-fidelity screens and component-based design systems in Figma.",
          "Created interactive, clickable prototypes to simulate realistic user journeys and micro-interactions.",
          "Participated in laboratory design critiques, presenting rationales and incorporating feedback into design iterations."
        ],
        "skills": [
          "Figma",
          "Miro",
          "UI/UX Design",
          "User Research",
          "Wireframing",
          "Interactive Prototyping",
          "Design Systems",
          "Usability Heuristics"
        ],
        "contributions": [
          {
            "label": "Component-Based Design Systems",
            "text": "Built reusable UI components, color palettes, typography scales, and auto-layout frames in Figma to ensure consistent layout structures."
          },
          {
            "label": "Information Architecture",
            "text": "Created structured user journeys and flowcharts in Miro to eliminate cognitive friction and simplify multi-step task execution."
          },
          {
            "label": "Interactive Prototyping",
            "text": "Configured smart animate transitions, interactive component variants, and realistic user flows for usability validation."
          }
        ],
        "outcomes": [
          "Developed comprehensive UI/UX artifacts across 9 months of structured study group curriculum.",
          "Mastered industry-standard design tools including Figma and Miro.",
          "Awarded official ESD Laboratory Study Group certificate of completion."
        ],
        "tools": [
          "Figma",
          "Miro",
          "FigJam",
          "Google Slides"
        ],
        "galleryTitle": "Laboratory Activity Documentation",
        "photos": [
          {
            "title": "UI/UX Design Studio Session",
            "caption": "Interactive design study group session at ESD Laboratory discussing interface layouts, wireframes, and design systems."
          },
          {
            "title": "Collaborative Design Critique",
            "caption": "Collaborative design review session with ESD Laboratory members evaluating prototype usability and user flows."
          }
        ],
        "certificate": {
          "title": "ESD Laboratory Study Group Certificate",
          "subtitle": "Issued by Enterprise Systems Development (ESD) Laboratory, Telkom University",
          "caption": "Official Certificate of Completion for the UI/UX Design Study Group at ESD Laboratory (Jan — Sep 2024)."
        }
      },
      "search": {
        "title": "Essay Club Study Member",
        "organization": "SEARCH Telkom University",
        "period": "Nov 2023 — Sep 2024",
        "category": "ACADEMIC & RESEARCH SOCIETY",
        "headline": "Engaged in rigorous peer-review sessions, academic argumentation structuring, and critical analysis discussions in SEARCH Telkom University.",
        "keyContributions": [
          {
            "title": "Academic Essay Structuring",
            "desc": "Crafted structured argumentative essays with sound thesis statements, empirical citations, and logical cohesion."
          },
          {
            "title": "Collaborative Peer Review",
            "desc": "Conducted systematic peer critique sessions evaluating clarity, persuasive rhetoric, and evidence rigor."
          },
          {
            "title": "Critical Discourse & Analysis",
            "desc": "Participated in group discussions analyzing contemporary technological, socio-economic, and scientific topics."
          }
        ],
        "summary": "Active member of the Essay Club Study in SEARCH (Society of Educational and Academic Research Club) Telkom University from November 2023 to September 2024, sharpening scholarly writing, critical thinking, and structured debate abilities.",
        "context": "SEARCH is Telkom University's premier academic and scientific writing society, cultivating student excellence in scientific papers, competitive essays, and academic discourse.",
        "responsibilities": [
          "Participated in regular essay study sessions focusing on structural outlining, argumentative synthesis, and academic prose.",
          "Conducted rigorous peer evaluations on fellow members' essay drafts, providing actionable editorial feedback.",
          "Researched diverse topics spanning technology governance, sustainability, and socio-economic systems.",
          "Honed analytical argumentation techniques following international academic writing frameworks."
        ],
        "skills": [
          "Academic Writing",
          "Peer Review",
          "Critical Thinking",
          "Argumentation Structuring",
          "Literature Review",
          "Editorial Feedback"
        ],
        "contributions": [
          {
            "label": "Analytical Essay Development",
            "text": "Authored structured essays focusing on logical progression, counter-argument refutation, and evidence synthesis."
          },
          {
            "label": "Constructive Peer Review",
            "text": "Reviewed and provided substantive line edits on draft essays, improving coherence, academic tone, and thesis alignment."
          },
          {
            "label": "Collaborative Ideation",
            "text": "Collaborated with club peers to brainstorm topic frameworks, evaluate research papers, and refine presentation pitches."
          }
        ],
        "outcomes": [
          "Deepened analytical rigor and academic writing fluency directly supporting academic coursework and research publication drafting.",
          "Contributed to 10 months of consistent weekly writing workshops and review circles."
        ],
        "tools": [
          "Google Docs",
          "Mendeley / Zotero",
          "Grammarly",
          "Notion"
        ]
      },
      "ea-lecture": {
        "title": "Publication, Decoration & Documentation Member",
        "organization": "Enterprise Architecture Public Lecture — Telkom University",
        "period": "Sep 2024",
        "category": "ACADEMIC EVENT ORGANIZING COMMITTEE",
        "headline": "Designed official visual media assets, attendee certificates, and managed live event photography for the Enterprise Architecture Public Lecture.",
        "keyContributions": [
          {
            "title": "Promotional Asset Design",
            "desc": "Created official promotional posters and visual assets aligned with university design guidelines."
          },
          {
            "title": "Event Certification Design",
            "desc": "Authored and generated official attendance certificates for keynote speakers and participants."
          },
          {
            "title": "Live Photographic Documentation",
            "desc": "Captured high-definition photo coverage of keynote lectures, audience discussions, and Q&A sessions."
          }
        ],
        "summary": "Served as an active member of the Publication, Decoration, and Documentation (Pubdekdok) Division for the Enterprise Architecture Public Lecture held at Telkom University in September 2024.",
        "context": "The public lecture featured prominent enterprise architecture practitioners presenting modern TOGAF frameworks and digital enterprise transformation to university students and faculty.",
        "responsibilities": [
          "Designed promotional marketing collateral including digital posters, social media banners, and stage backdrops.",
          "Formatted and produced official certificates of participation for keynote speakers and attendees.",
          "Managed real-time photographic documentation and captured live event proceedings throughout keynote and Q&A sessions.",
          "Archived and organized high-resolution visual assets for departmental social media distribution and post-event reporting."
        ],
        "skills": [
          "Visual Design",
          "Event Photography",
          "Digital Asset Management",
          "Typography & Layout",
          "Social Media Dissemination"
        ],
        "contributions": [
          {
            "label": "Design Production",
            "text": "Created cohesive visual identity materials across digital announcements, screen backdrops, and printed name tags."
          },
          {
            "label": "Media Coverage",
            "text": "Documented keynote presentations, interactive question rounds, and formal memento handover ceremonies."
          },
          {
            "label": "Post-Event Publishing",
            "text": "Curated and color-graded photo documentation for immediate distribution via institutional channels."
          }
        ],
        "outcomes": [
          "Delivered complete visual package on schedule, enhancing attendee engagement and event prestige.",
          "Ensured 100% timely issuance of participant and speaker certificates."
        ],
        "tools": [
          "Canva / Figma",
          "Adobe Photoshop / Lightroom",
          "Google Drive"
        ],
        "galleryTitle": "Event Photographic Documentation",
        "photos": [
          {
            "title": "Enterprise Architecture Public Lecture Documentation",
            "caption": "Live event session and participant engagement during the Enterprise Architecture Public Lecture organized in collaboration with SAG Laboratory."
          }
        ],
        "certificate": {
          "title": "Enterprise Architecture Committee Certificate",
          "subtitle": "Issued by SAG Laboratory & Telkom University",
          "caption": "Official Certificate of Appreciation recognizing contributions in the Publication, Decoration & Documentation Division (Sep 2024)."
        }
      },
      "jbc": {
        "title": "Fundraising Division Member",
        "organization": "Java Business Competition — Telkom University",
        "period": "Jul 2023 — Oct 2023",
        "category": "NATIONAL STUDENT COMPETITION COMMITTEE",
        "headline": "Prepared corporate sponsorship proposals, conducted partner outreach, and supported fundraising strategies for the prestigious Java Business Competition.",
        "keyContributions": [
          {
            "title": "Sponsorship Proposal Drafting",
            "desc": "Drafted compelling sponsorship packages detailing brand exposure tiers, attendee demographics, and partner ROI."
          },
          {
            "title": "Corporate Partner Outreach",
            "desc": "Contacted prospective corporate sponsors, delivering pitch communications and negotiating partnership deliverables."
          },
          {
            "title": "Fundraising Coordination",
            "desc": "Collaborated with the committee finance division to track sponsorship pipelines and meet organizational budget goals."
          }
        ],
        "summary": "Served as a key member of the Fundraising (Dana Usaha / Sponsorship) Division for the Java Business Competition (JBC) at Telkom University from July to October 2023.",
        "context": "Java Business Competition is a flagship national-level business case and business plan competition drawing student delegates from top universities across Indonesia.",
        "responsibilities": [
          "Formulated sponsorship packages highlighting branding exposure, digital presence, and on-site activation benefits for enterprise partners.",
          "Prospected and established communication channels with potential corporate and retail sponsors.",
          "Coordinated the fulfillment of sponsor entitlements, including logo placements, marketing mentions, and product distributions.",
          "Collaborated with committee leadership to achieve event financial independence and meet overarching budgetary targets."
        ],
        "skills": [
          "Sponsorship Outreach",
          "Proposal Development",
          "B2B Communication",
          "Financial Budgeting",
          "Partnership Management",
          "Team Coordination"
        ],
        "contributions": [
          {
            "label": "Proposal Customization",
            "text": "Tailored sponsorship decks to target enterprise industries, emphasizing graduate talent recruitment and brand positioning."
          },
          {
            "label": "Pipeline Management",
            "text": "Maintained outreach status logs, tracking proposal dispatches, follow-up calls, and contract approvals."
          },
          {
            "label": "Sponsor Liaison",
            "text": "Served as dedicated contact person ensuring sponsor brand assets met display standards across all competition media."
          }
        ],
        "outcomes": [
          "Contributed to the successful funding of a national business competition with hundreds of participants.",
          "Acquired practical experience in professional business communication, negotiation, and sponsorship contract management."
        ],
        "tools": [
          "Microsoft Word / Excel",
          "Google Workspace",
          "Canva",
          "WhatsApp Business / Email"
        ]
      }
    }
  },
  "skills": {
    "ruleNo": "07 / TECHNICAL CAPABILITIES",
    "ruleCategory": "SKILLS & TOOLKIT",
    "heading": "SKILLS & <span class=\"skills-toolkit-accent\">TOOLKIT</span>",
    "lead": "Technology Stack, Methodologies & Domain Competencies",
    "matrixEyebrow": "TECHNOLOGY & COMPETENCY MATRIX",
    "countBadge": "28 Competencies",
    "countSingle": "{count} Competency",
    "countPlural": "{count} Competencies",
    "cardAriaTemplate": "View details for {name} ({category})",
    "intro": "Applied tools, software engineering frameworks, and verified business competencies demonstrated through professional internship, academic systems, and research.",
    "searchPlaceholder": "Search skills or technologies…",
    "clearSearchAria": "Clear search query",
    "resultsCount": "Showing 28 competencies",
    "emptyStateTitle": "No matching competencies found",
    "emptyStateDesc": "No skills match your search within the active filter category.",
    "resetBtn": "Reset Search & Filters",
    "filters": {
      "all": "All Skills",
      "businessAnalysis": "Business Analysis",
      "dataBi": "Data & BI",
      "softwareEngineering": "Software Engineering",
      "uiUx": "UI/UX Design",
      "itGovernance": "IT Governance"
    },
    "categories": {
      "business-analysis": "Business Analysis",
      "data-bi": "Data & BI",
      "software-engineering": "Software Engineering",
      "ui-ux": "UI/UX Design",
      "it-governance": "IT Governance"
    },
    "exploreDetails": "Explore Details",
    "drawer": {
      "appliedIn": "APPLIED IN:",
      "viewProject": "View Related Project:",
      "viewExperience": "View Experience:",
      "closeAria": "Close skill details",
      "openProjectAriaTemplate": "Open related project case study for {name}",
      "navExpAria": "Navigate to work experience section"
    },
    "items": {
      "requirements-analysis": {
        "name": "Requirements Analysis",
        "applicationContext": "Specification & Elicitation",
        "shortContext": "Functional & Non-Functional Specs",
        "description": "Translating stakeholder business needs into structured functional and non-functional requirements, system diagrams, and specifications for engineering execution.",
        "usageContext": "iStock Procurement & Inventory System (Integrated Course Project)",
        "relatedTitle": "iStock System",
        "transparencyNote": ""
      },
      "bpmn-modeling": {
        "name": "BPMN Process Modeling",
        "applicationContext": "Workflow & Notation Standards",
        "shortContext": "BPMN 2.0 Swimlanes & Gateways",
        "description": "Standardized business process modeling using BPMN 2.0, mapping swimlanes, sequential tasks, decision gateways, and automated vs manual operational handoffs.",
        "usageContext": "iStock Course Project & SAG Laboratory Study Group",
        "relatedTitle": "iStock System",
        "transparencyNote": ""
      },
      "gap-analysis": {
        "name": "Gap Analysis",
        "applicationContext": "Process & Capability Assessment",
        "shortContext": "As-Is vs To-Be Workflows",
        "description": "Evaluating operational gaps between existing As-Is procedures and target To-Be states to identify inefficiencies, redundant steps, and governance compliance hurdles.",
        "usageContext": "Transtrack IT Governance Analysis & iStock Course Project",
        "relatedTitle": "Transtrack Case",
        "transparencyNote": ""
      },
      "process-improvement": {
        "name": "Process Improvement",
        "applicationContext": "Workflow Optimization",
        "shortContext": "Cost-Quality-Time Analysis",
        "description": "Redesigning business processes using cost, quality, time, and flexibility analysis; simulating operational scenarios to eliminate bottlenecks and optimize throughput.",
        "usageContext": "iStock Procurement & Inventory Course Project",
        "relatedTitle": "iStock System",
        "transparencyNote": ""
      },
      "use-cases": {
        "name": "Use Case Modeling",
        "applicationContext": "System Behavioral Modeling",
        "shortContext": "Actor Interaction & Flows",
        "description": "Defining system boundaries, user actor roles, preconditions, happy paths, and alternative exception flows through structured use case diagrams and specifications.",
        "usageContext": "iStock Procurement & Inventory System Course Project",
        "relatedTitle": "iStock System",
        "transparencyNote": ""
      },
      "user-stories": {
        "name": "User Stories",
        "applicationContext": "Agile Functional Scenarios",
        "shortContext": "Acceptance Criteria",
        "description": "Formulating user-centered functional stories accompanied by measurable acceptance criteria to align development teams with user persona requirements.",
        "usageContext": "iStock Procurement & Inventory Course Project",
        "relatedTitle": "iStock System",
        "transparencyNote": ""
      },
      "stakeholder-communication": {
        "name": "Stakeholder Communication",
        "applicationContext": "Cross-Functional Alignment",
        "shortContext": "User Alignment & Reviews",
        "description": "Conducting stakeholder interviews, facilitating requirements walkthroughs, and bridging operational expectations between business divisions and technical developers.",
        "usageContext": "PT Pertamina Hulu Rokan (IT Business Solutions Internship)",
        "relatedTitle": "PT Pertamina Hulu Rokan",
        "transparencyNote": ""
      },
      "uat-testing": {
        "name": "UAT & Functional Testing",
        "applicationContext": "Verification & Manuals",
        "shortContext": "Test Scenarios & TKPA",
        "description": "Formulating test scenarios, validating application features against specifications, conducting functional testing, and authoring user manual documentation (TKPA).",
        "usageContext": "PT Pertamina Hulu Rokan Internship & SkillHub Course Project",
        "relatedTitle": "PT Pertamina Hulu Rokan",
        "transparencyNote": ""
      },
      "power-bi": {
        "name": "Microsoft Power BI",
        "applicationContext": "Enterprise Dashboard Visualization",
        "shortContext": "Operational Dashboard Development",
        "description": "Developed interactive Power BI operational dashboards visualizing material availability and employee attendance tracking with function, team, and date filtering.",
        "usageContext": "PT Pertamina Hulu Rokan (IT Business Solutions Intern)",
        "relatedTitle": "PT Pertamina Hulu Rokan",
        "transparencyNote": ""
      },
      "looker-studio": {
        "name": "Google Looker Studio",
        "applicationContext": "Cloud BI Analytics",
        "shortContext": "Sales Performance Dashboard",
        "description": "Designed an interactive sales performance dashboard connected to cloud MySQL data warehouse, monitoring annual sales growth, discounts, and order volume.",
        "usageContext": "Business Intelligence & Process Optimization Project",
        "relatedTitle": "BI & Process Optimization",
        "transparencyNote": ""
      },
      "mysql-bi": {
        "name": "MySQL",
        "applicationContext": "Relational Data Warehousing",
        "shortContext": "Aiven Cloud Database",
        "description": "Configured cloud-hosted relational database on Aiven Cloud, managing relational tables and structured analytical queries connected to Looker Studio.",
        "usageContext": "Business Intelligence Project & SkillHub Web Platform",
        "relatedTitle": "BI & Process Optimization",
        "transparencyNote": ""
      },
      "excel": {
        "name": "Microsoft Excel",
        "applicationContext": "Advanced Spreadsheet Modeling",
        "shortContext": "Assessment Matrices & Data Analysis",
        "description": "Advanced formulas, lookup structures, statistical aggregations, and tabular IT governance scoring calculations developed for academic assessment frameworks.",
        "usageContext": "ADIGOV Strategic Governance Assessment Tool",
        "relatedTitle": "ADIGOV Assessment Tool",
        "transparencyNote": ""
      },
      "sql-querying": {
        "name": "SQL (Intermediate)",
        "applicationContext": "Querying & Data Aggregation",
        "shortContext": "Relational Joins & Transformations",
        "description": "Intermediate relational query drafting, multi-table joins, grouped aggregations, and dataset filtering supporting reporting dashboards.",
        "usageContext": "Business Intelligence Project & PT Pertamina Hulu Rokan Internship",
        "relatedTitle": "BI & Process Optimization",
        "transparencyNote": ""
      },
      "data-visualization": {
        "name": "Data Visualization",
        "applicationContext": "KPI Design & Reporting",
        "shortContext": "Business Intelligence Charts",
        "description": "Transforming multidimensional data into clear executive charts, trendlines, comparative heatmaps, and actionable decision-support dashboards.",
        "usageContext": "Business Intelligence Course Project & Corporate Internship",
        "relatedTitle": "BI & Process Optimization",
        "transparencyNote": ""
      },
      "laravel": {
        "name": "Laravel",
        "applicationContext": "Full-Stack MVC Framework",
        "shortContext": "Web Learning Platform Development",
        "description": "Developed web-based platform modules utilizing Laravel MVC architecture, routing, controllers, Blade templates, and Eloquent ORM relations.",
        "usageContext": "SkillHub — Web-Based Coding Learning Platform",
        "relatedTitle": "SkillHub Platform",
        "transparencyNote": ""
      },
      "php": {
        "name": "PHP",
        "applicationContext": "Backend Web Engineering",
        "shortContext": "Object-Oriented Programming",
        "description": "Backend logic implementation, server-side data processing, user authentication, and business rules integrated within the Laravel ecosystem.",
        "usageContext": "SkillHub — Web-Based Coding Learning Platform",
        "relatedTitle": "SkillHub Platform",
        "transparencyNote": ""
      },
      "mysql-dev": {
        "name": "MySQL (Database Design)",
        "applicationContext": "Relational Database Engineering",
        "shortContext": "Schema Migrations & Relations",
        "description": "Engineered database schemas, migrations, primary/foreign key constraints, and seeders supporting user learning, quiz, and course data.",
        "usageContext": "SkillHub — Web-Based Coding Learning Platform",
        "relatedTitle": "SkillHub Platform",
        "transparencyNote": ""
      },
      "laravel-dusk": {
        "name": "Laravel Dusk",
        "applicationContext": "Automated Browser & UI Testing",
        "shortContext": "End-to-End Test Automation",
        "description": "Authored automated browser testing scripts to validate user journeys, dashboard interactions, and quiz module functionality programmatically.",
        "usageContext": "SkillHub — Web-Based Coding Learning Platform",
        "relatedTitle": "SkillHub Platform",
        "transparencyNote": ""
      },
      "github": {
        "name": "GitHub",
        "applicationContext": "Version Control & Collaboration",
        "shortContext": "Git Repository Management",
        "description": "Collaborative version control, pull requests, branch management, merge conflict resolution, and technical code documentation.",
        "usageContext": "SkillHub Collaborative Engineering Repository",
        "relatedTitle": "SkillHub Platform",
        "transparencyNote": ""
      },
      "figma": {
        "name": "Figma",
        "applicationContext": "High-Fidelity UI Prototyping",
        "shortContext": "Design Systems & Wireframes",
        "description": "Created interactive high-fidelity user interface prototypes, responsive component sets, color palettes, and structured user navigation flows.",
        "usageContext": "iStock Course Project & ESD Laboratory Study Group",
        "relatedTitle": "iStock System",
        "transparencyNote": ""
      },
      "miro": {
        "name": "Miro",
        "applicationContext": "User Research & Flowcharts",
        "shortContext": "Journey Mapping & Architecture",
        "description": "Architected low-fidelity wireframes, information architecture diagrams, customer journey maps, and empathy diagrams to eliminate user friction.",
        "usageContext": "iStock Course Project & ESD Laboratory Study Group",
        "relatedTitle": "iStock System",
        "transparencyNote": ""
      },
      "bizagi": {
        "name": "Bizagi Modeler",
        "applicationContext": "BPMN 2.0 Process Simulation",
        "shortContext": "Workflow Modeling & Simulation",
        "description": "Modeled enterprise workflows and performed discrete simulation runs to measure cycle times, resource allocation, and operational handoff latency.",
        "usageContext": "iStock Course Project & SAG Laboratory Study Group",
        "relatedTitle": "iStock System",
        "transparencyNote": ""
      },
      "wireframing": {
        "name": "Wireframing & Prototyping",
        "applicationContext": "Interaction & Usability Design",
        "shortContext": "Low-to-High Fidelity Prototypes",
        "description": "Translating user requirements into low-fidelity conceptual layouts and interactive clickable prototypes simulating real-world digital interactions.",
        "usageContext": "iStock Integrated Course Project & ESD Laboratory",
        "relatedTitle": "iStock System",
        "transparencyNote": ""
      },
      "user-journey": {
        "name": "User Journey Mapping",
        "applicationContext": "Human-Centered Design Research",
        "shortContext": "Touchpoint & Empathy Mapping",
        "description": "Mapping user emotional touchpoints, expectations, and operational roadblocks across multi-step procurement and inventory workflows.",
        "usageContext": "iStock Integrated Course Project & ESD Laboratory",
        "relatedTitle": "iStock System",
        "transparencyNote": ""
      },
      "cobit": {
        "name": "COBIT 2019",
        "applicationContext": "Academic Evaluation & PAM Assessment",
        "shortContext": "Process Capability Analysis",
        "description": "Applied the Process Assessment Model (PAM) to evaluate Transtrack's BAI11 (Manage Project) process capability and mapped design factors in ADIGOV.",
        "usageContext": "ADIGOV Final-Year Project & Transtrack Course Project",
        "relatedTitle": "Transtrack Case",
        "transparencyNote": "Framework knowledge applied in academic projects; does not denote formal professional certification."
      },
      "itil": {
        "name": "ITIL 4",
        "applicationContext": "Academic Framework Mapping",
        "shortContext": "Service Value System Alignment",
        "description": "Mapped IT service management principles, continual improvement, and service value chain concepts into the ADIGOV governance assessment indicators.",
        "usageContext": "ADIGOV Final-Year Project (GOVERN Domain)",
        "relatedTitle": "ADIGOV Assessment Tool",
        "transparencyNote": "Framework knowledge applied in academic projects; does not denote formal professional certification."
      },
      "togaf": {
        "name": "TOGAF (TOGAF 10 Standard)",
        "applicationContext": "Architecture Governance & Foundation Training",
        "shortContext": "Enterprise Architecture Concepts",
        "description": "Studied enterprise architecture principles, Architecture Development Method (ADM) phases, and governance strategy through coursework and Udemy foundation training.",
        "usageContext": "ADIGOV Final-Year Project & Enterprise Architecture Training",
        "relatedTitle": "ADIGOV Assessment Tool",
        "transparencyNote": "Enterprise Architecture Foundation training completed via Udemy; framework applied in academic project."
      },
      "iso-iec-38500": {
        "name": "ISO/IEC 38500",
        "applicationContext": "Corporate Governance of IT Standards",
        "shortContext": "Evaluate, Direct & Monitor",
        "description": "Mapped corporate governance principles (Evaluate, Direct, Monitor) into assessment indicators for Strategic Alignment and Risk & Compliance oversight.",
        "usageContext": "ADIGOV Final-Year Project (GOVERN Domain)",
        "relatedTitle": "ADIGOV Assessment Tool",
        "transparencyNote": "International standard studied and applied in academic evaluation tool; does not denote formal certification."
      }
    }
  },
  "capabilities": {
    "ariaLabel": "Professional capabilities, research and languages",
    "skillsAria": "Skills and technology showcase",
    "skillsFilterAria": "Filter skills by domain category",
    "skillsGridAria": "Skills and technology showcase cards",
    "researchAria": "Academic research and publications",
    "languagesAria": "Languages and global communication",
    "languagesCardAria": "Multilingual fluency and communication",
    "ruleNo": "07 / PROFESSIONAL PROFILE",
    "ruleCategory": "PROFESSIONAL CAPABILITIES",
    "heading": "PROFESSIONAL <em>CAPABILITIES</em>",
    "lead": "A multidisciplinary toolkit spanning business analysis, data analytics, technology, research, and communication.",
    "subsections": {
      "skills": "01 / SKILLS & TOOLKIT",
      "research": "02 / RESEARCH & PUBLICATION",
      "languages": "03 / LANGUAGES & COMMUNICATION"
    },
    "carousel": {
      "prevAria": "Previous skills",
      "nextAria": "Next skills",
      "navAria": "Skills carousel navigation"
    }
  },
  "research": {
    "ruleNo": "08 / ACADEMIC SCHOLARSHIP",
    "ruleCategory": "RESEARCH & PUBLICATION",
    "heading": "RESEARCH & <em>PUBLICATION</em>",
    "lead": "Peer-Reviewed Academic Scholarship",
    "badgePub": "Conference Research Publication",
    "badgeStatus": "Accepted — Publication in Process",
    "paperTitle": "Design and Development of a Strategic Governance Assessment Tool for an Integrated IT Governance",
    "shortContext": "Independent peer-reviewed conference paper investigating digital IT governance assessment frameworks, strategic alignment, and compliance evaluation (separate from the ADIGOV group thesis).",
    "context": "An independent peer-reviewed academic research paper investigating digital IT governance assessment frameworks, strategic alignment, and compliance evaluation. This independent scholarship is strictly separate from the final-year group thesis.",
    "toggleBtn": "View Research Scope & Core Pillars",
    "pillars": [
      {
        "num": "01",
        "title": "Strategic Alignment",
        "desc": "Harmonizing organizational digital objectives with IT capability models to ensure measurable business value delivery."
      },
      {
        "num": "02",
        "title": "Digital Value Realization",
        "desc": "Quantifying return on technology investments and evaluating service delivery maturity across operational units."
      },
      {
        "num": "03",
        "title": "Risk & Compliance Oversight",
        "desc": "Assessing governance controls, security compliance protocols, and regulatory alignment against international standards."
      },
      {
        "num": "04",
        "title": "Framework Synthesis",
        "desc": "Integrating evaluation metrics from COBIT 2019 and ISO/IEC 38500 into a unified, actionable digital assessment instrument."
      }
    ],
    "tags": [
      "Strategic Alignment",
      "Digital Value Realization",
      "Risk & Compliance Oversight",
      "IT Governance Frameworks"
    ],
    "sidebarHeading": "PUBLICATION METADATA",
    "metaConference": "CONFERENCE",
    "metaManuscript": "MANUSCRIPT IDENTIFIER",
    "metaAuthor": "AUTHOR",
    "metaStatus": "STATUS",
    "statusVal": "Accepted — In Process",
    "metaPeerReview": "PEER REVIEW",
    "peerReviewVal": "Independent Academic Review",
    "citationLabel": "OFFICIAL CITATION (PRE-PUB):",
    "copyBtn": "Copy Citation",
    "copyAria": "Copy citation to clipboard",
    "copyFallback": "Press Ctrl+C to copy",
    "copiedBtn": "✓ Citation Copied!",
    "clarificationNote": "Independent research publication. Not associated with the ADIGOV thesis group project.",
    "viewDetailsBtn": "VIEW RESEARCH DETAILS",
    "scopeHeading": "RESEARCH SCOPE & CORE PILLARS",
    "closeBtn": "Close Details",
    "closeModalAria": "Close research details",
    "verifiedRecord": "Accepted Conference Paper",
    "conferenceName": "INSIGHT 2026",
    "conferenceLinkAria": "INSIGHT 2026 official conference website (opens in new tab)",
    "metaPublisher": "PUBLISHER",
    "publisherName": "Springer",
    "publisherSeries": "Lecture Notes in Networks and Systems (LNNS)",
    "publisherStatus": "Planned Publication",
    "metaIndexing": "INDEXING",
    "indexingName": "Scopus",
    "indexingDetail": "Expected Indexing",
    "indexingStatus": "Subject to Indexing",
    "manuscriptId": "INSIGHT 2026-182",
    "authorName": "Azhara Rahma Effendi",
    "sourceNote": "Independent conference research publication. Strictly separate from the ADIGOV final-year thesis group project."
  },
  "languages": {
    "ruleNo": "09 / GLOBAL PROFICIENCY",
    "ruleCategory": "LANGUAGES & COMMUNICATION",
    "heading": "LANGUAGES & <em>COMMUNICATION</em>",
    "lead": "Multilingual Fluency & Professional Working Proficiency",
    "appliedContext": "APPLIED CONTEXT:",
    "indonesian": {
      "name": "Indonesian",
      "nativeName": "Bahasa Indonesia",
      "levelBadge": "Native Fluency",
      "flagAlt": "Flag of Indonesia",
      "desc": "Native fluency; primary language of academic instruction, professional correspondence, official documentation, and technical reporting.",
      "chips": [
        "Academic Research & Thesis",
        "Executive Reporting",
        "Stakeholder Presentations"
      ]
    },
    "english": {
      "name": "English",
      "nativeName": "Professional Working Proficiency",
      "levelBadge": "Working Proficiency",
      "flagAlt": "Flag of the United Kingdom",
      "desc": "Professional working proficiency; reading and analyzing international IT governance frameworks (COBIT, ITIL, TOGAF), writing technical documentation, and cross-functional technical communication.",
      "chips": [
        "IT Governance Frameworks",
        "Technical Documentation",
        "Cross-Functional Collaboration"
      ]
    }
  },
  "contact": {
    "by": "BY AZHARA RAHMA EFFENDI",
    "tagline": "LET'S WORK TOGETHER",
    "scriptTitle": "Thank You",
    "subtext": "LET'S TURN AN IDEA INTO SOMETHING MEANINGFUL.",
    "generalCvBtn": "GENERAL CV ↓",
    "baCvBtn": "BUSINESS ANALYST CV ↓",
    "ruleNo": "08 / GET IN TOUCH",
    "ruleCategory": "CONTACT & CONNECT",
    "heading": "LET'S <em>CONNECT</em>",
    "intro": "I'm open to opportunities as an IT Business Analyst, IT GRC, Technology Consulting, and related roles, as well as meaningful professional collaborations.",
    "channelsAria": "Direct contact and social profiles",
    "channels": {
      "emailLabel": "EMAIL",
      "emailValue": "azhararhm.e13@gmail.com",
      "emailAria": "Send email to azhararhm.e13@gmail.com",
      "linkedinLabel": "LINKEDIN",
      "linkedinValue": "linkedin.com/in/azhararhma",
      "linkedinAria": "Visit Azhara Rahma Effendi LinkedIn profile (opens in new tab)",
      "instagramLabel": "INSTAGRAM",
      "instagramValue": "@azhararhma",
      "instagramAria": "Visit Azhara Rahma Effendi Instagram profile @azhararhma (opens in new tab)",
      "phoneLabel": "PHONE / WHATSAPP",
      "phoneValue": "+62 823-7295-0627",
      "whatsappAria": "Open WhatsApp chat with Azhara Rahma Effendi at +62 823-7295-0627 (opens in new tab)",
      "whatsappBtn": "WhatsApp ↗",
      "callBtn": "Call",
      "callBtnAria": "Call +62 823-7295-0627 directly",
      "addressLabel": "DOMICILE ADDRESS",
      "addressValue": "Jl. Dr. Ciptomangunkusumo No.75,<br>Sumur Batu, Kec. Tlk. Betung Utara,<br>Kota Bandar Lampung, Lampung 35228",
      "mapsBtn": "View on Maps ↗",
      "mapsAria": "View domicile address on Google Maps (opens in new tab)"
    },
    "docs": {
      "heading": "PROFESSIONAL DOCUMENTS",
      "subtitle": "Explore my curriculum vitae directly in your browser.",
      "badgePdf": "PDF PREVIEW",
      "cvTitle": "CV — AZHARA RAHMA EFFENDI",
      "cvDesc": "Explore my professional background, business analysis experience, technical skills, academic projects, and organizational involvement.",
      "cvAria": "Preview CV — Azhara Rahma Effendi PDF in a new browser tab",
      "previewBtn": "PREVIEW CV"
    },
    "backToTopAria": "Scroll back to top of portfolio",
    "backToTop": "BACK TO TOP ↑",
    "copyright": "© <span id=\"year\">2026</span>. Designed &amp; Developed by <strong class=\"contact-copyright-author\">Azhara Rahma Effendi</strong>"
  },
  "lightbox": {
    "closeAria": "Close image preview",
    "prevAria": "Previous internship photograph",
    "nextAria": "Next internship photograph",
    "defaultAlt": "Image preview"
  }
},
  id: {
  "meta": {
    "siteTitle": "Azhara Rahma Effendi — Portofolio",
    "siteDescription": "Portofolio profesional Azhara Rahma Effendi — Lulusan Sistem Informasi yang berfokus pada tata kelola TI, analisis bisnis, BI, rekayasa perangkat lunak, dan pengalaman digital.",
    "role": "Lulusan Sistem Informasi"
  },
  "nav": {
    "skipToContent": "Loncat ke konten",
    "brand": "AR",
    "brandAria": "Kembali ke beranda",
    "menuToggleAria": "Buka atau tutup menu navigasi",
    "moreMenuAria": "Tautan navigasi lainnya",
    "langMenuAria": "Pilihan bahasa yang tersedia",
    "home": "Beranda",
    "about": "Tentang",
    "education": "Pendidikan",
    "experience": "Pengalaman",
    "projects": "Proyek",
    "organizations": "Organisasi",
    "capabilities": "Kompetensi Profesional",
    "skills": "Keahlian & Perangkat",
    "research": "Riset & Publikasi",
    "languages": "Bahasa & Komunikasi",
    "contact": "Kontak",
    "downloadCv": "Unduh CV",
    "viewCv": "Lihat CV",
    "viewCvAria": "Lihat CV — Azhara Rahma Effendi PDF di tab baru",
    "mainNavAria": "Navigasi utama",
    "more": "Lainnya"
  },
  "hero": {
    "yearLabel": "Portofolio 2026",
    "roleLabel": "Lulusan Sistem Informasi",
    "scriptTitle": "Portofolio",
    "portraitAlt": "Azhara Rahma Effendi — Lulusan Sistem Informasi, Telkom University",
    "silhouetteLabel": "TEMPAT FOTO PROFIL",
    "name": "Azhara Rahma Effendi",
    "email": "azhararhm.e13@gmail.com",
    "contactButton": "Hubungi Saya",
    "contactAria": "Gulir ke bagian Kontak",
    "exploreButton": "Jelajahi",
    "exploreAria": "Gulir ke bagian Tentang Saya",
    "ariaLabel": "Halaman utama portofolio"
  },
  "about": {
    "ariaLabel": "Tentang Azhara Rahma Effendi",
    "eyebrow": "01 / PENGENALAN",
    "title": "TENTANG <em>SAYA</em>",
    "visualCaption": "PERSPEKTIF MULTIDISIPLIN",
    "portraitAlt": "Azhara Rahma Effendi memegang penghargaan akademik di Telkom University",
    "typingAria": "Bidang fokus profesional",
    "lead": "Menghubungkan <span>pemikiran bisnis</span>, teknologi, dan desain yang cermat.",
    "bioParagraph1": "Saya Azhara Rahma Effendi, lulusan Sistem Informasi dari Telkom University dengan minat kuat di bidang IT Business Analysis, perbaikan proses bisnis, serta IT Governance, Risk & Compliance (IT GRC). Saya senang menghubungkan kebutuhan bisnis dengan teknologi melalui analisis kebutuhan, pemodelan proses, dan pemecahan masalah yang terstruktur.",
    "bioParagraph2": "Selama magang di PT Pertamina Hulu Rokan, saya berkontribusi dalam pengembangan dashboard Power BI dan penyusunan dokumentasi pengguna E-Tax. Melalui proyek akademik dan organisasi, saya juga mendalami asesmen tata kelola TI, konsep risiko dan kepatuhan, business intelligence, pengembangan perangkat lunak, serta desain berbasis pengguna.",
    "quickFacts": {
      "gpaValue": "3.51 / 4.00",
      "gpaLabel": "IPK",
      "gpaAria": "IPK: 3.51 dari 4.00",
      "projectsValue": "05",
      "projectsLabel": "PROYEK AKADEMIK",
      "projectsAria": "Proyek Akademik: 05 Selesai",
      "gradValue": "Angkatan 2026",
      "gradLabel": "KELULUSAN",
      "gradAria": "Kelulusan: Angkatan 2026",
      "careerValue": "IT Business Analyst",
      "careerLabel": "MINAT KARIER",
      "careerAria": "Minat Karier: IT Business Analyst"
    },
    "exploreLink": "Lihat proyek pilihan",
    "greeting": "Hai! Saya Azhara 👋🏻",
    "typingPhrases": [
      "Saya Calon IT Business Analyst",
      "Saya Lulusan Sistem Informasi",
      "Saya Antusias terhadap Tata Kelola TI",
      "Saya Tertarik pada Risiko dan Kepatuhan TI",
      "Saya Antusias terhadap Transformasi Digital"
    ]
  },
  "education": {
    "ariaLabel": "Pendidikan dan kredensial",
    "ruleNo": "02 / PERJALANAN BELAJAR",
    "ruleCategory": "PENDIDIKAN & KREDENSIAL",
    "title": "PENDIDIKAN",
    "scriptTitle": "Pendidikan",
    "academicTag": "BELAJAR · BANGUN · KEMBANGKAN",
    "logosAria": "Logo Resmi Universitas dan Fakultas",
    "degree": {
      "period": "AGU 2022 — AGU 2026",
      "institution": "Telkom University",
      "major": "Sarjana Sistem Informasi",
      "location": "Bandung, Indonesia",
      "gpa": "IPK 3.51 / 4.00 (Cumlaude)"
    },
    "academicDesc": "Studi Sistem Informasi membekali saya dengan fondasi dalam menjembatani teknologi dan bisnis, tempat saya belajar mengembangkan perangkat lunak enterprise, menganalisis big data untuk pengambilan keputusan strategis, serta merancang proses bisnis yang efisien untuk mengoptimalkan kinerja organisasi, dengan peminatan System Architecture and Governance (SAG).",
    "locationLabel": "LOKASI",
    "gpaLabel": "IPK",
    "campusTitle": "Telkom University Landmark Tower (TULT)",
    "campusSub": "Bandung, Jawa Barat, Indonesia",
    "campusCaption": "Telkom University Landmark Tower (TULT) — Bandung, Jawa Barat, Indonesia",
    "campusAria": "Lihat foto Kampus Telkom University ukuran penuh",
    "viewCampusPill": "Lihat Kampus ↗",
    "viewPhotoPill": "Lihat Foto ↗",
    "viewCertPill": "Lihat Sertifikat ↗",
    "certFocusAria": "Area fokus utama",
    "milestonesKicker": "PENCAPAIAN AKADEMIK",
    "milestonesTitle": "Perjalanan Kampus & Momen Akademik",
    "milestonesHint": "KLIK UNTUK MEMPERBESAR ↗",
    "milestoneLabel1": "PENCAPAIAN 01",
    "milestoneLabel2": "PENCAPAIAN 02",
    "milestoneLabel3": "PENCAPAIAN 03",
    "milestoneDate1": "14 Januari 2026",
    "milestoneDate2": "6 Agustus 2026",
    "milestoneDate3": "24 November 2026",
    "milestone1": "Seminar Proposal Skripsi",
    "milestone2": "Sidang Akhir Skripsi",
    "milestone3": "Hari Wisuda",
    "milestoneDesc1": "Mempresentasikan proposal tugas akhir saya.",
    "milestoneDesc2": "Menyelesaikan sidang akhir tugas akhir saya.",
    "milestoneDesc3": "Merayakan kelulusan saya dari Telkom University.",
    "milestoneCaption1": "Seminar Proposal Skripsi — Mempresentasikan proposal tugas akhir saya, Telkom University",
    "milestoneCaption2": "Sidang Akhir Skripsi — Menyelesaikan sidang akhir tugas akhir saya, Telkom University",
    "milestoneCaption3": "Hari Wisuda — Merayakan kelulusan saya dari Telkom University",
    "milestoneAria1": "Lihat foto Seminar Proposal Skripsi ukuran penuh",
    "milestoneAria2": "Lihat foto Sidang Akhir Skripsi ukuran penuh",
    "milestoneAria3": "Lihat foto Hari Wisuda ukuran penuh",
    "milestoneSub": "Telkom University · Perjalanan Belajar",
    "gallery": {
      "ariaLabel": "Galeri foto pencapaian akademik",
      "controlsAria": "Navigasi galeri pencapaian akademik",
      "prevAria": "Foto pencapaian sebelumnya",
      "nextAria": "Foto pencapaian berikutnya",
      "dotsAria": "Pilih pencapaian akademik",
      "dotAriaTemplate": "Buka pencapaian {index}: {title}",
      "altTemplate": "Azhara Rahma Effendi — {title}",
      "comingSoon": "Foto Segera Hadir"
    },
    "certificationsHeading": "SERTIFIKASI & KREDENSIAL",
    "certificationsSub": "Kredensial Profesional Terverifikasi",
    "certificationsHint": "KLIK UNTUK MELIHAT ↗",
    "certGallery": {
      "ariaLabel": "Galeri sertifikasi dan kredensial",
      "controlsAria": "Navigasi galeri sertifikasi",
      "prevAria": "Sertifikasi sebelumnya",
      "nextAria": "Sertifikasi berikutnya",
      "dotsAria": "Pilih sertifikasi",
      "dotAriaTemplate": "Buka sertifikasi {index}: {title}",
      "altTemplate": "Pratinjau {title}"
    },
    "certifications": [
      {
        "badge": "ARSITEKTUR & TATA KELOLA",
        "date": "MEI 2025",
        "title": "Enterprise Architecture Foundation with TOGAF 10 Standard",
        "issuer": "Udemy · Instruktur: Dr. Christopher Schulz, Tobias Smuda",
        "desc": "Prinsip arsitektur enterprise, kerangka kerja TOGAF 10, tata kelola arsitektur, dan strategi.",
        "caption": "Enterprise Architecture Foundation with TOGAF 10 Standard — Sertifikat Terverifikasi dari Udemy (Selesai Mei 2025)",
        "aria": "Lihat Sertifikat TOGAF 10 ukuran penuh",
        "focusAreas": [
          "Enterprise Architecture",
          "TOGAF 10",
          "Tata Kelola Arsitektur",
          "Strategi TI"
        ]
      },
      {
        "badge": "SISTEM & DUKUNGAN TI",
        "date": "NOV 2022",
        "title": "Google IT Support Professional Certificate",
        "issuer": "Google melalui Coursera",
        "desc": "Troubleshooting, administrasi sistem, jaringan, dasar-dasar keamanan, dan infrastruktur TI.",
        "caption": "Google IT Support Professional Certificate — Sertifikat Terverifikasi dari Google melalui Coursera (Selesai November 2022)",
        "aria": "Lihat Sertifikat Google IT Support ukuran penuh",
        "focusAreas": [
          "Troubleshooting Teknis",
          "Jaringan Komputer",
          "Administrasi Sistem",
          "Dasar Keamanan Siber"
        ]
      }
    ]
  },
  "experience": {
    "ariaLabel": "Pengalaman kerja",
    "ruleNo": "03 / PERJALANAN PROFESIONAL",
    "ruleCategory": "SOLUSI ENTERPRISE & BI",
    "heading": "PENGALAMAN <em>KERJA</em>",
    "period": "JUNI 2025 — AGUSTUS 2025",
    "role": "IT Business Solutions Intern",
    "company": "PT Pertamina Hulu Rokan",
    "location": "Sistem Enterprise · Operasional Data & Tata Kelola",
    "lead": "Berkontribusi pada solusi bisnis enterprise melalui pengembangan dashboard operasional Power BI, dukungan pelaporan enterprise, serta penyusunan dokumentasi teknis untuk aplikasi internal.",
    "tabsAria": "Detail pengalaman kerja",
    "tabs": {
      "responsibilities": "TANGGUNG JAWAB",
      "tools": "ALAT & TEKNOLOGI",
      "learnings": "PEMBELAJARAN UTAMA"
    },
    "bullets": [
      "<strong>Pengembangan Dashboard Power BI:</strong> Mengembangkan dashboard operasional Power BI untuk memvisualisasikan ketersediaan material dan memantau data kehadiran karyawan guna mendukung pengambilan keputusan pimpinan.",
      "<strong>Tampilan Presensi Interaktif:</strong> Merancang dashboard kehadiran interaktif dengan tampilan pelaporan harian, mingguan, dan bulanan.",
      "<strong>Filter Data Terarah:</strong> Menerapkan filter multidimensi berdasarkan fungsi, tim, dan tanggal untuk mengefisienkan pelaporan operasional serta evaluasi tren.",
      "<strong>Dokumentasi Teknis (TKPA):</strong> Menyusun dokumentasi teknis terstandar berupa <em>Tata Kerja Penggunaan Alat (TKPA)</em> untuk prosedur operasional.",
      "<strong>Panduan Pengguna Aplikasi E-Tax:</strong> Menyusun manual pengguna akhir untuk aplikasi web E-Tax guna membantu pengguna mengakses dan memantau data faktur yang telah diproses.",
      "<strong>Alur Pelaporan Operasional:</strong> Mendukung pelaporan operasional berkala menggunakan ekstraksi basis data relasional dan data sistem enterprise."
    ],
    "tools": {
      "activelyApplied": "DITERAPKAN SECARA AKTIF",
      "activelyAppliedAria": "Alat dan teknologi yang diterapkan secara aktif",
      "exposure": "EKSPOSUR PROFESIONAL",
      "exposureAria": "Sistem yang ditemui melalui eksposur profesional",
      "activeTags": [
        "Microsoft Power BI",
        "Basis Data & SQL",
        "Dokumentasi Teknis (TKPA & Manual Pengguna)",
        "Sistem Informasi Enterprise"
      ],
      "exposureTags": [
        "MySAP ERP <em>(Eksposur)</em>",
        "Tata Kelola TI & Standar ISO <em>(Eksposur)</em>"
      ]
    },
    "learnings": [
      "<strong>Visualisasi Data Operasional:</strong> Menerjemahkan catatan operasional menjadi antarmuka pelaporan Power BI yang intuitif dan siap pakai untuk pengambilan keputusan.",
      "<strong>Alur Pelaporan Enterprise:</strong> Menata pengumpulan data dan rutinitas peninjauan berkala lintas fungsi perusahaan.",
      "<strong>Dokumentasi Teknis:</strong> Menyusun prosedur TKPA dan panduan pengguna yang komprehensif untuk menjembatani logika sistem dengan pengguna akhir.",
      "<strong>Penyelarasan Bisnis &amp; Teknologi:</strong> Menyelaraskan solusi bisnis TI dengan kebutuhan operasional enterprise dan alur kerja tim.",
      "<strong>Kesadaran Tata Kelola &amp; Kepatuhan TI:</strong> Memahami standar regulasi, prosedur operasional perusahaan, serta prinsip tata kelola data."
    ],
    "hostCompany": "PERUSAHAAN MITRA",
    "logoCaption": "PT Pertamina Hulu Rokan — Logo Resmi Perusahaan",
    "logoAria": "Lihat logo PT Pertamina Hulu Rokan ukuran penuh",
    "gallery": {
      "ariaLabel": "Galeri dokumentasi magang interaktif",
      "enlargePreview": "Perbesar Pratinjau ↗",
      "controlsAria": "Kontrol galeri",
      "prevAria": "Foto sebelumnya",
      "nextAria": "Foto berikutnya",
      "thumbGroupAria": "Pilih foto untuk ditampilkan",
      "viewFullTemplate": "Lihat {title} ukuran penuh",
      "thumbPills": [
        "01 · Utama",
        "02 · Lingkungan Kerja",
        "03 · Momen"
      ],
      "thumbArias": [
        "Pilih foto 1: Dokumentasi Magang di Lokasi",
        "Pilih foto 2: Kolaborasi Profesional",
        "Pilih foto 3: Dokumentasi Pencapaian"
      ],
      "photos": [
        {
          "alt": "Azhara Rahma Effendi saat magang IT Business Solutions di PT Pertamina Hulu Rokan",
          "title": "Dokumentasi Magang di Lokasi",
          "sub": "IT Business Solutions · PT Pertamina Hulu Rokan (Juni – Agustus 2025)",
          "caption": "Azhara Rahma Effendi — Dokumentasi Magang IT Business Solutions di PT Pertamina Hulu Rokan (Juni – Agustus 2025)"
        },
        {
          "alt": "Kolaborasi dan keterlibatan di lingkungan kerja PT Pertamina Hulu Rokan",
          "title": "Kolaborasi Profesional",
          "sub": "Lingkungan Kerja Enterprise · PT Pertamina Hulu Rokan",
          "caption": "Dokumentasi Magang & Keterlibatan Profesional — PT Pertamina Hulu Rokan"
        },
        {
          "alt": "Dokumentasi pencapaian magang di lokasi PT Pertamina Hulu Rokan",
          "title": "Dokumentasi Pencapaian",
          "sub": "Momen Pengalaman di Lokasi · PT Pertamina Hulu Rokan",
          "caption": "Dokumentasi Lapangan & Pencapaian Magang — PT Pertamina Hulu Rokan"
        }
      ]
    },
    "dashboard": {
      "kicker": "POWER BI",
      "title": "SKEMATIK DASHBOARD KONSEPTUAL",
      "badge": "KONSEP SAJA",
      "badgeAria": "Status: Konsep saja",
      "desc": "Konsep ilustratif dashboard kehadiran karyawan yang memperlihatkan tata letak pelaporan, struktur filter, dan pendekatan visualisasi yang diusulkan.",
      "viewBtn": "Lihat Skematik Dashboard",
      "hideBtn": "Sembunyikan Skematik Dashboard",
      "previewCaption": "Skematik Konseptual Dashboard Kehadiran Power BI — Konsep ilustratif pelaporan kehadiran karyawan yang menampilkan tata letak, filter multidimensi, dan pendekatan visualisasi (Hanya konsep — Bukan data aktual perusahaan)",
      "previewAlt": "Skematik Konseptual Dashboard Kehadiran Power BI",
      "previewAria": "Perbesar Skematik Dashboard Konseptual Power BI layar penuh",
      "zoomPill": "Klik untuk Perbesar Layar Penuh ↗",
      "disclosure": "<strong>Hanya ilustrasi konseptual.</strong> Bukan data aktual PT Pertamina Hulu Rokan. Seluruh angka dan grafik bersifat ilustratif."
    },
    "projectsCta": "Lihat proyek akademik terapan",
    "disclaimer": "SKEMATIK UI KONSEPTUAL · BUKAN DATA AKTUAL PERUSAHAAN"
  },
  "projects": {
    "ariaLabel": "Proyek kerja pilihan",
    "ruleNo": "04 / PROYEK PILIHAN",
    "ruleCategory": "DISIPLIN ILMU · RINGKASAN STUDI KASUS",
    "title": "PROYEK <em>PILIHAN</em>",
    "scriptTitle": "PROYEK <em>PILIHAN</em>",
    "lead": "Lima proyek akademik dan terapan di bidang tata kelola TI, analitik data & BI, rekayasa perangkat lunak, serta rekayasa proses bisnis dengan desain UI/UX.",
    "filterRowAria": "Filter proyek berdasarkan bidang",
    "carouselNavAria": "Navigasi karusel proyek",
    "prevAria": "Proyek sebelumnya",
    "nextAria": "Proyek berikutnya",
    "viewportAria": "Etalase proyek pilihan",
    "liveAll": "Menampilkan seluruh 5 proyek.",
    "liveCountSingle": "Menampilkan {count} proyek.",
    "liveCountPlural": "Menampilkan {count} proyek.",
    "filters": {
      "all": "Semua Proyek",
      "governance": "Tata Kelola TI",
      "analytics": "Data & BI",
      "engineering": "Rekayasa Perangkat Lunak",
      "systemsUx": "Analisis Bisnis & UX"
    },
    "transparencyNote": "Kartu proyek merangkum karya akademik dan pencapaian kolaboratif kuliah sesuai CV. Visual karya merupakan representasi konseptual; data internal perusahaan tidak dipublikasikan.",
    "transparencyNoteHtml": "<strong>Catatan Transparansi:</strong> Kartu proyek merangkum karya akademik dan pencapaian kolaboratif kuliah sesuai CV. Visual karya merupakan representasi konseptual; data internal perusahaan tidak dipublikasikan.",
    "viewCaseLink": "Lihat Detail Proyek",
    "artProjectPrefix": "PROYEK",
    "cardAriaTemplate": "Baca detail proyek: {title}",
    "closeModalAria": "Tutup detail proyek",
    "closeModal": "Tutup Studi Kasus Proyek",
    "standardModal": {
      "scopeHeading": "Ruang lingkup & kontribusi",
      "academicNoteLabel": "Catatan Akademik:"
    },
    "modalTabs": {
      "tab0": "Gambaran & Ruang Lingkup",
      "tab1": "Arsitektur & Metodologi",
      "tab2": "Implementasi & Sistem",
      "tab3": "Evaluasi & Hasil",
      "tab4": "Spesifikasi Teknis"
    },
    "items": {
      "adigov": {
        "type": "TATA KELOLA TI & KEPATUHAN",
        "title": "ADIGOV — Strategic Governance Assessment Tool",
        "period": "NOV 2025 — JUL 2026",
        "short": "Alat asesmen tata kelola TI terintegrasi berbasis kerangka kerja Adaptive Digital IT Governance.",
        "intro": "Proyek tugas akhir: pendekatan asesmen tata kelola TI terintegrasi yang dirancang menggunakan kerangka kerja Adaptive Digital IT Governance (ADIGOV), berfokus pada domain GOVERN untuk menjembatani strategi bisnis dan pengawasan TI.",
        "artSubtitle": "Alat Asesmen Strategis",
        "tags": [
          "Tata Kelola TI",
          "COBIT 2019",
          "ITIL 4",
          "TOGAF",
          "ISO/IEC 38500",
          "Kepatuhan"
        ],
        "bullets": [
          "Merancang indikator asesmen terstruktur pada tiga pilar strategis: Strategic Alignment, Digital Value Realization, dan Risk & Compliance Oversight.",
          "Memetakan kriteria tata kelola secara langsung ke standar dan kerangka kerja global utama: COBIT 2019, ITIL 4, TOGAF 10, dan ISO/IEC 38500.",
          "Menyusun metode asesmen untuk mengevaluasi kondisi awal tata kelola TI serta menghasilkan rekomendasi perbaikan yang selaras dengan tujuan organisasi."
        ]
      },
      "bi": {
        "type": "ANALITIK DATA & BUSINESS INTELLIGENCE",
        "title": "Business Intelligence & Process Optimization",
        "period": "MEI 2025",
        "short": "Dashboard intelijen penjualan interaktif yang terhubung ke data warehouse MySQL berbasis cloud untuk analisis KPI.",
        "intro": "Proyek mata kuliah Data Warehousing dan Business Intelligence yang mengintegrasikan penyimpanan data MySQL berbasis cloud dengan Looker Studio untuk analisis kinerja penjualan multidimensi.",
        "artSubtitle": "Looker Studio + MySQL",
        "tags": [
          "Looker Studio",
          "MySQL",
          "Aiven Cloud",
          "Data Warehousing",
          "Analitik BI"
        ],
        "bullets": [
          "Mengonfigurasi basis data MySQL berbasis cloud di Aiven Cloud dan membangun konektivitas langsung dengan Looker Studio.",
          "Memvisualisasikan KPI kinerja bisnis utama, termasuk pertumbuhan penjualan tahunan, rata-rata diskon per pelanggan, dan jumlah penjualan berdasarkan subkategori produk.",
          "Membangun tampilan dashboard interaktif dengan filter dinamis untuk menganalisis hambatan operasional dan mendukung pengambilan keputusan berbasis data."
        ]
      },
      "skillhub": {
        "type": "REKAYASA PERANGKAT LUNAK",
        "title": "SkillHub — Web-Based Coding Learning Platform",
        "period": "MAR — MEI 2025",
        "short": "Platform pembelajaran pemrograman berbasis web yang dibangun dengan Laravel dan MySQL, dilengkapi dashboard, kuis, dan pengujian otomatis.",
        "intro": "Proyek akhir kolaboratif mata kuliah Rekayasa Perangkat Lunak: aplikasi web komprehensif untuk pembelajaran pemrograman dengan ruang belajar siswa dan manajemen kursus.",
        "artSubtitle": "Platform Laravel & MySQL",
        "linkLabel": "Lihat Repositori GitHub ↗",
        "tags": [
          "Laravel",
          "MySQL",
          "Laravel Dusk",
          "Pengujian Otomatis",
          "PHP"
        ],
        "bullets": [
          "Berkontribusi langsung pada modul Dashboard Siswa dan Kuis menggunakan Laravel dan MySQL.",
          "Berkolaborasi pada modul platform lainnya termasuk kelas langsung, langganan siswa, publikasi artikel, dan pembuatan sertifikat otomatis.",
          "Melaksanakan pengujian UI dan fungsional otomatis menggunakan Laravel Dusk untuk memvalidasi alur kerja penting dan keandalan antarmuka."
        ]
      },
      "transtrack": {
        "type": "TATA KELOLA & AUDIT TI",
        "title": "Transtrack — IT Governance Capability Analysis",
        "period": "MAR — JUN 2024",
        "short": "Analisis kapabilitas dan kesenjangan tata kelola pada proses BAI11 Manage Project menggunakan COBIT 2019 dan PAM.",
        "intro": "Proyek mata kuliah Tata Kelola & Manajemen TI yang mengevaluasi tata kelola proyek enterprise pada studi kasus Transtrack menggunakan COBIT 2019 dan Process Assessment Model (PAM).",
        "artSubtitle": "Analisis Kapabilitas COBIT 2019",
        "tags": [
          "COBIT 2019",
          "PAM",
          "BAI11 Manage Project",
          "Analisis Kesenjangan",
          "Peta Jalan"
        ],
        "bullets": [
          "Menilai kapabilitas proses BAI11 (Manage Project) pada Transtrack menggunakan panduan COBIT 2019 dan Process Assessment Model (PAM).",
          "Melakukan analisis kesenjangan terhadap dokumentasi proses, produk kerja, dan kontrol tata kelola untuk menentukan tingkat kapabilitas saat ini.",
          "Merumuskan rekomendasi strategis dan menyusun peta jalan perbaikan guna memperkuat manajemen proyek enterprise dan kematangan tata kelola TI."
        ]
      },
      "istock": {
        "type": "ANALISIS BISNIS & DESAIN UI/UX",
        "title": "iStock — Procurement & Inventory Information System",
        "period": "JAN — SEP 2024",
        "short": "Usulan sistem informasi untuk MR.DIY yang didukung perancangan ulang proses BPMN, analisis simulasi, dan prototipe Figma beresolusi tinggi.",
        "intro": "Proyek akhir terintegrasi yang mencakup Rekayasa Proses Bisnis, Analisis & Perancangan Sistem Informasi, serta Desain Pengalaman Pengguna untuk operasional MR.DIY.",
        "artSubtitle": "BPMN & Prototipe Figma",
        "note": "Hasil simulasi akademik (penurunan lead time 33% dan biaya 20%); bukan hasil produksi terverifikasi.",
        "tags": [
          "BPMN",
          "Simulasi Proses",
          "Analisis Kebutuhan",
          "Desain UI/UX",
          "Figma"
        ],
        "bullets": [
          "Menganalisis dan merancang ulang alur operasional inti pada pengadaan, inventaris, rekrutmen, dan pemasaran menggunakan pemodelan proses BPMN.",
          "Menerjemahkan kebutuhan bisnis enterprise menjadi spesifikasi kebutuhan fungsional dan non-fungsional, diagram arsitektur sistem, serta prototipe UI interaktif beresolusi tinggi di Figma.",
          "Melakukan simulasi proses untuk mengevaluasi peningkatan waktu, biaya, kualitas, dan fleksibilitas.",
          "Catatan Simulasi Akademik: Hasil simulasi menunjukkan penurunan lead time pengadaan sebesar 33% dan penurunan biaya pengadaan sebesar 20% (merupakan hasil simulasi akademik, bukan hasil produksi terverifikasi)."
        ]
      }
    },
    "caseStudies": {
      "adigov": {
        "scopeNotice": "<strong>Proyek Tugas Akhir Kolaboratif:</strong> ADIGOV dikembangkan sebagai proyek tugas akhir kelompok di Telkom University yang mencakup tiga domain utama: <strong>GOVERN</strong>, <strong>MANAGE</strong>, dan <strong>ADAPT</strong>. Kontribusi individu saya berfokus secara khusus pada domain <strong>GOVERN</strong> (menjembatani strategi bisnis enterprise dengan pengawasan TI), sedangkan domain MANAGE dan ADAPT dikembangkan oleh anggota tim lainnya.",
        "highlightsKicker": "RUANG LINGKUP INDIVIDU",
        "highlightsTitle": "KONTRIBUSI UTAMA SAYA",
        "highlights": [
          {
            "title": "Arsitektur Domain GOVERN",
            "sub": "Indikator Strategic Alignment, Value & Risk"
          },
          {
            "title": "Instrumen Lembar Kerja Asesmen",
            "sub": "Pemodelan skor & analisis kesenjangan berbasis spreadsheet"
          },
          {
            "title": "Validasi Metodologis",
            "sub": "Evaluasi kegunaan & pengujian lapangan"
          }
        ],
        "tabsAria": "Bagian Studi Kasus ADIGOV",
        "tabs": [
          "GAMBARAN PROYEK",
          "KONTRIBUSI SAYA",
          "EVALUASI & PERANGKAT",
          "PEMBELAJARAN UTAMA"
        ],
        "overview": {
          "bgTitle": "Latar Belakang Proyek",
          "bgText": "Alat asesmen tata kelola TI berbasis spreadsheet yang dikembangkan sebagai bagian dari proyek tugas akhir Adaptive Digital IT Governance (ADIGOV) di Telkom University. Alat ini menerjemahkan standar tata kelola enterprise yang kompleks menjadi indikator evaluasi yang terstruktur dan terukur.",
          "ctxTitle": "Konteks Riset Akademik",
          "ctxText": "Dilaksanakan sebagai penelitian tugas akhir yang menjembatani teori tata kelola akademik dengan asesmen organisasi sektor publik. Kerangka kerja ini bertujuan menetapkan kematangan tata kelola dasar secara konsisten sambil menjaga keselarasan strategis dengan tujuan organisasi.",
          "objTitle": "Tujuan Proyek Terverifikasi",
          "objectives": [
            "<strong>Merumuskan Pilar Asesmen:</strong> Menyusun kriteria evaluasi terstruktur pada tiga dimensi strategis inti: <em>Strategic Alignment</em>, <em>Digital Value Realization</em>, dan <em>Risk &amp; Compliance Oversight</em>.",
            "<strong>Mengoperasionalkan Kerangka Kerja Global:</strong> Memetakan dan mengintegrasikan standar tata kelola industri (COBIT 2019, ITIL 4, TOGAF 10, ISO/IEC 38500) ke dalam lembar kerja asesmen yang aplikatif.",
            "<strong>Menjembatani Strategi dan Kontrol Teknis:</strong> Membantu pengambil keputusan mengevaluasi kematangan awal, mengenali celah tata kelola, dan memprioritaskan peta jalan perbaikan berbasis bukti."
          ],
          "fwTitle": "Kerangka Kerja Tata Kelola & Standar Global",
          "frameworks": [
            {
              "name": "COBIT 2019",
              "desc": "Tujuan tata kelola, penyelarasan sasaran enterprise, dan prinsip evaluasi proses."
            },
            {
              "name": "ITIL 4",
              "desc": "Service Value System, perbaikan berkelanjutan, dan penciptaan nilai bersama bagi pemangku kepentingan."
            },
            {
              "name": "TOGAF 10",
              "desc": "Tata kelola arsitektur enterprise dan prinsip penyelarasan strategis bisnis–TI."
            },
            {
              "name": "ISO/IEC 38500",
              "desc": "Tata kelola TI korporat melalui model Evaluate, Direct, dan Monitor."
            }
          ]
        },
        "contributions": {
          "intro": "Kontribusi individu langsung yang berfokus khusus pada domain <strong>GOVERN</strong> (domain MANAGE dan ADAPT dikembangkan oleh anggota tim lainnya):",
          "cards": [
            {
              "badge": "KEPEMIMPINAN DOMAIN",
              "title": "Perancangan Instrumen Domain GOVERN",
              "desc": "Merancang dan mengembangkan instrumen asesmen berbasis spreadsheet khusus pada domain GOVERN untuk mengevaluasi bagaimana organisasi mengatur strategi TI, merealisasikan nilai digital, dan menegakkan pengawasan kepatuhan."
            },
            {
              "badge": "PERUMUSAN KRITERIA",
              "title": "Pengembangan Indikator Strategis",
              "desc": "Merumuskan indikator asesmen terukur untuk Strategic Alignment, Digital Value Realization, dan Risk & Compliance Oversight, lengkap dengan metrik evaluasi serta aturan penilaian yang jelas."
            },
            {
              "badge": "SINTESIS KERANGKA KERJA",
              "title": "Pemetaan Standar Internasional",
              "desc": "Memetakan kriteria evaluasi tata kelola secara langsung ke COBIT 2019, ITIL 4, TOGAF 10, dan ISO/IEC 38500 untuk memastikan validitas teoretis dan keselarasan benchmark internasional."
            },
            {
              "badge": "PEMODELAN BUKTI",
              "title": "Penyusunan Lembar Kerja Asesmen & Validasi",
              "desc": "Membuat template evaluasi dan model validasi berbasis spreadsheet yang mendukung pencatatan bukti secara konsisten, analisis kesenjangan, serta agregasi umpan balik instrumen."
            }
          ]
        },
        "eval": {
          "delivKicker": "DOKUMEN & KELUARAN",
          "delivTitle": "HASIL KERJA PROYEK",
          "delivSubtitle": "Perangkat Asesmen & Dokumentasi Validasi",
          "doc1Badge": "TEMPLATE ASESMEN",
          "doc1Title": "Template Asesmen Tata Kelola",
          "doc1Desc": "Lembar kerja asesmen tata kelola berbasis spreadsheet yang dikembangkan untuk proyek ADIGOV.",
          "doc1Btn": "Lihat Template Asesmen",
          "doc1Aria": "Lihat Template Asesmen Tata Kelola di Google Sheets (buka di tab baru)",
          "doc2Badge": "TEMPLATE VALIDASI",
          "doc2Title": "Template Validasi Asesmen",
          "doc2Desc": "Template spreadsheet yang digunakan untuk memvalidasi hasil asesmen tata kelola ADIGOV.",
          "doc2Note": "Lembar kerja validasi penelitian akademik. Mengacu pada konteks studi di Diskominfo Jawa Barat; bukan asesmen resmi yang disahkan oleh instansi terkait.",
          "doc2Btn": "Lihat Template Validasi",
          "doc2Aria": "Lihat Template Validasi Asesmen di Google Sheets (buka di tab baru)",
          "metricsKicker": "METRIK EVALUASI",
          "metricsDomainTag": "KHUSUS DOMAIN GOVERN",
          "metricsTitle": "ADIGOV — Evaluasi Domain GOVERN",
          "metricsSubtitle": "Umpan Balik Kegunaan Instrumen Asesmen",
          "kpi1Label": "RESPONDEN",
          "kpi1Sub": "Evaluator anonim",
          "kpi2Label": "KRITERIA EVALUASI",
          "kpi2Sub": "Dimensi kegunaan",
          "kpi3Label": "RATA-RATA PENILAIAN",
          "kpi3Sub": "Umpan balik keseluruhan GOVERN",
          "chartAria": "Grafik umpan balik kegunaan asesmen domain GOVERN",
          "chartMaxLabel": "4.0 (Maks)",
          "feedback": [
            {
              "criterion": "Kejelasan & Kemudahan Dipahami",
              "note": "Rincian penilaian: 1× skor 3, 1× skor 4 (Skala 1–4)",
              "aria": "Kejelasan & Kemudahan Dipahami: 3.50 dari 4.00. Distribusi penilaian: satu skor 3, satu skor 4."
            },
            {
              "criterion": "Kepraktisan & Kemudahan Penggunaan",
              "note": "Rincian penilaian: 1× skor 3, 1× skor 4 (Skala 1–4)",
              "aria": "Kepraktisan & Kemudahan Penggunaan: 3.50 dari 4.00. Distribusi penilaian: satu skor 3, satu skor 4."
            },
            {
              "criterion": "Manfaat yang Dirasakan",
              "note": "Rincian penilaian: 1× skor 3, 1× skor 4 (Skala 1–4)",
              "aria": "Manfaat yang Dirasakan: 3.50 dari 4.00. Distribusi penilaian: satu skor 3, satu skor 4."
            }
          ],
          "explanatoryNote": "<strong>Catatan Penjelasan:</strong> Hasil menampilkan umpan balik deskriptif anonim dari dua responden yang mengevaluasi kejelasan, kepraktisan, dan manfaat instrumen asesmen domain GOVERN.",
          "disclaimer": "<strong>Penafian Metodologis:</strong> Hasil ini menggambarkan umpan balik evaluasi instrumen dan tidak merepresentasikan tingkat kematangan atau kinerja tata kelola TI organisasi.",
          "photoKicker": "DOKUMENTASI LAPANGAN",
          "photoTitle": "Dokumentasi Asesmen di Lokasi",
          "photoSubtitle": "Asesmen Domain GOVERN ADIGOV — Diskominfo Jawa Barat",
          "photoCaption": "Asesmen Domain GOVERN ADIGOV — Diskominfo Jawa Barat",
          "photoAlt": "Sesi asesmen dan peninjauan dokumentasi domain GOVERN ADIGOV di Diskominfo Jawa Barat",
          "photoAria": "Perbesar foto Dokumentasi Asesmen di Lokasi layar penuh",
          "photoZoomPill": "Klik untuk Perbesar Layar Penuh ↗",
          "photoDesc": "Sesi asesmen lapangan dan peninjauan indikator untuk domain GOVERN ADIGOV yang dilaksanakan di Diskominfo Jawa Barat.",
          "photoDisclaimer": "(Konteks studi akademik; tidak menyiratkan dukungan resmi dari instansi tuan rumah)."
        },
        "learnings": {
          "heading": "Pembelajaran Utama Proyek",
          "items": [
            {
              "title": "Menguraikan Standar Tata Kelola yang Kompleks",
              "desc": "Mempelajari cara menguraikan kerangka kerja tata kelola teoretis (COBIT, ITIL, TOGAF, ISO/IEC 38500) menjadi indikator asesmen praktis dan terukur untuk evaluasi enterprise di dunia nyata."
            },
            {
              "title": "Penyelarasan Strategis & Realisasi Nilai",
              "desc": "Memperdalam pemahaman praktis mengenai penyelarasan kapabilitas TI operasional dengan prioritas tata kelola eksekutif, pengawasan investasi digital, dan kepatuhan regulasi."
            },
            {
              "title": "Validasi Metodologis & Ketelitian Praktis",
              "desc": "Memperoleh pengalaman langsung dalam validasi instrumen asesmen, mengevaluasi kejelasan serta kegunaan indikator bersama evaluator lapangan sembari menjaga pemisahan yang jelas antara instrumen studi akademik dan pengesahan resmi organisasi."
            }
          ]
        }
      },
      "bi": {
        "scopeNotice": "<strong>Proyek Kelompok Akademik:</strong> Tugas kolaboratif mata kuliah <strong>Data Warehousing &amp; Business Intelligence</strong> di Telkom University, berfokus pada pemodelan data relasional, hosting basis data MySQL cloud di Aiven Cloud, dan visualisasi dashboard KPI penjualan eksekutif di <strong>Google Looker Studio</strong>.",
        "highlightsKicker": "RUANG LINGKUP INDIVIDU",
        "highlightsTitle": "KONTRIBUSI UTAMA SAYA",
        "highlights": [
          {
            "title": "Arsitektur Basis Data Cloud",
            "sub": "MySQL di Aiven Cloud & konektivitas langsung"
          },
          {
            "title": "Pemodelan KPI Eksekutif",
            "sub": "Metrik pertumbuhan penjualan, diskon & subkategori"
          },
          {
            "title": "Dashboard Looker Studio",
            "sub": "Filter interaktif & tampilan multidimensi"
          }
        ],
        "tabsAria": "Bagian Studi Kasus Business Intelligence",
        "tabs": [
          "GAMBARAN PROYEK",
          "KONTRIBUSI SAYA",
          "DASHBOARD & TEKNOLOGI",
          "PENGEMBANGAN & PEMBELAJARAN"
        ],
        "overview": {
          "ctxTitle": "Konteks Proyek Akademik",
          "ctxText": "Proyek akhir mata kuliah <strong>Data Warehousing &amp; Business Intelligence</strong> (Mei 2025) di Program Studi Sistem Informasi Telkom University, menampilkan rekayasa alur data cloud menyeluruh dan pelaporan eksekutif.",
          "probTitle": "Permasalahan Bisnis & Ruang Lingkup",
          "probText": "Operasional komersial multiwilayah menghadapi tantangan dalam memantau tren penjualan yang terpisah, profitabilitas produk, dan pola pemberian diskon pelanggan. Proyek ini menjawab kebutuhan akan metrik operasional terpadu untuk mengidentifikasi hambatan penjualan dan mendukung keputusan berbasis data.",
          "objTitle": "Tujuan Proyek Terverifikasi",
          "objectives": [
            "<strong>Infrastruktur Basis Data Cloud:</strong> Menyusun skema penjualan relasional ternormalisasi dan menghostingnya pada layanan terkelola MySQL Aiven Cloud.",
            "<strong>Alur Pelaporan Langsung:</strong> Membangun konektivitas aman secara real-time antara basis data MySQL cloud dan Google Looker Studio.",
            "<strong>Metrik Kinerja Eksekutif:</strong> Merancang dan memvisualisasikan KPI komersial penting, termasuk laju pertumbuhan penjualan tahunan, tingkat diskon, dan distribusi kategori.",
            "<strong>Filter Multidimensi:</strong> Menerapkan filter dimensi dinamis (rentang tanggal, lokasi geografis, lini produk) untuk mendukung analisis rincian secara cepat."
          ]
        },
        "contributions": {
          "intro": "Tanggung jawab individu langsung dalam tim kolaboratif business intelligence:",
          "cards": [
            {
              "badge": "REKAYASA DATA",
              "title": "Konfigurasi Basis Data MySQL Cloud",
              "desc": "Mengonfigurasi instance basis data MySQL terkelola di Aiven Cloud, mengelola tabel relasional, dan membangun koneksi langsung yang aman ke Google Looker Studio."
            },
            {
              "badge": "PEMODELAN KPI",
              "title": "Perancangan Metrik Kinerja Eksekutif",
              "desc": "Menyusun kueri agregasi SQL dan metrik terhitung untuk memvisualisasikan pertumbuhan penjualan tahunan, rata-rata tingkat diskon pelanggan, serta kuantitas penjualan per subkategori produk."
            },
            {
              "badge": "VISUALISASI & UX",
              "title": "Pengembangan Dashboard Interaktif",
              "desc": "Merancang tata letak dashboard interaktif di Google Looker Studio dengan filter dimensi dinamis (tanggal, wilayah, kategori produk) untuk menganalisis hambatan operasional dan mendukung pengambilan keputusan berbasis data."
            }
          ]
        },
        "dashboard": {
          "kicker": "ETALASE DASHBOARD",
          "title": "DASHBOARD KINERJA PENJUALAN",
          "subtitle": "Business Intelligence & Visualisasi Data",
          "caption": "Dashboard Kinerja Penjualan — Proyek akademik Business Intelligence yang dikembangkan dengan Google Looker Studio dan MySQL cloud",
          "alt": "Dashboard Kinerja Penjualan yang dikembangkan dengan Google Looker Studio menampilkan KPI penjualan, filter produk, dan visualisasi kinerja subkategori",
          "aria": "Perbesar Dashboard Kinerja Penjualan layar penuh",
          "zoomPill": "Klik untuk Perbesar Layar Penuh ↗",
          "pills": [
            "Google Looker Studio",
            "MySQL",
            "Cloud Data Warehouse",
            "Pelaporan KPI Eksekutif"
          ],
          "desc": "Rekonstruksi visual dari Dashboard Kinerja Penjualan akademik yang semula dikembangkan menggunakan Google Looker Studio. Desain dashboard ini mencakup filter tanggal, lokasi, dan produk, indikator kinerja penjualan, serta visualisasi penjualan per subkategori.",
          "disclosure": "<strong>Keterangan Rekonstruksi:</strong> Ilustrasi portofolio yang direkonstruksi dari demonstrasi proyek akademik. Dashboard langsung dan basis data aslinya sudah tidak lagi aktif.",
          "enlargeBtn": "Perbesar Pratinjau Layar Penuh",
          "enlargeAria": "Perbesar pratinjau Dashboard Kinerja Penjualan layar penuh",
          "toolsTitle": "Alat & Teknologi yang Digunakan",
          "tools": [
            {
              "name": "Google Looker Studio",
              "role": "Pembuatan dashboard, filter interaktif, pemformatan scorecard, dan perancangan visualisasi."
            },
            {
              "name": "MySQL (Aiven Cloud)",
              "role": "Instance basis data relasional berbasis cloud, pengelolaan skema, dan koneksi pelaporan langsung."
            },
            {
              "name": "Agregasi Data SQL",
              "role": "Penyusunan kueri, agregasi transaksional, dan penyiapan data dimensional."
            },
            {
              "name": "Perancangan KPI Eksekutif",
              "role": "Scorecard KPI, pelacakan pertumbuhan deret waktu, dan grafik distribusi penjualan subkategori."
            }
          ]
        },
        "learnings": [
          {
            "title": "Konektivitas & Infrastruktur Cloud BI",
            "desc": "Memperoleh kompetensi langsung dalam membangun jalur pelaporan langsung yang andal antara mesin basis data cloud (Aiven MySQL) dan platform visualisasi business intelligence."
          },
          {
            "title": "Operasionalisasi KPI Eksekutif",
            "desc": "Mempelajari cara menerjemahkan catatan relasional mentah menjadi indikator bisnis terstruktur tingkat eksekutif yang menyoroti pola kinerja komersial dan hambatan operasional."
          },
          {
            "title": "Hierarki Visual & Ergonomi",
            "desc": "Memperdalam pemahaman mengenai tata letak dashboard eksekutif, penempatan filter yang intuitif, serta kejelasan visual untuk mendukung pengambilan keputusan yang cepat."
          },
          {
            "title": "Alur Kerja Analitik Kolaboratif",
            "desc": "Berkolaborasi secara efektif bersama anggota tim untuk menyelaraskan definisi skema basis data dengan kebutuhan dashboard guna menghasilkan keluaran analitik yang padu."
          }
        ]
      },
      "istock": {
        "modalTitle": "iStock — Sistem Informasi Pengadaan & Inventaris untuk MR.DIY",
        "leadIntro": "Proyek akademik terintegrasi yang mencakup Rekayasa Proses Bisnis, Analisis & Perancangan Sistem Informasi, serta Desain Pengalaman Pengguna, berfokus pada perancangan ulang alur kerja operasional dan pemodelan prototipe beresolusi tinggi untuk MR.DIY.",
        "scopeNotice": "<strong>Proyek Akademik Terintegrasi:</strong> Tugas kuliah yang menjembatani Rekayasa Proses Bisnis, Analisis &amp; Perancangan Sistem Informasi, dan Desain UX di Telkom University. Mengevaluasi alur kerja operasional serta merancang usulan sistem manajemen pengadaan dan inventaris untuk <strong>MR.DIY</strong>.",
        "highlightsKicker": "RUANG LINGKUP INDIVIDU",
        "highlightsTitle": "KONTRIBUSI UTAMA SAYA",
        "highlights": [
          {
            "title": "Pemodelan Proses BPMN",
            "sub": "Perancangan ulang alur kerja As-Is & To-Be di Bizagi"
          },
          {
            "title": "Simulasi Proses & CQTF",
            "sub": "-33% lead time & -20% biaya pada simulasi"
          },
          {
            "title": "Analisis Kebutuhan & Prototipe UI/UX",
            "sub": "Spesifikasi sistem & prototipe interaktif Figma"
          }
        ],
        "tabsAria": "Bagian Studi Kasus iStock",
        "tabs": [
          "GAMBARAN PROYEK",
          "KONTRIBUSI SAYA",
          "PROSES & DESAIN",
          "PEMBELAJARAN UTAMA"
        ],
        "overview": {
          "ctxTitle": "Konteks Proyek Akademik",
          "ctxText": "Proyek akhir terintegrasi yang menyatukan tiga disiplin inti—<strong>Rekayasa Proses Bisnis</strong>, <strong>Analisis &amp; Perancangan Sistem Informasi</strong>, dan <strong>Desain Pengalaman Pengguna</strong> (Januari – September 2024) di Telkom University.",
          "entTitle": "Konteks Enterprise: MR.DIY",
          "entText": "Menganalisis proses operasional ritel di MR.DIY dengan menelaah serah terima prosedur antara toko cabang, gudang regional, dan tim pengadaan untuk merumuskan sistem manajemen terpadu bernama <strong>iStock</strong>.",
          "objTitle": "Tujuan Proyek Terverifikasi",
          "objectives": [
            "<strong>Mengidentifikasi Hambatan Operasional:</strong> Menelaah keterlambatan prosedural dan celah visibilitas stok pada alur pengadaan, inventaris, rekrutmen, dan pemasaran.",
            "<strong>Memodelkan &amp; Mengoptimalkan Alur Kerja:</strong> Merancang ulang proses bisnis as-is menjadi alur kerja to-be terstandar menggunakan notasi BPMN 2.0 di Bizagi Modeler.",
            "<strong>Memvalidasi melalui Simulasi:</strong> Mengukur potensi peningkatan menggunakan simulasi kejadian diskret berdasarkan kriteria Cost, Quality, Time, dan Flexibility (CQTF).",
            "<strong>Menyusun Spesifikasi Sistem:</strong> Menerjemahkan alur bisnis teroptimasi menjadi kebutuhan fungsional &amp; non-fungsional, use case, serta diagram arsitektur sistem.",
            "<strong>Merancang Prototipe UI Interaktif:</strong> Membuat wireframe berbasis pengguna di Miro dan prototipe interaktif beresolusi tinggi di Figma bagi staf toko dan gudang."
          ]
        },
        "contributions": {
          "intro": "Tanggung jawab individu langsung pada alur Analisis Bisnis dan UI/UX:",
          "cards": [
            {
              "badge": "PEMODELAN & REDESAIN PROSES",
              "title": "Analisis & Optimalisasi Alur Kerja BPMN",
              "desc": "Menganalisis dan merancang ulang alur operasional inti pada pengadaan, inventaris, rekrutmen, dan pemasaran menggunakan notasi BPMN standar di Bizagi Modeler untuk menghilangkan penundaan serah terima dan bottleneck operasional."
            },
            {
              "badge": "SIMULASI PROSES",
              "title": "Simulasi CQTF & Pemodelan Kinerja",
              "desc": "Melakukan simulasi proses kejadian diskret di Bizagi Modeler menggunakan parameter Cost, Quality, Time, dan Flexibility (CQTF), memvalidasi penurunan model sebesar 33% pada lead time pengadaan dan 20% pada biaya operasional proses."
            },
            {
              "badge": "ANALISIS KEBUTUHAN & SISTEM",
              "title": "Rekayasa Kebutuhan & Diagram Sistem",
              "desc": "Menerjemahkan kebutuhan bisnis operasional menjadi spesifikasi fungsional dan non-fungsional formal, model use case terstruktur, serta diagram alur kerja sistem untuk usulan sistem informasi iStock."
            },
            {
              "badge": "DESAIN PENGALAMAN PENGGUNA",
              "title": "Prototipe UI/UX & Pemetaan Perjalanan Pengguna",
              "desc": "Menerapkan pemetaan perjalanan pengguna, arsitektur informasi, dan prinsip desain berpusat pada pengguna untuk menyusun wireframe di Miro serta prototipe UI interaktif beresolusi tinggi di Figma bagi staf toko dan gudang."
            }
          ]
        },
        "process": {
          "cards": [
            {
              "title": "Pemodelan Proses",
              "lead": "BPMN 2.0 & Bizagi Modeler",
              "desc": "Memetakan proses swimlane as-is dan to-be lintas cabang toko, gudang pusat, dan departemen pengadaan, menetapkan titik serah terima dan gerbang persetujuan yang terstandar."
            },
            {
              "title": "Simulasi Proses",
              "lead": "Analisis Simulasi CQTF",
              "desc": "Memodelkan throughput operasional, waktu tunggu antrean, dan biaya aktivitas di Bizagi Modeler berdasarkan kriteria Cost, Quality, Time, dan Flexibility untuk memvalidasi proses hasil rancangan ulang secara objektif."
            },
            {
              "title": "Rekayasa Kebutuhan",
              "lead": "Spesifikasi Sistem & Use Case",
              "desc": "Menyusun kebutuhan fungsional & non-fungsional, spesifikasi use case, serta model aliran data yang menghubungkan proses operasional ritel dengan kapabilitas perangkat lunak."
            },
            {
              "title": "Prototipe UI/UX",
              "lead": "Prototipe Figma & Miro",
              "desc": "Membuat peta perjalanan pengguna, wireframe low-fidelity di Miro, dan prototipe interaktif berbasis komponen di Figma yang dioptimalkan untuk pencatatan data cepat di gudang dan toko ritel."
            }
          ],
          "simHeading": "Hasil Simulasi Proses (Bizagi Modeler)",
          "metrics": [
            {
              "label": "LEAD TIME PENGADAAN",
              "val": "-33%",
              "sub": "Penurunan model simulasi"
            },
            {
              "label": "BIAYA PROSES PENGADAAN",
              "val": "-20%",
              "sub": "Penurunan model simulasi"
            },
            {
              "label": "CAKUPAN PROSES",
              "val": "4 Alur",
              "sub": "Pengadaan, inventaris, rekrutmen, pemasaran"
            }
          ],
          "disclosure": "<strong>Catatan Simulasi Akademik:</strong> Angka ini (-33% lead time dan -20% biaya) merepresentasikan hasil simulasi akademik teoretis yang dimodelkan di Bizagi Modeler, bukan telemetri produksi komersial di MR.DIY."
        },
        "learnings": [
          {
            "title": "Menjembatani Analisis Bisnis dengan Desain UX",
            "desc": "Menguasai keterkaitan antara pemodelan proses bisnis (BPMN) dan desain antarmuka pengguna (Figma), memastikan setiap layar dan kolom input terhubung langsung dengan tugas proses operasional."
          },
          {
            "title": "Simulasi & Validasi Proses Secara Objektif",
            "desc": "Mempelajari pemanfaatan simulasi kejadian diskret di Bizagi Modeler dan kerangka CQTF untuk memberikan dasar kuantitatif berbasis data sebelum investasi pengembangan perangkat lunak."
          },
          {
            "title": "Ketepatan & Keterlacakan Kebutuhan",
            "desc": "Mengembangkan kemampuan menerjemahkan tantangan operasional ritel yang tidak terstruktur menjadi kebutuhan fungsional dan non-fungsional yang jelas serta dapat diverifikasi bagi tim bisnis dan pengembang."
          },
          {
            "title": "Desain Berpusat pada Pengguna di Lingkungan Cepat",
            "desc": "Memperdalam pemetaan perjalanan pengguna dan prinsip kegunaan melalui kelompok studi UI/UX serta perkuliahan, mengoptimalkan ergonomi antarmuka demi kecepatan input dan akurasi manajemen inventaris."
          }
        ]
      },
      "skillhub": {
        "scopeNotice": "<strong>Proyek Akademik Kolaboratif:</strong> Dikembangkan sebagai proyek kelompok rekayasa perangkat lunak di Telkom University. Kontribusi langsung saya berfokus pada <strong>Dashboard Siswa</strong>, <strong>Modul Kuis</strong>, dan <strong>Pengujian Otomatis dengan Laravel Dusk</strong>, berdampingan dengan fitur tim lainnya seperti kelas langsung, langganan, artikel, dan pembuatan sertifikat.",
        "highlightsKicker": "RUANG LINGKUP INDIVIDU",
        "highlightsTitle": "KONTRIBUSI UTAMA SAYA",
        "highlights": [
          {
            "title": "Dashboard Siswa",
            "sub": "Antarmuka ruang belajar & tampilan progres"
          },
          {
            "title": "Modul Kuis",
            "sub": "Asesmen evaluasi pemahaman interaktif"
          },
          {
            "title": "Pengujian Otomatis",
            "sub": "Rangkaian uji UI & fungsional Laravel Dusk"
          }
        ],
        "tabsAria": "Bagian Studi Kasus SkillHub",
        "tabs": [
          "GAMBARAN PROYEK",
          "KONTRIBUSI SAYA",
          "TEKNOLOGI UTAMA",
          "PENGEMBANGAN & PENGUJIAN"
        ],
        "overview": {
          "ctxTitle": "Konteks Proyek Akademik",
          "ctxText": "Dikembangkan sebagai proyek akhir kolaboratif untuk mata kuliah Rekayasa Perangkat Lunak (Maret – Mei 2025) di Telkom University. Proyek ini menugaskan tim mahasiswa untuk merancang, membangun, dan menguji aplikasi web edukasi dengan beragam fitur.",
          "purposeTitle": "Tujuan & Sasaran Platform",
          "purposeText": "SkillHub dirancang untuk menghadirkan pembelajaran pemrograman melalui ruang kerja belajar yang terstruktur, asesmen pemahaman interaktif, dan manajemen kursus terpusat yang menyatukan pengalaman belajar siswa dengan pengelolaan administratif.",
          "scopeTitle": "Ruang Lingkup Lengkap Platform",
          "scopeText": "Platform tim secara menyeluruh mencakup dashboard ruang kerja siswa, kuis interaktif, sesi kelas langsung, manajemen langganan, publikasi artikel, dan pembuatan sertifikat otomatis setelah penyelesaian kursus."
        },
        "contributions": {
          "intro": "Tanggung jawab individu langsung dalam tim rekayasa kolaboratif:",
          "cards": [
            {
              "badge": "FITUR UTAMA",
              "title": "Modul Dashboard Siswa",
              "desc": "Berkontribusi langsung pada arsitektur dan implementasi Dashboard Siswa menggunakan Laravel dan MySQL, menyediakan ruang belajar yang jelas bagi peserta untuk mengakses kursus terdaftar, memantau progres belajar, dan menavigasi modul platform."
            },
            {
              "badge": "FITUR UTAMA",
              "title": "Modul Kuis & Asesmen",
              "desc": "Mengembangkan modul Kuis interaktif menggunakan Laravel dan MySQL yang memungkinkan siswa mengikuti asesmen pemrograman modular, mengevaluasi pemahaman, dan mencatat hasil evaluasi."
            },
            {
              "badge": "PENJAMINAN MUTU",
              "title": "Pengujian UI & Fungsional Otomatis",
              "desc": "Menulis dan menjalankan rangkaian pengujian UI serta fungsional otomatis menggunakan Laravel Dusk untuk memvalidasi alur kerja penting, input formulir, dan keandalan antarmuka secara sistematis."
            }
          ],
          "distinction": "<strong>Batasan Ruang Lingkup:</strong> Modul platform lain—seperti integrasi siaran langsung, pemrosesan pembayaran langganan, CMS artikel, dan pembuatan PDF sertifikat—dikembangkan oleh anggota tim lainnya."
        },
        "tech": {
          "intro": "Teknologi inti yang dikelompokkan berdasarkan peran arsitektural sesuai repositori proyek dan CV:",
          "backendTitle": "Pengembangan Backend",
          "laravelDesc": "Framework Web PHP",
          "phpDesc": "Bahasa Sisi Server",
          "dbTitle": "Basis Data",
          "mysqlDesc": "Manajemen Basis Data Relasional",
          "testingTitle": "Pengujian",
          "duskDesc": "Otomatisasi Browser & Uji UI"
        },
        "dev": [
          {
            "title": "Alur Rekayasa & Implementasi",
            "desc": "Diimplementasikan menggunakan pola Model-View-Controller (MVC) Laravel dan tabel basis data relasional MySQL. Mengembangkan logika controller backend, model data, serta template tampilan untuk mendukung navigasi dashboard siswa dan pengerjaan kuis."
          },
          {
            "title": "Pengujian UI & Fungsional Otomatis",
            "desc": "Melakukan pengujian otomatis end-to-end dengan Laravel Dusk. Skrip uji tingkat browser memvalidasi alur pengguna utama—termasuk autentikasi, pemuatan data dashboard, navigasi kuis, dan pengiriman jawaban—guna menjaga stabilitas antarmuka dan mencegah regresi fungsional."
          },
          {
            "title": "Kontrol Versi Kolaboratif",
            "desc": "Berkolaborasi dalam alur kerja Git tim di GitHub, berpartisipasi dalam manajemen branch, peninjauan kode, dan pengujian berkelanjutan untuk menyelaraskan pengembangan modul antar anggota tim."
          }
        ],
        "repoBtn": "Lihat Repositori GitHub",
        "repoAria": "Lihat Repositori GitHub SkillHub (buka di tab baru)"
      },
      "transtrack": {
        "scopeNotice": "<strong>Studi Kasus Akademik Tata Kelola TI:</strong> Proyek akhir mata kuliah <strong>Tata Kelola &amp; Manajemen TI</strong> di Telkom University. Mengevaluasi kapabilitas tata kelola proyek enterprise pada studi kasus <strong>Transtrack</strong> menggunakan kerangka kerja <strong>COBIT 2019</strong> dan <strong>Process Assessment Model (PAM)</strong> untuk proses <strong>BAI11 (Manage Project)</strong>.",
        "highlightsKicker": "RUANG LINGKUP ASESMEN",
        "highlightsTitle": "EVALUASI TATA KELOLA INTI",
        "highlights": [
          {
            "title": "COBIT 2019 & PAM",
            "sub": "Asesmen kapabilitas proses BAI11 Manage Project"
          },
          {
            "title": "Dokumentasi & Analisis Kesenjangan",
            "sub": "Tinjauan bukti & celah praktik tata kelola"
          },
          {
            "title": "Peta Jalan Perbaikan",
            "sub": "Rekomendasi strategis untuk kematangan TI"
          }
        ],
        "tabsAria": "Bagian Studi Kasus Transtrack",
        "tabs": [
          "GAMBARAN PROYEK",
          "KONTRIBUSI SAYA",
          "KERANGKA KERJA & METODOLOGI",
          "PEMBELAJARAN UTAMA"
        ],
        "overview": {
          "ctxTitle": "Konteks Proyek Akademik",
          "ctxText": "Dilaksanakan sebagai tugas akhir mata kuliah <strong>Tata Kelola &amp; Manajemen TI</strong> (Maret – Juni 2024) di Program Studi Sistem Informasi Telkom University. Proyek ini menugaskan mahasiswa untuk melakukan asesmen kapabilitas TI secara teliti pada studi kasus enterprise.",
          "focusTitle": "Fokus Studi Kasus: Transtrack",
          "focusText": "Transtrack menjadi konteks empiris dalam menilai praktik manajemen proyek TI enterprise. Evaluasi berfokus pada bagaimana inisiatif proyek diatur, disetujui, dipantau, dan didokumentasikan sesuai standar internasional yang diakui.",
          "objTitle": "Tujuan Proyek Terverifikasi",
          "objectives": [
            "<strong>Menilai Kapabilitas Proses:</strong> Membandingkan kapabilitas manajemen proyek Transtrack menggunakan kerangka kerja COBIT 2019 dan Process Assessment Model (PAM).",
            "<strong>Menargetkan Domain Tata Kelola BAI11:</strong> Mengevaluasi secara khusus proses <em>BAI11 (Manage Programs and Projects / Manage Project)</em> pada pelaksanaan praktik dan produk kerja.",
            "<strong>Melakukan Analisis Kesenjangan Bukti:</strong> Menganalisis dokumentasi proses untuk mengidentifikasi ketidaksesuaian antara praktik operasional dan kriteria target tata kelola.",
            "<strong>Merumuskan Peta Jalan Perbaikan:</strong> Menyusun rekomendasi prioritas dan peta jalan yang dapat ditindaklanjuti untuk meningkatkan praktik tata kelola TI serta manajemen proyek."
          ]
        },
        "contributions": {
          "intro": "Tanggung jawab individu langsung dalam proyek asesmen tata kelola TI:",
          "cards": [
            {
              "badge": "EVALUASI INTI",
              "title": "Asesmen Kapabilitas Proses BAI11",
              "desc": "Menilai kapabilitas proses <strong>BAI11 (Manage Project)</strong> pada Transtrack menggunakan panduan COBIT 2019 dan Process Assessment Model (PAM), mengevaluasi pelaksanaan proses, praktik manajemen, dan kelengkapan produk kerja."
            },
            {
              "badge": "ANALISIS & BUKTI",
              "title": "Tinjauan Dokumentasi & Artefak Proses",
              "desc": "Memeriksa catatan operasional, dokumentasi proyek, dan artefak manajemen untuk menilai kepatuhan prosedural serta mengidentifikasi kesenjangan nyata antara praktik yang berjalan dan kriteria tata kelola standar."
            },
            {
              "badge": "PERENCANAAN STRATEGIS",
              "title": "Peta Jalan Perbaikan & Rekomendasi",
              "desc": "Mensintesis temuan menjadi peta jalan perbaikan yang aplikatif serta merumuskan rekomendasi bertahap untuk memperkuat kontrol tata kelola, standardisasi proses, dan kematangan manajemen proyek enterprise."
            }
          ]
        },
        "framework": [
          {
            "title": "Kerangka Kerja Tata Kelola TI",
            "lead": "COBIT 2019 (ISACA)",
            "desc": "Menggunakan kerangka kerja COBIT 2019 yang diakui secara global untuk tata kelola informasi dan teknologi. Berfokus khusus pada domain <strong>Build, Acquire, and Implement (BAI)</strong> dengan menganalisis proses <strong>BAI11 — Manage Programs and Projects (Manage Project)</strong>."
          },
          {
            "title": "Pendekatan Asesmen",
            "lead": "Process Assessment Model (PAM)",
            "desc": "Menerapkan panduan Process Assessment Model (PAM) berbasis standar ISO/IEC untuk menelaah aktivitas proses, bukti produk kerja, dan indikator tingkat kapabilitas secara sistematis."
          },
          {
            "title": "Metodologi Analisis",
            "lead": "Dokumentasi & Analisis Kesenjangan",
            "desc": "Membandingkan alur kerja operasional terdokumentasi dan artefak manajemen terhadap persyaratan dasar COBIT 2019 untuk mengidentifikasi defisit kapabilitas serta area risiko."
          },
          {
            "title": "Perangkat & Referensi",
            "lead": "Instrumen Evaluasi",
            "desc": "Publikasi COBIT 2019 Governance and Management Objectives, lembar kerja Process Assessment Model, serta template matriks analisis kesenjangan terstruktur."
          }
        ],
        "learnings": [
          {
            "title": "Mengoperasionalkan Kerangka Kerja Tata Kelola",
            "desc": "Memperoleh pengalaman langsung dalam menerjemahkan panduan COBIT 2019 menjadi kriteria evaluasi terstruktur dan terukur bagi lingkungan manajemen proyek enterprise."
          },
          {
            "title": "Ketelitian Asesmen Berbasis Bukti",
            "desc": "Mengembangkan kompetensi dalam menilai dokumentasi organisasi serta membedakan praktik proyek informal dengan produk kerja terkelola yang dapat diaudit."
          },
          {
            "title": "Menerjemahkan Kesenjangan ke Peta Jalan Strategis",
            "desc": "Mempelajari penyusunan peta jalan perbaikan bertahap dan praktis yang menyelaraskan rekomendasi tata kelola proyek teknis dengan kapabilitas organisasi."
          },
          {
            "title": "Fondasi untuk Riset Tata Kelola TI Lanjutan",
            "desc": "Membangun metodologi asesmen kapabilitas inti yang secara langsung menjadi landasan riset dan pengembangan selanjutnya pada kerangka asesmen tata kelola strategis <strong>ADIGOV</strong>."
          }
        ]
      }
    }
  },
  "organizations": {
    "ariaLabel": "Pengalaman organisasi dan kepemimpinan",
    "ruleNo": "06 / KEPEMIMPINAN & KETERLIBATAN",
    "ruleCategory": "PENGALAMAN ORGANISASI",
    "heading": "PENGALAMAN <em>ORGANISASI</em>",
    "lead": "Kepemimpinan, Kolaborasi & Keterlibatan Akademik",
    "filterBarAria": "Filter pengalaman organisasi berdasarkan kategori",
    "filterRowAria": "Kategori pengalaman organisasi",
    "carouselNavAria": "Navigasi karusel pengalaman organisasi",
    "prevAria": "Pengalaman sebelumnya",
    "nextAria": "Pengalaman berikutnya",
    "viewportAria": "Etalase pengalaman organisasi",
    "liveAll": "Menampilkan seluruh 6 pengalaman organisasi.",
    "liveCountSingle": "Menampilkan {count} pengalaman organisasi.",
    "liveCountPlural": "Menampilkan {count} pengalaman organisasi.",
    "closeModalAria": "Tutup detail organisasi",
    "filters": {
      "all": "Semua Pengalaman",
      "leadership": "Kepemimpinan",
      "academicResearch": "Akademik & Riset",
      "eventsCommittees": "Acara & Kepanitiaan"
    },
    "exploreBtn": "Lihat Pengalaman",
    "photos": "Foto",
    "certificate": "Sertifikat",
    "photosAndCert": "Foto + Sertifikat",
    "competencies": {
      "ariaLabel": "Kompetensi profesional yang dikembangkan",
      "label": "KOMPETENSI YANG DIKEMBANGKAN",
      "items": [
        "Kepemimpinan & Tanggung Jawab",
        "Kolaborasi Lintas Fungsi",
        "Komunikasi",
        "Berpikir Analitis"
      ]
    },
    "modalTabs": {
      "overview": "Gambaran & Ruang Lingkup",
      "contributions": "Kontribusi & Keahlian",
      "documentation": "Dokumentasi",
      "documentationCert": "Dokumentasi & Sertifikat"
    },
    "modalHeadings": {
      "verifiedCv": "Catatan CV Terverifikasi",
      "myContributions": "KONTRIBUSI UTAMA SAYA",
      "focus": "Fokus",
      "focusRoles": {
        "Leadership": "Fokus Kepemimpinan",
        "Study Group": "Fokus Kelompok Studi",
        "Study Club": "Fokus Klub Studi",
        "Committee": "Fokus Kepanitiaan",
        "Design": "Fokus Desain",
        "Research": "Fokus Riset"
      },
      "contextMandate": "Konteks Organisasi & Mandat:",
      "coreResponsibilities": "Tanggung Jawab Utama",
      "appliedCompetencies": "Kompetensi yang Diterapkan",
      "keyIndividualContributions": "Kontribusi Individu Utama",
      "detailedContributions": "Kontribusi & Inisiatif Terperinci",
      "outcomesImpact": "Capaian & Dampak Terverifikasi",
      "toolsPlatforms": "Metodologi & Perangkat yang Digunakan",
      "activityDocTitle": "Dokumentasi Foto Kegiatan",
      "labDocTitle": "Dokumentasi Kegiatan Laboratorium",
      "eventDocTitle": "Dokumentasi Foto Acara",
      "photoCounterTemplate": "Foto {current} dari {total}",
      "clickExpand": "Klik untuk memperbesar ↗",
      "clickExpandCert": "Klik untuk memperbesar sertifikat ↗",
      "clickPhotoTitle": "Klik untuk melihat foto beresolusi tinggi di lightbox",
      "clickCertTitle": "Klik untuk membuka sertifikat resmi di lightbox",
      "prevPhotoAria": "Foto sebelumnya",
      "nextPhotoAria": "Foto berikutnya",
      "thumbStripAria": "Thumbnail foto",
      "viewPhotoAriaTemplate": "Lihat foto {index}: {title}",
      "verifiedCertHeading": "Sertifikat Penyelesaian / Penugasan Terverifikasi",
      "verifiedCredential": "Kredensial Terverifikasi",
      "tablistAriaTemplate": "Tab detail {title}",
      "sourceNote": "Sumber: Catatan resmi Curriculum Vitae (CV) akademik & profesional Azhara Rahma Effendi.",
      "closeDetails": "Tutup Detail"
    },
    "cards": {
      "hmsi": {
        "roleType": "Peran Kepemimpinan",
        "period": "FEB — DES 2025",
        "role": "Koordinator Akademik, Riset & Teknologi",
        "entity": "HMSI Telkom University",
        "desc": "Mengarahkan inisiatif dukungan akademik departemen, seminar keahlian teknis, dan kelompok riset mahasiswa melalui kolaborasi terstruktur bersama pimpinan program studi Sistem Informasi.",
        "tags": [
          "Kepemimpinan Akademik",
          "Workshop Teknis",
          "Penghubung Dosen"
        ],
        "mediaCount": "4 Foto Tersedia",
        "mediaTitle": "4 foto kegiatan tersedia",
        "exploreAria": "Lihat detail pengalaman HMSI"
      },
      "sag": {
        "roleType": "Kelompok Studi Riset",
        "period": "MEI 2024",
        "role": "Kelompok Studi Proses Bisnis",
        "entity": "SAG Laboratory — Telkom University",
        "desc": "Menerapkan prinsip BPM dan Bizagi Modeler untuk memodelkan, mensimulasikan, dan mengoptimalkan alur kerja institusional serta proses enterprise.",
        "tags": [
          "Pemodelan BPMN",
          "Bizagi",
          "Simulasi Proses"
        ],
        "mediaCount": "",
        "mediaTitle": "",
        "exploreAria": "Lihat detail pengalaman SAG Laboratory"
      },
      "esd": {
        "roleType": "Kelompok Studi Desain",
        "period": "JAN — SEP 2024",
        "role": "Kelompok Studi Desain UI/UX",
        "entity": "ESD Laboratory — Telkom University",
        "desc": "Melakukan riset desain berpusat pada pengguna, pemetaan perjalanan pengguna, wireframing, dan pembuatan prototipe interaktif menggunakan Figma dan Miro.",
        "tags": [
          "Prototipe Figma",
          "Miro",
          "Perjalanan Pengguna"
        ],
        "mediaCount": "2 Foto + Sertifikat",
        "mediaTitle": "2 foto kegiatan dan sertifikat resmi tersedia",
        "exploreAria": "Lihat detail pengalaman ESD Laboratory"
      },
      "search": {
        "roleType": "Komunitas Akademik",
        "period": "NOV 2023 — SEP 2024",
        "role": "Anggota Studi Essay Club",
        "entity": "SEARCH Telkom University",
        "desc": "Berpartisipasi dalam sesi tinjauan rekan kolaboratif dan penulisan esai terstruktur untuk mempertajam argumentasi akademik dan penulisan kritis.",
        "tags": [
          "Peer Review",
          "Penulisan Akademik",
          "Analisis Kritis"
        ],
        "mediaCount": "",
        "mediaTitle": "",
        "exploreAria": "Lihat detail pengalaman SEARCH"
      },
      "eaLecture": {
        "roleType": "Panitia Acara",
        "period": "SEP 2024",
        "role": "Publikasi, Dekorasi & Dokumentasi",
        "entity": "Enterprise Architecture Public Lecture — Telkom University",
        "desc": "Merancang media promosi visual resmi dan sertifikat peserta, mengelola dokumentasi fotografi acara, serta publikasi digital.",
        "tags": [
          "Media Visual",
          "Dokumentasi Acara",
          "Publikasi Digital"
        ],
        "mediaCount": "1 Foto + 1 Sertifikat",
        "mediaTitle": "1 foto kegiatan dan 1 sertifikat tersedia",
        "exploreAria": "Lihat detail pengalaman Enterprise Architecture Public Lecture"
      },
      "jbc": {
        "roleType": "Kompetisi Nasional",
        "period": "JUL — OKT 2023",
        "role": "Divisi Penggalangan Dana",
        "entity": "Java Business Competition — Telkom University",
        "desc": "Menyusun proposal sponsorship korporat, melakukan penjangkauan mitra industri, serta membantu strategi pendanaan dan koordinasi sponsor.",
        "tags": [
          "Sponsorship Korporat",
          "Penjangkauan Mitra",
          "Penggalangan Dana"
        ],
        "mediaCount": "",
        "mediaTitle": "",
        "exploreAria": "Lihat detail pengalaman Java Business Competition"
      }
    },
    "details": {
      "hmsi": {
        "title": "Koordinator Akademik, Riset & Teknologi",
        "organization": "HMSI Telkom University",
        "period": "Feb 2025 — Des 2025",
        "category": "KEPEMIMPINAN DEPARTEMEN HIMPUNAN MAHASISWA",
        "headline": "Mengoordinasikan pengembangan akademik, inisiatif riset, dan seminar teknis bagi mahasiswa Sistem Informasi melalui kolaborasi erat bersama pimpinan program studi.",
        "keyContributions": [
          {
            "title": "Kepemimpinan Program Akademik",
            "desc": "Merencanakan dan mengarahkan workshop edukasi, sesi bimbingan kurikulum, serta inisiatif dukungan belajar bagi mahasiswa sarjana."
          },
          {
            "title": "Seminar Keahlian Teknis",
            "desc": "Memfasilitasi seminar pengembangan keterampilan teknis, diskusi rekayasa perangkat lunak, dan workshop riset mahasiswa."
          },
          {
            "title": "Penghubung Dosen & Pemangku Kepentingan",
            "desc": "Menjadi jembatan departemen antara dosen Sistem Informasi, panitia mahasiswa, dan pembicara tamu eksternal."
          }
        ],
        "summary": "Sebagai Koordinator Departemen Akademik, Riset, & Teknologi di Himpunan Mahasiswa Sistem Informasi (HMSI) Telkom University dari Februari hingga Desember 2025, memimpin inisiatif departemen untuk meningkatkan prestasi akademik mahasiswa, mengasah kompetensi teknis, dan mendorong partisipasi riset sarjana.",
        "context": "Departemen Akademik, Riset, dan Teknologi berperan sebagai katalisator akademik utama dalam Himpunan Mahasiswa Sistem Informasi, menjembatani kurikulum perkuliahan dengan kompetensi teknis yang relevan dengan industri dan agenda riset dosen.",
        "responsibilities": [
          "Mengoordinasikan program akademik departemen, workshop, seminar, dan bimbingan teknis sepanjang periode kepengurusan 2025.",
          "Berkolaborasi langsung dengan dosen dan pimpinan Program Studi Sistem Informasi Telkom University untuk menyelaraskan inisiatif mahasiswa dengan standar akademik.",
          "Memfasilitasi kelompok belajar akademik, bootcamp persiapan ujian, dan pembinaan keahlian teknis lintas angkatan mahasiswa.",
          "Memantau tingkat kehadiran program, metrik umpan balik peserta, dan capaian pembelajaran untuk mendorong perbaikan berkelanjutan."
        ],
        "skills": [
          "Kepemimpinan Program",
          "Kolaborasi Lintas Fungsi",
          "Pendampingan Akademik",
          "Komunikasi Pemangku Kepentingan",
          "Fasilitasi Workshop",
          "Manajemen Acara"
        ],
        "contributions": [
          {
            "label": "Perencanaan Program Strategis",
            "text": "Menyusun peta jalan workshop teknis sepanjang semester guna memastikan keselarasan topik dengan bidang TI terkini seperti Data Analytics, Rekayasa Perangkat Lunak, dan Enterprise Architecture."
          },
          {
            "label": "Kolaborasi dengan Dosen",
            "text": "Menyelenggarakan dialog konsultatif bersama dosen untuk mengidentifikasi tantangan belajar mahasiswa serta menghadirkan dukungan fakultas dan narasumber ahli bagi sesi pendalaman materi."
          },
          {
            "label": "Pemberdayaan & Pendampingan Mahasiswa",
            "text": "Membimbing anggota panitia junior, mendelegasikan tugas operasional, meninjau kurikulum workshop, dan menetapkan prosedur standar dokumentasi kegiatan."
          },
          {
            "label": "Dampak & Evaluasi",
            "text": "Mengumpulkan evaluasi peserta secara terstruktur pasca-kegiatan untuk mengukur tingkat kepuasan, keterlibatan, dan penguasaan materi di seluruh sesi."
          }
        ],
        "outcomes": [
          "Berhasil melaksanakan rangkaian jadwal tutorial akademik dan workshop teknis sepanjang tahun dengan tingkat kehadiran mahasiswa yang konsisten tinggi.",
          "Memperkuat jalur komunikasi antara mahasiswa sarjana dan pimpinan program studi.",
          "Memperoleh pengakuan resmi atas dedikasi kepemimpinan departemen dan kontribusi organisasi."
        ],
        "tools": [
          "Google Workspace",
          "Notion",
          "Figma",
          "Trello",
          "Zoom / Google Meet"
        ],
        "photos": [
          {
            "title": "Seminar Teknis & Forum Mahasiswa",
            "caption": "Sesi seminar mahasiswa interaktif yang memfasilitasi diskusi teknologi dan bimbingan akademik bersama peserta mahasiswa."
          },
          {
            "title": "Sesi Kolaborasi & Perencanaan Departemen",
            "caption": "Sesi kerja kolaboratif bersama pengurus himpunan mahasiswa untuk merencanakan agenda akademik dan logistik kegiatan."
          },
          {
            "title": "Pertemuan Komunitas Mahasiswa",
            "caption": "Forum mahasiswa dan pemaparan departemen yang melibatkan komunitas Sistem Informasi Telkom University."
          },
          {
            "title": "Tinjauan & Evaluasi Pencapaian Akademik",
            "caption": "Evaluasi akhir periode dan rangkuman departemen untuk meninjau capaian program serta hasil operasional."
          }
        ]
      },
      "sag": {
        "title": "Anggota Kelompok Studi Proses Bisnis",
        "organization": "SAG Laboratory — Telkom University",
        "period": "Mei 2024",
        "category": "KELOMPOK STUDI LABORATORIUM RISET AKADEMIK",
        "headline": "Menerapkan metodologi BPM dan Bizagi Modeler untuk menganalisis, memodelkan, dan mensimulasikan alur kerja enterprise di SAG Laboratory.",
        "keyContributions": [
          {
            "title": "Pemodelan Proses BPMN 2.0",
            "desc": "Menyusun model proses bisnis terstandar menggunakan Bizagi Modeler sesuai spesifikasi BPMN 2.0."
          },
          {
            "title": "Simulasi & Analisis Alur Kerja",
            "desc": "Mensimulasikan jalur alur proses, waktu siklus, dan keterbatasan sumber daya untuk mengidentifikasi bottleneck operasional."
          },
          {
            "title": "Tinjauan Arsitektur Kolaboratif",
            "desc": "Berpartisipasi dalam sesi kelompok studi laboratorium untuk mengkaji praktik terbaik arsitektur bisnis enterprise."
          }
        ],
        "summary": "Berpartisipasi aktif sebagai anggota Kelompok Studi Proses Bisnis di Software Engineering & Architecture Group (SAG) Laboratory, Telkom University pada Mei 2024, berfokus pada pemodelan proses bisnis lanjutan, simulasi alur kerja, dan konsep arsitektur enterprise.",
        "context": "SAG Laboratory berfokus pada riset rekayasa perangkat lunak, sistem enterprise, dan arsitektur bisnis, dengan menyediakan kelompok studi terstruktur agar mahasiswa memperoleh kompetensi praktis menggunakan perangkat pemodelan standar industri.",
        "responsibilities": [
          "Memodelkan alur kerja bisnis menyeluruh dan arsitektur proses menggunakan Bizagi Modeler serta standar notasi BPMN 2.0.",
          "Mensimulasikan jalur eksekusi operasional dengan menganalisis waktu antrean, alokasi sumber daya, dan efisiensi alur kerja.",
          "Merumuskan rekomendasi perbaikan proses dengan mengidentifikasi serah terima yang berulang dan hambatan operasional.",
          "Berpartisipasi dalam sesi tinjauan kolaboratif dengan mempresentasikan model alur kerja dan menindaklanjuti masukan rekan."
        ],
        "skills": [
          "Pemodelan Proses Bisnis (BPMN)",
          "Bizagi Modeler",
          "Simulasi Proses",
          "Optimalisasi Alur Kerja",
          "Analisis Kesenjangan",
          "Arsitektur Bisnis"
        ],
        "contributions": [
          {
            "label": "Dekomposisi Proses",
            "text": "Menguraikan prosedur organisasi yang kompleks ke dalam swimlane, event, gateway, serta klasifikasi aktivitas otomatis dan manual secara jelas."
          },
          {
            "label": "Simulasi & Analisis Metrik",
            "text": "Menjalankan simulasi kejadian diskret untuk mengevaluasi waktu penyelesaian, keterlambatan pemrosesan, dan tingkat utilisasi sumber daya manusia."
          },
          {
            "label": "Usulan Optimalisasi",
            "text": "Merancang model proses 'To-Be' yang menyederhanakan alur persetujuan, mengurangi waktu transisi, dan meningkatkan transparansi operasional."
          }
        ],
        "outcomes": [
          "Menyelesaikan kurikulum intensif Kelompok Studi Proses Bisnis dengan kompetensi terverifikasi dalam penggunaan Bizagi Modeler.",
          "Menunjukkan penguasaan standar BPMN 2.0, simulasi alur kerja, dan rekayasa ulang proses bisnis enterprise.",
          "Meraih sertifikat penyelesaian resmi Kelompok Studi SAG Laboratory."
        ],
        "tools": [
          "Bizagi Modeler",
          "BPMN 2.0",
          "Microsoft Visio / Diagrams.net",
          "Google Docs"
        ]
      },
      "esd": {
        "title": "Anggota Kelompok Studi Desain UI/UX",
        "organization": "ESD Laboratory — Telkom University",
        "period": "Jan 2024 — Sep 2024",
        "category": "KELOMPOK STUDI LABORATORIUM RISET AKADEMIK",
        "headline": "Melakukan riset pengalaman pengguna, wireframing, dan pembuatan prototipe interaktif menggunakan Figma dan Miro di ESD Laboratory.",
        "keyContributions": [
          {
            "title": "Desain Antarmuka Berpusat pada Pengguna",
            "desc": "Membuat wireframe, persona pengguna, dan prototipe interaktif beresolusi tinggi berdasarkan prinsip desain berpusat pada manusia."
          },
          {
            "title": "Pemetaan Perjalanan & Empati Pengguna",
            "desc": "Memetakan perjalanan pelanggan menyeluruh dan peta empati untuk mengidentifikasi titik hambatan serta kendala pengguna."
          },
          {
            "title": "Tinjauan Heuristik & Kegunaan",
            "desc": "Berpartisipasi rutin dalam sesi kritik desain untuk mengevaluasi heuristik kegunaan dan aksesibilitas komponen."
          }
        ],
        "summary": "Berpartisipasi dalam Kelompok Studi Desain UI/UX di Enterprise Systems Development (ESD) Laboratory, Telkom University dari Januari hingga September 2024, membangun keterampilan praktis mendalam di bidang riset pengguna, wireframing, desain interaksi, dan sistem desain.",
        "context": "ESD Laboratory melaksanakan riset terapan di bidang aplikasi enterprise, rekayasa perangkat lunak, dan desain produk digital melalui kelompok studi berstandar industri di bidang metodologi UI/UX.",
        "responsibilities": [
          "Melakukan riset pengguna eksploratif dengan menyusun persona pengguna, empathy map, dan rumusan masalah untuk produk digital.",
          "Merancang alur pengguna, peta situs, dan wireframe low-fidelity di Miro untuk membangun hierarki navigasi yang intuitif.",
          "Mendesain layar high-fidelity yang presisi dan sistem desain berbasis komponen di Figma.",
          "Membuat prototipe interaktif yang dapat diklik untuk mensimulasikan alur pengguna dan mikro-interaksi secara realistis.",
          "Mengikuti sesi kritik desain laboratorium, mempresentasikan rasional desain, serta menerapkan masukan dalam iterasi perbaikan."
        ],
        "skills": [
          "Figma",
          "Miro",
          "Desain UI/UX",
          "Riset Pengguna",
          "Wireframing",
          "Prototipe Interaktif",
          "Design Systems",
          "Heuristik Kegunaan"
        ],
        "contributions": [
          {
            "label": "Sistem Desain Berbasis Komponen",
            "text": "Membangun komponen UI yang dapat digunakan ulang, palet warna, skala tipografi, dan frame auto-layout di Figma guna menjaga konsistensi tata letak."
          },
          {
            "label": "Arsitektur Informasi",
            "text": "Menyusun peta perjalanan pengguna dan diagram alur terstruktur di Miro untuk mengurangi beban kognitif dan menyederhanakan alur tugas bertahap."
          },
          {
            "label": "Prototipe Interaktif",
            "text": "Mengonfigurasi transisi smart animate, varian komponen interaktif, dan alur pengguna realistis untuk validasi kegunaan."
          }
        ],
        "outcomes": [
          "Menghasilkan beragam artefak UI/UX komprehensif selama 9 bulan kurikulum kelompok studi terstruktur.",
          "Menguasai perangkat desain berstandar industri termasuk Figma dan Miro.",
          "Meraih sertifikat penyelesaian resmi Kelompok Studi ESD Laboratory."
        ],
        "tools": [
          "Figma",
          "Miro",
          "FigJam",
          "Google Slides"
        ],
        "galleryTitle": "Dokumentasi Kegiatan Laboratorium",
        "photos": [
          {
            "title": "Sesi Studio Desain UI/UX",
            "caption": "Sesi kelompok studi desain interaktif di ESD Laboratory membahas tata letak antarmuka, wireframe, dan sistem desain."
          },
          {
            "title": "Kritik Desain Kolaboratif",
            "caption": "Sesi tinjauan desain kolaboratif bersama anggota ESD Laboratory untuk mengevaluasi kegunaan prototipe dan alur pengguna."
          }
        ],
        "certificate": {
          "title": "Sertifikat Kelompok Studi ESD Laboratory",
          "subtitle": "Diterbitkan oleh Enterprise Systems Development (ESD) Laboratory, Telkom University",
          "caption": "Sertifikat Penyelesaian Resmi Kelompok Studi Desain UI/UX di ESD Laboratory (Jan — Sep 2024)."
        }
      },
      "search": {
        "title": "Anggota Studi Essay Club",
        "organization": "SEARCH Telkom University",
        "period": "Nov 2023 — Sep 2024",
        "category": "KOMUNITAS AKADEMIK & RISET",
        "headline": "Terlibat aktif dalam sesi peer-review, penyusunan struktur argumentasi akademik, dan diskusi analisis kritis di SEARCH Telkom University.",
        "keyContributions": [
          {
            "title": "Penyusunan Struktur Esai Akademik",
            "desc": "Menyusun esai argumentatif terstruktur dengan pernyataan tesis yang kuat, sitasi empiris, dan kohesi logika."
          },
          {
            "title": "Peer Review Kolaboratif",
            "desc": "Menjalankan sesi tinjauan rekan sistematis untuk mengevaluasi kejelasan gagasan, retorika persuasif, dan kekuatan bukti."
          },
          {
            "title": "Diskursus & Analisis Kritis",
            "desc": "Berpartisipasi dalam diskusi kelompok yang membahas isu teknologi, sosial-ekonomi, dan ilmiah terkini."
          }
        ],
        "summary": "Anggota aktif Essay Club Study di SEARCH (Society of Educational and Academic Research Club) Telkom University dari November 2023 hingga September 2024, mengasah kemampuan penulisan ilmiah, berpikir kritis, dan penyusunan argumen terstruktur.",
        "context": "SEARCH merupakan komunitas penulisan akademik dan ilmiah terkemuka di Telkom University yang membina keunggulan mahasiswa dalam karya tulis ilmiah, esai kompetitif, dan diskursus akademik.",
        "responsibilities": [
          "Mengikuti sesi studi esai berkala yang berfokus pada penyusunan kerangka tulisan, sintesis argumen, dan gaya bahasa akademik.",
          "Melakukan evaluasi rekan terhadap draf esai anggota lain serta memberikan umpan balik editorial yang konstruktif.",
          "Meneliti berbagai topik mulai dari tata kelola teknologi, keberlanjutan, hingga sistem sosial-ekonomi.",
          "Mengasah teknik argumentasi analitis mengikuti kaidah penulisan akademik internasional."
        ],
        "skills": [
          "Penulisan Akademik",
          "Peer Review",
          "Berpikir Kritis",
          "Penyusunan Argumentasi",
          "Tinjauan Literatur",
          "Umpan Balik Editorial"
        ],
        "contributions": [
          {
            "label": "Pengembangan Esai Analitis",
            "text": "Menulis esai terstruktur yang menekankan alur logika runtut, sanggahan argumen tandingan, dan sintesis bukti."
          },
          {
            "label": "Peer Review Konstruktif",
            "text": "Meninjau dan memberikan masukan penyuntingan substantif pada draf esai untuk meningkatkan koherensi, gaya akademik, dan keselarasan tesis."
          },
          {
            "label": "Ideasi Kolaboratif",
            "text": "Berkolaborasi bersama anggota klub untuk merumuskan kerangka topik, menelaah makalah penelitian, dan menyempurnakan penyampaian presentasi."
          }
        ],
        "outcomes": [
          "Memperdalam ketajaman analisis dan kelancaran penulisan akademik yang mendukung langsung tugas perkuliahan dan penyusunan publikasi riset.",
          "Berkontribusi secara konsisten selama 10 bulan dalam workshop penulisan mingguan dan kelompok tinjauan esai."
        ],
        "tools": [
          "Google Docs",
          "Mendeley / Zotero",
          "Grammarly",
          "Notion"
        ]
      },
      "ea-lecture": {
        "title": "Anggota Divisi Publikasi, Dekorasi & Dokumentasi",
        "organization": "Enterprise Architecture Public Lecture — Telkom University",
        "period": "Sep 2024",
        "category": "PANITIA PENYELENGGARA ACARA AKADEMIK",
        "headline": "Merancang aset media visual resmi, sertifikat peserta, serta mengelola dokumentasi fotografi langsung pada Enterprise Architecture Public Lecture.",
        "keyContributions": [
          {
            "title": "Desain Aset Promosi",
            "desc": "Membuat poster promosi resmi dan aset visual yang selaras dengan panduan desain universitas."
          },
          {
            "title": "Desain Sertifikat Acara",
            "desc": "Merancang dan menerbitkan sertifikat kehadiran resmi bagi pembicara utama dan peserta."
          },
          {
            "title": "Dokumentasi Fotografi Langsung",
            "desc": "Mengabadikan liputan foto beresolusi tinggi selama sesi kuliah utama, diskusi audiens, dan tanya jawab."
          }
        ],
        "summary": "Bertugas sebagai anggota aktif Divisi Publikasi, Dekorasi, dan Dokumentasi (Pubdekdok) dalam kegiatan Enterprise Architecture Public Lecture yang diselenggarakan di Telkom University pada September 2024.",
        "context": "Kuliah umum ini menghadirkan praktisi enterprise architecture terkemuka yang memaparkan kerangka kerja TOGAF modern dan transformasi digital enterprise kepada mahasiswa dan dosen.",
        "responsibilities": [
          "Merancang materi promosi visual termasuk poster digital, spanduk media sosial, dan latar panggung.",
          "Menyusun format dan memproduksi sertifikat partisipasi resmi bagi pembicara utama dan seluruh peserta.",
          "Mengelola dokumentasi fotografi secara langsung sepanjang sesi pemaparan materi dan tanya jawab.",
          "Mengarsipkan dan menata aset visual beresolusi tinggi untuk distribusi media sosial departemen serta pelaporan pasca-acara."
        ],
        "skills": [
          "Desain Visual",
          "Fotografi Acara",
          "Manajemen Aset Digital",
          "Tipografi & Tata Letak",
          "Diseminasi Media Sosial"
        ],
        "contributions": [
          {
            "label": "Produksi Desain",
            "text": "Menghasilkan materi identitas visual yang seragam mulai dari pengumuman digital, latar layar, hingga kartu tanda pengenal cetak."
          },
          {
            "label": "Liputan Media",
            "text": "Mendokumentasikan presentasi pembicara utama, sesi tanya jawab interaktif, dan penyerahan cenderamata resmi."
          },
          {
            "label": "Publikasi Pasca-Acara",
            "text": "Mengkurasi dan menyelaraskan warna foto dokumentasi untuk segera didistribusikan melalui kanal institusi."
          }
        ],
        "outcomes": [
          "Menyelesaikan seluruh paket visual tepat waktu sehingga meningkatkan antusiasme peserta dan citra acara.",
          "Memastikan 100% penerbitan sertifikat peserta dan pembicara tepat waktu."
        ],
        "tools": [
          "Canva / Figma",
          "Adobe Photoshop / Lightroom",
          "Google Drive"
        ],
        "galleryTitle": "Dokumentasi Foto Acara",
        "photos": [
          {
            "title": "Dokumentasi Enterprise Architecture Public Lecture",
            "caption": "Sesi acara langsung dan partisipasi audiens dalam Enterprise Architecture Public Lecture yang diselenggarakan bersama SAG Laboratory."
          }
        ],
        "certificate": {
          "title": "Sertifikat Panitia Enterprise Architecture",
          "subtitle": "Diterbitkan oleh SAG Laboratory & Telkom University",
          "caption": "Sertifikat Apresiasi Resmi atas kontribusi dalam Divisi Publikasi, Dekorasi & Dokumentasi (Sep 2024)."
        }
      },
      "jbc": {
        "title": "Anggota Divisi Penggalangan Dana",
        "organization": "Java Business Competition — Telkom University",
        "period": "Jul 2023 — Okt 2023",
        "category": "PANITIA KOMPETISI MAHASISWA NASIONAL",
        "headline": "Menyusun proposal sponsorship korporat, melakukan penjangkauan mitra, dan mendukung strategi penggalangan dana untuk Java Business Competition.",
        "keyContributions": [
          {
            "title": "Penyusunan Proposal Sponsorship",
            "desc": "Menyusun paket sponsorship menarik yang merinci tingkatan eksposur merek, demografi peserta, dan nilai manfaat bagi mitra."
          },
          {
            "title": "Penjangkauan Mitra Korporat",
            "desc": "Menghubungi calon sponsor perusahaan, menyampaikan komunikasi penawaran, dan menegosiasikan bentuk kerja sama."
          },
          {
            "title": "Koordinasi Penggalangan Dana",
            "desc": "Berkolaborasi dengan divisi keuangan panitia untuk memantau pipeline sponsorship dan mencapai target anggaran acara."
          }
        ],
        "summary": "Berperan aktif sebagai anggota Divisi Penggalangan Dana (Dana Usaha / Sponsorship) untuk Java Business Competition (JBC) di Telkom University dari Juli hingga Oktober 2023.",
        "context": "Java Business Competition merupakan kompetisi business case dan business plan tingkat nasional unggulan yang diikuti delegasi mahasiswa dari berbagai universitas terkemuka di Indonesia.",
        "responsibilities": [
          "Menyusun paket sponsorship yang menonjolkan eksposur branding, kehadiran digital, dan manfaat aktivasi di lokasi bagi mitra perusahaan.",
          "Melakukan prospek dan membangun jalur komunikasi dengan calon sponsor korporat maupun ritel.",
          "Mengoordinasikan pemenuhan hak sponsor, termasuk penempatan logo, penyebutan promosi, dan distribusi produk.",
          "Berkolaborasi dengan pimpinan panitia untuk mendukung kemandirian pendanaan acara dan memenuhi target anggaran."
        ],
        "skills": [
          "Penjangkauan Sponsorship",
          "Penyusunan Proposal",
          "Komunikasi B2B",
          "Perencanaan Anggaran",
          "Manajemen Kemitraan",
          "Koordinasi Tim"
        ],
        "contributions": [
          {
            "label": "Penyesuaian Proposal",
            "text": "Menyesuaikan deck sponsorship dengan sektor industri target, menonjolkan peluang rekrutmen talenta muda dan penguatan citra merek."
          },
          {
            "label": "Manajemen Pipeline",
            "text": "Mengelola catatan status penjangkauan untuk memantau pengiriman proposal, tindak lanjut komunikasi, dan persetujuan kontrak."
          },
          {
            "label": "Narahubung Sponsor",
            "text": "Menjadi kontak utama yang memastikan aset merek sponsor tampil sesuai standar di seluruh media kompetisi."
          }
        ],
        "outcomes": [
          "Berkontribusi terhadap keberhasilan pendanaan kompetisi bisnis tingkat nasional dengan ratusan peserta.",
          "Memperoleh pengalaman praktis dalam komunikasi bisnis profesional, negosiasi, dan pengelolaan kerja sama sponsorship."
        ],
        "tools": [
          "Microsoft Word / Excel",
          "Google Workspace",
          "Canva",
          "WhatsApp Business / Email"
        ]
      }
    }
  },
  "skills": {
    "ruleNo": "07 / KAPABILITAS TEKNIS",
    "ruleCategory": "KEAHLIAN & PERANGKAT",
    "heading": "KEAHLIAN & <span class=\"skills-toolkit-accent\">PERANGKAT</span>",
    "lead": "Teknologi, Metodologi & Kompetensi Bidang",
    "matrixEyebrow": "MATRIKS TEKNOLOGI & KOMPETENSI",
    "countBadge": "28 Kompetensi",
    "countSingle": "{count} Kompetensi",
    "countPlural": "{count} Kompetensi",
    "cardAriaTemplate": "Lihat detail untuk {name} ({category})",
    "intro": "Alat terapan, kerangka rekayasa perangkat lunak, dan kompetensi bisnis terverifikasi yang didemonstrasikan melalui magang profesional, sistem akademik, dan penelitian.",
    "searchPlaceholder": "Cari keahlian atau teknologi…",
    "clearSearchAria": "Hapus kueri pencarian",
    "resultsCount": "Menampilkan 28 kompetensi",
    "emptyStateTitle": "Tidak ada kompetensi yang cocok",
    "emptyStateDesc": "Tidak ada keahlian yang cocok dengan pencarian Anda dalam kategori filter aktif.",
    "resetBtn": "Reset Pencarian & Filter",
    "filters": {
      "all": "Semua Keahlian",
      "businessAnalysis": "Analisis Bisnis",
      "dataBi": "Data & BI",
      "softwareEngineering": "Rekayasa Perangkat Lunak",
      "uiUx": "Desain UI/UX",
      "itGovernance": "Tata Kelola TI"
    },
    "categories": {
      "business-analysis": "Analisis Bisnis",
      "data-bi": "Data & BI",
      "software-engineering": "Rekayasa Perangkat Lunak",
      "ui-ux": "Desain UI/UX",
      "it-governance": "Tata Kelola TI"
    },
    "exploreDetails": "Lihat Detail",
    "drawer": {
      "appliedIn": "DITERAPKAN PADA:",
      "viewProject": "Lihat Proyek Terkait:",
      "viewExperience": "Lihat Pengalaman:",
      "closeAria": "Tutup detail keahlian",
      "openProjectAriaTemplate": "Buka studi kasus proyek terkait untuk {name}",
      "navExpAria": "Menuju bagian pengalaman kerja"
    },
    "items": {
      "requirements-analysis": {
        "name": "Analisis Kebutuhan",
        "applicationContext": "Spesifikasi & Elisitasi",
        "shortContext": "Spesifikasi Fungsional & Non-Fungsional",
        "description": "Menerjemahkan kebutuhan bisnis pemangku kepentingan ke dalam spesifikasi fungsional dan non-fungsional terstruktur, diagram sistem, serta spesifikasi untuk implementasi rekayasa.",
        "usageContext": "Sistem Pengadaan & Inventaris iStock (Proyek Kuliah Terintegrasi)",
        "relatedTitle": "Sistem iStock",
        "transparencyNote": ""
      },
      "bpmn-modeling": {
        "name": "Pemodelan Proses BPMN",
        "applicationContext": "Standar Alur Kerja & Notasi",
        "shortContext": "Swimlane & Gateway BPMN 2.0",
        "description": "Pemodelan proses bisnis terstandardisasi menggunakan BPMN 2.0, memetakan swimlane, aktivitas berurutan, decision gateway, serta serah terima operasional otomatis dan manual.",
        "usageContext": "Proyek Kuliah iStock & Kelompok Studi SAG Laboratory",
        "relatedTitle": "Sistem iStock",
        "transparencyNote": ""
      },
      "gap-analysis": {
        "name": "Analisis Kesenjangan",
        "applicationContext": "Asesmen Proses & Kapabilitas",
        "shortContext": "Alur Kerja As-Is vs To-Be",
        "description": "Mengevaluasi kesenjangan operasional antara prosedur As-Is saat ini dan kondisi target To-Be untuk mengidentifikasi inefisiensi, langkah berulang, serta kendala kepatuhan tata kelola.",
        "usageContext": "Analisis Tata Kelola TI Transtrack & Proyek Kuliah iStock",
        "relatedTitle": "Studi Kasus Transtrack",
        "transparencyNote": ""
      },
      "process-improvement": {
        "name": "Perbaikan Proses Bisnis",
        "applicationContext": "Optimalisasi Alur Kerja",
        "shortContext": "Analisis Biaya-Kualitas-Waktu",
        "description": "Merancang ulang proses bisnis menggunakan analisis biaya, kualitas, waktu, dan fleksibilitas; mensimulasikan skenario operasional untuk menghilangkan bottleneck dan mengoptimalkan kinerja.",
        "usageContext": "Proyek Kuliah Pengadaan & Inventaris iStock",
        "relatedTitle": "Sistem iStock",
        "transparencyNote": ""
      },
      "use-cases": {
        "name": "Pemodelan Use Case",
        "applicationContext": "Pemodelan Perilaku Sistem",
        "shortContext": "Interaksi Aktor & Alur",
        "description": "Mendefinisikan batasan sistem, peran aktor pengguna, prasyarat, alur utama, dan alur pengecualian melalui diagram serta spesifikasi use case terstruktur.",
        "usageContext": "Proyek Kuliah Sistem Pengadaan & Inventaris iStock",
        "relatedTitle": "Sistem iStock",
        "transparencyNote": ""
      },
      "user-stories": {
        "name": "User Stories",
        "applicationContext": "Skenario Fungsional Agile",
        "shortContext": "Kriteria Penerimaan",
        "description": "Merumuskan cerita fungsional berpusat pada pengguna disertai kriteria penerimaan terukur untuk menyelaraskan tim pengembang dengan kebutuhan persona pengguna.",
        "usageContext": "Proyek Kuliah Pengadaan & Inventaris iStock",
        "relatedTitle": "Sistem iStock",
        "transparencyNote": ""
      },
      "stakeholder-communication": {
        "name": "Komunikasi Pemangku Kepentingan",
        "applicationContext": "Penyelarasan Lintas Fungsi",
        "shortContext": "Penyelarasan Pengguna & Tinjauan",
        "description": "Melaksanakan wawancara pemangku kepentingan, memfasilitasi peninjauan kebutuhan, dan menjembatani ekspektasi operasional antara divisi bisnis dan pengembang teknis.",
        "usageContext": "PT Pertamina Hulu Rokan (Magang IT Business Solutions)",
        "relatedTitle": "PT Pertamina Hulu Rokan",
        "transparencyNote": ""
      },
      "uat-testing": {
        "name": "UAT & Pengujian Fungsional",
        "applicationContext": "Verifikasi & Panduan Pengguna",
        "shortContext": "Skenario Uji & TKPA",
        "description": "Menyusun skenario pengujian, memvalidasi fitur aplikasi terhadap spesifikasi, menjalankan pengujian fungsional, dan menyusun dokumentasi panduan pengguna (TKPA).",
        "usageContext": "Magang PT Pertamina Hulu Rokan & Proyek Kuliah SkillHub",
        "relatedTitle": "PT Pertamina Hulu Rokan",
        "transparencyNote": ""
      },
      "power-bi": {
        "name": "Microsoft Power BI",
        "applicationContext": "Visualisasi Dashboard Enterprise",
        "shortContext": "Pengembangan Dashboard Operasional",
        "description": "Mengembangkan dashboard operasional Power BI interaktif untuk memvisualisasikan ketersediaan material dan pemantauan kehadiran karyawan dengan filter fungsi, tim, dan tanggal.",
        "usageContext": "PT Pertamina Hulu Rokan (IT Business Solutions Intern)",
        "relatedTitle": "PT Pertamina Hulu Rokan",
        "transparencyNote": ""
      },
      "looker-studio": {
        "name": "Google Looker Studio",
        "applicationContext": "Analitik Cloud BI",
        "shortContext": "Dashboard Kinerja Penjualan",
        "description": "Merancang dashboard kinerja penjualan interaktif yang terhubung ke data warehouse MySQL cloud untuk memantau pertumbuhan penjualan tahunan, diskon, dan volume pesanan.",
        "usageContext": "Proyek Business Intelligence & Process Optimization",
        "relatedTitle": "BI & Process Optimization",
        "transparencyNote": ""
      },
      "mysql-bi": {
        "name": "MySQL",
        "applicationContext": "Data Warehousing Relasional",
        "shortContext": "Basis Data Aiven Cloud",
        "description": "Mengonfigurasi basis data relasional berbasis cloud di Aiven Cloud, mengelola tabel relasional, serta menyusun kueri analitik terstruktur yang terhubung ke Looker Studio.",
        "usageContext": "Proyek Business Intelligence & Platform Web SkillHub",
        "relatedTitle": "BI & Process Optimization",
        "transparencyNote": ""
      },
      "excel": {
        "name": "Microsoft Excel",
        "applicationContext": "Pemodelan Spreadsheet Lanjutan",
        "shortContext": "Matriks Asesmen & Analisis Data",
        "description": "Menerapkan rumus lanjutan, struktur lookup, agregasi statistik, dan perhitungan skor tata kelola TI tabular yang dikembangkan untuk kerangka kerja asesmen akademik.",
        "usageContext": "ADIGOV — Strategic Governance Assessment Tool",
        "relatedTitle": "Alat Asesmen ADIGOV",
        "transparencyNote": ""
      },
      "sql-querying": {
        "name": "SQL (Menengah)",
        "applicationContext": "Kueri & Agregasi Data",
        "shortContext": "Join Relasional & Transformasi",
        "description": "Menyusun kueri relasional tingkat menengah, multi-table join, agregasi terkelompok, dan penyaringan dataset untuk mendukung dashboard pelaporan.",
        "usageContext": "Proyek Business Intelligence & Magang PT Pertamina Hulu Rokan",
        "relatedTitle": "BI & Process Optimization",
        "transparencyNote": ""
      },
      "data-visualization": {
        "name": "Visualisasi Data",
        "applicationContext": "Perancangan KPI & Pelaporan",
        "shortContext": "Grafik Business Intelligence",
        "description": "Mengubah data multidimensi menjadi grafik eksekutif yang jelas, garis tren, peta perbandingan, dan dashboard pendukung keputusan yang aplikatif.",
        "usageContext": "Proyek Kuliah Business Intelligence & Magang Perusahaan",
        "relatedTitle": "BI & Process Optimization",
        "transparencyNote": ""
      },
      "laravel": {
        "name": "Laravel",
        "applicationContext": "Framework MVC Full-Stack",
        "shortContext": "Pengembangan Platform Belajar Web",
        "description": "Mengembangkan modul platform berbasis web menggunakan arsitektur MVC Laravel, routing, controller, template Blade, dan relasi Eloquent ORM.",
        "usageContext": "SkillHub — Web-Based Coding Learning Platform",
        "relatedTitle": "Platform SkillHub",
        "transparencyNote": ""
      },
      "php": {
        "name": "PHP",
        "applicationContext": "Rekayasa Web Backend",
        "shortContext": "Pemrograman Berorientasi Objek",
        "description": "Implementasi logika backend, pemrosesan data sisi server, autentikasi pengguna, dan aturan bisnis yang terintegrasi dalam ekosistem Laravel.",
        "usageContext": "SkillHub — Web-Based Coding Learning Platform",
        "relatedTitle": "Platform SkillHub",
        "transparencyNote": ""
      },
      "mysql-dev": {
        "name": "MySQL (Desain Basis Data)",
        "applicationContext": "Rekayasa Basis Data Relasional",
        "shortContext": "Migrasi Skema & Relasi",
        "description": "Merancang skema basis data, migrasi, batasan primary/foreign key, serta seeder untuk mendukung data pembelajaran pengguna, kuis, dan kursus.",
        "usageContext": "SkillHub — Web-Based Coding Learning Platform",
        "relatedTitle": "Platform SkillHub",
        "transparencyNote": ""
      },
      "laravel-dusk": {
        "name": "Laravel Dusk",
        "applicationContext": "Pengujian Browser & UI Otomatis",
        "shortContext": "Otomatisasi Uji End-to-End",
        "description": "Menulis skrip pengujian browser otomatis untuk memvalidasi perjalanan pengguna, interaksi dashboard, dan fungsionalitas modul kuis secara terprogram.",
        "usageContext": "SkillHub — Web-Based Coding Learning Platform",
        "relatedTitle": "Platform SkillHub",
        "transparencyNote": ""
      },
      "github": {
        "name": "GitHub",
        "applicationContext": "Kontrol Versi & Kolaborasi",
        "shortContext": "Manajemen Repositori Git",
        "description": "Kontrol versi kolaboratif, pull request, pengelolaan branch, penyelesaian konflik merge, dan dokumentasi teknis kode.",
        "usageContext": "Repositori Rekayasa Kolaboratif SkillHub",
        "relatedTitle": "Platform SkillHub",
        "transparencyNote": ""
      },
      "figma": {
        "name": "Figma",
        "applicationContext": "Prototipe UI High-Fidelity",
        "shortContext": "Design Systems & Wireframe",
        "description": "Membuat prototipe antarmuka pengguna high-fidelity interaktif, kumpulan komponen responsif, palet warna, serta alur navigasi pengguna terstruktur.",
        "usageContext": "Proyek Kuliah iStock & Kelompok Studi ESD Laboratory",
        "relatedTitle": "Sistem iStock",
        "transparencyNote": ""
      },
      "miro": {
        "name": "Miro",
        "applicationContext": "Riset Pengguna & Diagram Alur",
        "shortContext": "Pemetaan Perjalanan & Arsitektur",
        "description": "Merancang wireframe low-fidelity, diagram arsitektur informasi, customer journey map, dan peta empati untuk mengurangi hambatan pengguna.",
        "usageContext": "Proyek Kuliah iStock & Kelompok Studi ESD Laboratory",
        "relatedTitle": "Sistem iStock",
        "transparencyNote": ""
      },
      "bizagi": {
        "name": "Bizagi Modeler",
        "applicationContext": "Simulasi Proses BPMN 2.0",
        "shortContext": "Pemodelan & Simulasi Alur Kerja",
        "description": "Memodelkan alur kerja enterprise dan menjalankan simulasi kejadian diskret untuk mengukur waktu siklus, alokasi sumber daya, serta latensi serah terima operasional.",
        "usageContext": "Proyek Kuliah iStock & Kelompok Studi SAG Laboratory",
        "relatedTitle": "Sistem iStock",
        "transparencyNote": ""
      },
      "wireframing": {
        "name": "Wireframing & Prototyping",
        "applicationContext": "Desain Interaksi & Kegunaan",
        "shortContext": "Prototipe Low-to-High Fidelity",
        "description": "Menerjemahkan kebutuhan pengguna menjadi tata letak konseptual low-fidelity hingga prototipe interaktif yang dapat diklik untuk mensimulasikan interaksi digital nyata.",
        "usageContext": "Proyek Kuliah Terintegrasi iStock & ESD Laboratory",
        "relatedTitle": "Sistem iStock",
        "transparencyNote": ""
      },
      "user-journey": {
        "name": "Pemetaan Perjalanan Pengguna",
        "applicationContext": "Riset Desain Berpusat pada Pengguna",
        "shortContext": "Pemetaan Titik Sentuh & Empati",
        "description": "Memetakan titik sentuh emosional pengguna, ekspektasi, dan kendala operasional pada alur kerja pengadaan serta inventaris bertahap.",
        "usageContext": "Proyek Kuliah Terintegrasi iStock & ESD Laboratory",
        "relatedTitle": "Sistem iStock",
        "transparencyNote": ""
      },
      "cobit": {
        "name": "COBIT 2019",
        "applicationContext": "Evaluasi Akademik & Asesmen PAM",
        "shortContext": "Analisis Kapabilitas Proses",
        "description": "Menerapkan Process Assessment Model (PAM) untuk mengevaluasi kapabilitas proses BAI11 (Manage Project) pada Transtrack dan memetakan faktor desain dalam ADIGOV.",
        "usageContext": "Proyek Tugas Akhir ADIGOV & Proyek Kuliah Transtrack",
        "relatedTitle": "Studi Kasus Transtrack",
        "transparencyNote": "Pengetahuan kerangka kerja diterapkan dalam proyek akademik; tidak menunjukkan sertifikasi profesional resmi."
      },
      "itil": {
        "name": "ITIL 4",
        "applicationContext": "Pemetaan Kerangka Kerja Akademik",
        "shortContext": "Penyelarasan Service Value System",
        "description": "Memetakan prinsip manajemen layanan TI, perbaikan berkelanjutan, dan konsep rantai nilai layanan ke dalam indikator asesmen tata kelola ADIGOV.",
        "usageContext": "Proyek Tugas Akhir ADIGOV (Domain GOVERN)",
        "relatedTitle": "Alat Asesmen ADIGOV",
        "transparencyNote": "Pengetahuan kerangka kerja diterapkan dalam proyek akademik; tidak menunjukkan sertifikasi profesional resmi."
      },
      "togaf": {
        "name": "TOGAF (TOGAF 10 Standard)",
        "applicationContext": "Tata Kelola Arsitektur & Pelatihan Dasar",
        "shortContext": "Konsep Enterprise Architecture",
        "description": "Mempelajari prinsip arsitektur enterprise, tahapan Architecture Development Method (ADM), dan strategi tata kelola melalui perkuliahan serta pelatihan dasar Udemy.",
        "usageContext": "Proyek Tugas Akhir ADIGOV & Pelatihan Enterprise Architecture",
        "relatedTitle": "Alat Asesmen ADIGOV",
        "transparencyNote": "Pelatihan Enterprise Architecture Foundation diselesaikan melalui Udemy; kerangka kerja diterapkan pada proyek akademik."
      },
      "iso-iec-38500": {
        "name": "ISO/IEC 38500",
        "applicationContext": "Standar Tata Kelola TI Korporat",
        "shortContext": "Evaluate, Direct & Monitor",
        "description": "Memetakan prinsip tata kelola korporat (Evaluate, Direct, Monitor) ke dalam indikator asesmen untuk Strategic Alignment dan pengawasan Risk & Compliance.",
        "usageContext": "Proyek Tugas Akhir ADIGOV (Domain GOVERN)",
        "relatedTitle": "Alat Asesmen ADIGOV",
        "transparencyNote": "Standar internasional dipelajari dan diterapkan pada alat evaluasi akademik; tidak menunjukkan sertifikasi resmi."
      }
    }
  },
  "capabilities": {
    "ariaLabel": "Kompetensi profesional, riset, dan bahasa",
    "skillsAria": "Etalase keahlian dan teknologi",
    "skillsFilterAria": "Filter keahlian berdasarkan kategori bidang",
    "skillsGridAria": "Kartu etalase keahlian dan teknologi",
    "researchAria": "Riset akademik dan publikasi",
    "languagesAria": "Bahasa dan komunikasi global",
    "languagesCardAria": "Kefasihan multibahasa dan komunikasi",
    "ruleNo": "07 / PROFIL PROFESIONAL",
    "ruleCategory": "KOMPETENSI PROFESIONAL",
    "heading": "KOMPETENSI <em>PROFESIONAL</em>",
    "lead": "Rangkaian kompetensi multidisiplin yang mencakup analisis bisnis, analitik data, teknologi, riset, dan komunikasi.",
    "subsections": {
      "skills": "01 / KEAHLIAN & PERANGKAT",
      "research": "02 / RISET & PUBLIKASI",
      "languages": "03 / BAHASA & KOMUNIKASI"
    },
    "carousel": {
      "prevAria": "Keahlian sebelumnya",
      "nextAria": "Keahlian berikutnya",
      "navAria": "Navigasi karusel keahlian"
    }
  },
  "research": {
    "ruleNo": "08 / KARYA ILMIAH AKADEMIK",
    "ruleCategory": "RISET & PUBLIKASI",
    "heading": "RISET & <em>PUBLIKASI</em>",
    "lead": "Karya Ilmiah Akademik Peer-Reviewed",
    "badgePub": "Publikasi Riset Konferensi",
    "badgeStatus": "Diterima — Dalam Proses Publikasi",
    "paperTitle": "Design and Development of a Strategic Governance Assessment Tool for an Integrated IT Governance",
    "shortContext": "Makalah konferensi peer-reviewed independen mengenai kerangka asesmen tata kelola TI digital, keselarasan strategis, dan evaluasi kepatuhan (terpisah dari skripsi kelompok ADIGOV).",
    "context": "Karya ilmiah akademik peer-reviewed independen yang meneliti kerangka asesmen tata kelola TI digital, keselarasan strategis, dan evaluasi kepatuhan. Penelitian mandiri ini terpisah secara tegas dari tugas akhir skripsi kelompok.",
    "toggleBtn": "Lihat Ruang Lingkup Riset & Pilar Utama",
    "pillars": [
      {
        "num": "01",
        "title": "Keselarasan Strategis",
        "desc": "Menyelaraskan sasaran digital organisasi dengan model kapabilitas TI untuk memastikan penyampaian nilai bisnis yang terukur."
      },
      {
        "num": "02",
        "title": "Realisasi Nilai Digital",
        "desc": "Mengukur laba atas investasi teknologi dan mengevaluasi kematangan penyampaian layanan di seluruh unit operasional."
      },
      {
        "num": "03",
        "title": "Pengawasan Risiko & Kepatuhan",
        "desc": "Menilai kendali tata kelola, protokol kepatuhan keamanan, dan keselarasan regulasi terhadap standar internasional."
      },
      {
        "num": "04",
        "title": "Sintesis Kerangka Kerja",
        "desc": "Mengintegrasikan metrik evaluasi dari COBIT 2019 dan ISO/IEC 38500 ke dalam instrumen asesmen digital yang aplikatif."
      }
    ],
    "tags": [
      "Keselarasan Strategis",
      "Realisasi Nilai Digital",
      "Pengawasan Risiko & Kepatuhan",
      "Kerangka Kerja Tata Kelola TI"
    ],
    "sidebarHeading": "METADATA PUBLIKASI",
    "metaConference": "KONFERENSI",
    "metaManuscript": "ID MANUSKRIP",
    "metaAuthor": "PENULIS",
    "metaStatus": "STATUS",
    "statusVal": "Diterima — Dalam Proses",
    "metaPeerReview": "PEER REVIEW",
    "peerReviewVal": "Tinjauan Akademik Independen",
    "citationLabel": "SITASI RESMI (PRA-PUBLIKASI):",
    "copyBtn": "Salin Sitasi",
    "copyAria": "Salin sitasi ke papan klip",
    "copyFallback": "Tekan Ctrl+C untuk menyalin",
    "copiedBtn": "✓ Sitasi Disalin!",
    "clarificationNote": "Publikasi penelitian independen. Tidak berkaitan dengan proyek tugas akhir skripsi kelompok ADIGOV.",
    "viewDetailsBtn": "LIHAT DETAIL RISET",
    "scopeHeading": "RUANG LINGKUP RISET & PILAR UTAMA",
    "closeBtn": "Tutup Detail",
    "closeModalAria": "Tutup detail riset",
    "verifiedRecord": "Makalah Konferensi Diterima",
    "conferenceName": "INSIGHT 2026",
    "conferenceLinkAria": "Situs resmi konferensi INSIGHT 2026 (buka di tab baru)",
    "metaPublisher": "PENERBIT",
    "publisherName": "Springer",
    "publisherSeries": "Lecture Notes in Networks and Systems (LNNS)",
    "publisherStatus": "Rencana Publikasi",
    "metaIndexing": "PENGINDEKSAN",
    "indexingName": "Scopus",
    "indexingDetail": "Estimasi Terindeks",
    "indexingStatus": "Menunggu Proses Indeks",
    "manuscriptId": "INSIGHT 2026-182",
    "authorName": "Azhara Rahma Effendi",
    "sourceNote": "Publikasi riset konferensi independen. Terpisah secara tegas dari proyek tugas akhir skripsi kelompok ADIGOV."
  },
  "languages": {
    "ruleNo": "09 / KEMAMPUAN GLOBAL",
    "ruleCategory": "BAHASA & KOMUNIKASI",
    "heading": "BAHASA & <em>KOMUNIKASI</em>",
    "lead": "Kefasihan Multibahasa & Kemahiran Kerja Profesional",
    "appliedContext": "KONTEKS TERAPAN:",
    "indonesian": {
      "name": "Bahasa Indonesia",
      "nativeName": "Bahasa Indonesia",
      "levelBadge": "Penutur Asli / Fasih",
      "flagAlt": "Bendera Indonesia",
      "desc": "Kefasihan penutur asli; bahasa utama dalam perkuliahan akademik, korespondensi profesional, dokumentasi resmi, dan pelaporan teknis.",
      "chips": [
        "Riset Akademik & Skripsi",
        "Pelaporan Eksekutif",
        "Presentasi Pemangku Kepentingan"
      ]
    },
    "english": {
      "name": "Bahasa Inggris",
      "nativeName": "Kemahiran Kerja Profesional",
      "levelBadge": "Kemahiran Kerja",
      "flagAlt": "Bendera Britania Raya",
      "desc": "Kemahiran kerja profesional; membaca dan menganalisis kerangka tata kelola TI internasional (COBIT, ITIL, TOGAF), menyusun dokumentasi teknis, dan komunikasi lintas fungsi.",
      "chips": [
        "Kerangka Tata Kelola TI",
        "Dokumentasi Teknis",
        "Kolaborasi Lintas Fungsi"
      ]
    }
  },
  "contact": {
    "by": "OLEH AZHARA RAHMA EFFENDI",
    "tagline": "MARI BEKERJA SAMA",
    "scriptTitle": "Terima Kasih",
    "subtext": "MARI UBAH IDE MENJADI SESUATU YANG BERMAKNA.",
    "generalCvBtn": "CV UMUM ↓",
    "baCvBtn": "CV BUSINESS ANALYST ↓",
    "ruleNo": "08 / HUBUNGI SAYA",
    "ruleCategory": "KONTAK & TERHUBUNG",
    "heading": "MARI <em>TERHUBUNG</em>",
    "intro": "Saya terbuka untuk peluang sebagai IT Business Analyst, IT GRC, Technology Consulting, dan peran terkait lainnya, serta kolaborasi profesional yang bermakna.",
    "channelsAria": "Kontak langsung dan profil profesional",
    "channels": {
      "emailLabel": "EMAIL",
      "emailValue": "azhararhm.e13@gmail.com",
      "emailAria": "Kirim email ke azhararhm.e13@gmail.com",
      "linkedinLabel": "LINKEDIN",
      "linkedinValue": "linkedin.com/in/azhararhma",
      "linkedinAria": "Kunjungi profil LinkedIn Azhara Rahma Effendi (buka di tab baru)",
      "instagramLabel": "INSTAGRAM",
      "instagramValue": "@azhararhma",
      "instagramAria": "Kunjungi profil Instagram Azhara Rahma Effendi @azhararhma (buka di tab baru)",
      "phoneLabel": "TELEPON / WHATSAPP",
      "phoneValue": "+62 823-7295-0627",
      "whatsappAria": "Buka obrolan WhatsApp dengan Azhara Rahma Effendi di +62 823-7295-0627 (buka di tab baru)",
      "whatsappBtn": "WhatsApp ↗",
      "callBtn": "Telepon",
      "callBtnAria": "Hubungi +62 823-7295-0627 secara langsung",
      "addressLabel": "ALAMAT DOMISILI",
      "addressValue": "Jl. Dr. Ciptomangunkusumo No.75,<br>Sumur Batu, Kec. Tlk. Betung Utara,<br>Kota Bandar Lampung, Lampung 35228",
      "mapsBtn": "Lihat di Peta ↗",
      "mapsAria": "Lihat alamat domisili di Google Maps (buka di tab baru)"
    },
    "docs": {
      "heading": "DOKUMEN PROFESIONAL",
      "subtitle": "Telusuri daftar riwayat hidup saya langsung di browser Anda.",
      "badgePdf": "PRATINJAU PDF",
      "cvTitle": "CV — AZHARA RAHMA EFFENDI",
      "cvDesc": "Telusuri latar belakang profesional, pengalaman business analysis, keahlian teknis, proyek akademik, dan keterlibatan organisasi saya.",
      "cvAria": "Pratinjau CV — Azhara Rahma Effendi PDF di tab browser baru",
      "previewBtn": "PRATINJAU CV"
    },
    "backToTopAria": "Kembali ke bagian atas portofolio",
    "backToTop": "KEMBALI KE ATAS ↑",
    "copyright": "© <span id=\"year\">2026</span>. Dirancang &amp; Dikembangkan oleh <strong class=\"contact-copyright-author\">Azhara Rahma Effendi</strong>"
  },
  "lightbox": {
    "closeAria": "Tutup pratinjau gambar",
    "prevAria": "Foto magang sebelumnya",
    "nextAria": "Foto magang berikutnya",
    "defaultAlt": "Pratinjau gambar"
  }
}
};

// Safe centralized translation helpers (EN fallback; never expose raw keys)
function resolveLocalePath(dict, path) {
  if (!dict || !path) return null;
  const parts = String(path).split('.');
  let cur = dict;
  for (const p of parts) {
    if (Array.isArray(cur)) {
      const idx = Number(p);
      if (Number.isInteger(idx) && idx >= 0 && idx < cur.length) {
        cur = cur[idx];
      } else {
        return null;
      }
    } else if (cur && typeof cur === 'object' && Object.prototype.hasOwnProperty.call(cur, p)) {
      cur = cur[p];
    } else {
      return null;
    }
  }
  return cur;
}

function tVal(path, lang) {
  const targetLang = lang || currentLang || 'en';
  const primary = resolveLocalePath(LOCALES[targetLang], path);
  if (primary !== null && primary !== undefined) return primary;
  if (targetLang !== 'en') {
    const fallback = resolveLocalePath(LOCALES.en, path);
    if (fallback !== null && fallback !== undefined) return fallback;
  }
  return null;
}

function t(path, fallback = '') {
  const val = tVal(path);
  return typeof val === 'string' ? val : fallback;
}

function tFmt(path, vars = {}, fallback = '') {
  let str = t(path, fallback);
  if (!str) return fallback;
  Object.keys(vars).forEach(k => {
    str = str.replaceAll(`{${k}}`, String(vars[k]));
  });
  return str;
}

// Load external locales/en.json & locales/id.json over HTTP and re-apply active language
if (typeof fetch === 'function' && location.protocol.startsWith('http')) {
  ['en', 'id'].forEach(lang => {
    fetch(`locales/${lang}.json`)
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (data && typeof data === 'object') {
          LOCALES[lang] = Object.assign(LOCALES[lang] || {}, data);
          if (lang === currentLang && typeof window.setLanguage === 'function') {
            window.setLanguage(currentLang);
          }
        }
      })
      .catch(() => { /* Fallback to embedded dictionary */ });
  });
}

const projects = [
  {
    id: 'adigov',
    no: '01',
    category: 'governance',
    type: 'IT GOVERNANCE & COMPLIANCE',
    type_id: 'TATA KELOLA TI & KEPATUHAN',
    title: 'ADIGOV — Strategic Governance Assessment Tool',
    period: 'NOV 2025 — JUL 2026',
    period_id: 'NOV 2025 — JUL 2026',
    short: 'An integrated IT governance assessment tool based on the Adaptive Digital IT Governance framework.',
    short_id: 'Alat asesmen tata kelola TI terintegrasi berbasis kerangka kerja Adaptive Digital IT Governance.',
    intro: 'Final-year project: an integrated IT governance assessment approach designed under the Adaptive Digital IT Governance (ADIGOV) framework, focusing on the GOVERN domain to bridge business strategy and IT oversight.',
    bullets: [
      'Designed structured assessment indicators across three strategic pillars: Strategic Alignment, Digital Value Realization, and Risk & Compliance Oversight.',
      'Mapped governance criteria directly to leading global standards and frameworks: COBIT 2019, ITIL 4, TOGAF 10, and ISO/IEC 38500.',
      'Established an assessment method to evaluate baseline IT governance conditions and generate actionable improvement recommendations aligned with organizational goals.'
    ],
    tags: ['IT Governance', 'COBIT 2019', 'ITIL 4', 'TOGAF', 'ISO/IEC 38500', 'Compliance'],
    art: 'art-governance',
    artText: 'ADIGOV',
    artSubtitle: 'Strategic Assessment Tool'
  },
  {
    id: 'bi',
    no: '02',
    category: 'analytics',
    type: 'DATA ANALYTICS & BUSINESS INTELLIGENCE',
    type_id: 'ANALITIK DATA & KECERDASAN BISNIS',
    title: 'Business Intelligence & Process Optimization',
    period: 'MAY 2025',
    period_id: 'MEI 2025',
    short: 'Interactive sales intelligence dashboard connected to a cloud-based MySQL data warehouse for KPI analysis.',
    short_id: 'Dashboard kecerdasan penjualan interaktif terhubung ke data warehouse MySQL cloud untuk analisis KPI.',
    intro: 'Data Warehousing and Business Intelligence course project integrating cloud-hosted MySQL data storage with Looker Studio for multidimensional sales performance analysis.',
    bullets: [
      'Configured a cloud-based MySQL database hosted on Aiven Cloud and established live connectivity with Looker Studio.',
      'Visualized critical business performance KPIs, including annual sales growth, average discount per customer, and sales quantity by product sub-category.',
      'Built interactive dashboard views with dynamic filtering to analyze operational bottlenecks and support data-driven decision-making.'
    ],
    tags: ['Looker Studio', 'MySQL', 'Aiven Cloud', 'Data Warehousing', 'BI Analytics'],
    art: 'art-analytics',
    artText: 'DATA BI',
    artSubtitle: 'Looker Studio + MySQL'
  },
  {
    id: 'skillhub',
    no: '03',
    category: 'engineering',
    type: 'SOFTWARE ENGINEERING',
    title: 'SkillHub — Web-Based Coding Learning Platform',
    period: 'MAR — MAY 2025',
    short: 'Web-based coding learning platform built with Laravel and MySQL, featuring dashboards, quizzes, and automated testing.',
    intro: 'Collaborative final project for a Software Engineering course: a comprehensive web application delivering coding education with student workspaces and course management.',
    bullets: [
      'Contributed directly to the Student Dashboard and Quiz modules using Laravel and MySQL.',
      'Collaborated on wider platform modules featuring live classes, student subscriptions, article publishing, and automated certificate generation.',
      'Conducted automated UI and functional test suites using Laravel Dusk to validate critical workflows and interface reliability.'
    ],
    tags: ['Laravel', 'MySQL', 'Laravel Dusk', 'Automated Testing', 'PHP'],
    art: 'art-engineering',
    artText: 'SKILLHUB',
    artSubtitle: 'Laravel & MySQL Platform',
    link: 'https://github.com/KEL1-PPL/SKILLHUB_KELOMPOK1',
    linkLabel: 'View GitHub Repository ↗'
  },
  {
    id: 'transtrack',
    no: '04',
    category: 'governance',
    type: 'IT GOVERNANCE & AUDIT',
    title: 'Transtrack — IT Governance Capability Analysis',
    period: 'MAR — JUN 2024',
    short: 'Capability and governance gap analysis for the BAI11 Manage Project process using COBIT 2019 and PAM.',
    intro: 'IT Governance & Management coursework evaluating enterprise project governance for the Transtrack case study using COBIT 2019 and the Process Assessment Model (PAM).',
    bullets: [
      'Assessed Transtrack\'s BAI11 (Manage Project) process capability using COBIT 2019 guidelines and the Process Assessment Model (PAM).',
      'Conducted gap analysis on process documentation, work products, and governance controls to determine current capability levels.',
      'Formulated strategic recommendations and created an improvement roadmap to strengthen enterprise project management and IT governance maturity.'
    ],
    tags: ['COBIT 2019', 'PAM', 'BAI11 Manage Project', 'Gap Analysis', 'Roadmap'],
    art: 'art-process',
    artText: 'Transtrack',
    artSubtitle: 'COBIT 2019 Capability Analysis'
  },
  {
    id: 'istock',
    no: '05',
    category: 'systems-ux',
    type: 'BUSINESS ANALYSIS & UI/UX DESIGN',
    title: 'iStock — Procurement & Inventory Information System',
    period: 'JAN — SEP 2024',
    short: 'Proposed MR.DIY information system backed by BPMN process redesign, simulation analysis, and high-fidelity Figma prototypes.',
    intro: 'Integrated final project spanning Business Process Engineering, Information Systems Analysis & Design, and User Experience Design for MR.DIY operations.',
    bullets: [
      'Analyzed and redesigned core operational workflows across procurement, inventory, recruitment, and marketing using BPMN process modeling.',
      'Translated enterprise business needs into functional and non-functional requirements, system architecture diagrams, and high-fidelity interactive UI prototypes in Figma.',
      'Conducted process simulation evaluating time, cost, quality, and flexibility improvements.',
      'Academic Simulation Note: Simulation results indicated a 33% reduction in procurement lead time and a 20% reduction in procurement cost (these are academic simulation outcomes, not verified production results).'
    ],
    tags: ['BPMN', 'Process Simulation', 'Requirements Analysis', 'UI/UX Design', 'Figma'],
    art: 'art-ux',
    artText: 'iStock',
    artSubtitle: 'BPMN & Figma Prototype',
    note: 'Academic simulation outcomes (33% lead time, 20% cost reduction); not verified production results.'
  }
];

const grid = document.querySelector('#project-grid');
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

let activeProjectCategory = 'all';
let suppressProjectCardClickUntil = 0;

// Helper to get localized project card/modal metadata
function getLocalizedProject(p) {
  const loc = tVal(`projects.items.${p.id}`) || {};
  return {
    ...p,
    type: loc.type || p.type,
    title: loc.title || p.title,
    period: loc.period || p.period,
    short: loc.short || p.short,
    intro: loc.intro || p.intro,
    bullets: Array.isArray(loc.bullets) ? loc.bullets : p.bullets,
    tags: Array.isArray(loc.tags) ? loc.tags : p.tags,
    artSubtitle: loc.artSubtitle || p.artSubtitle || '',
    linkLabel: loc.linkLabel || p.linkLabel || '',
    note: loc.note || p.note || ''
  };
}

// Render Project Cards with Bilingual Support (Phase 8H / 9O)
function renderProjectsGrid(options = {}) {
  if (!grid) return;
  const resetToFirst = Boolean(options && options.resetToFirst);
  const projectPrefix = t('projects.artProjectPrefix', 'PROJECT');
  const linkText = t('projects.viewCaseLink', 'View Case Details');

  grid.innerHTML = projects.map(rawP => {
    const p = getLocalizedProject(rawP);
    const isVisible = activeProjectCategory === 'all' || p.category === activeProjectCategory;
    const hiddenAttr = isVisible ? '' : 'hidden';
    const ariaText = tFmt('projects.cardAriaTemplate', { title: p.title }, `Read details about project: ${p.title}`);

    return `
      <button type="button" class="project-card" data-category="${p.category}" data-project="${p.id}" ${hiddenAttr} aria-label="${esc(ariaText)}">
        <div class="project-art ${p.art}">
          <div class="art-overlay"></div>
          <span class="art-no">${esc(projectPrefix)} ${p.no}</span>
          <div class="art-center">
            <span class="art-label">${esc(p.artText)}</span>
            <span class="art-sub">${esc(p.artSubtitle)}</span>
          </div>
          <span class="art-arrow" aria-hidden="true">↗</span>
        </div>
        <div class="project-body">
          <div class="project-meta-row">
            <span class="project-type-badge">${esc(p.type)}</span>
            <span class="project-period">${esc(p.period)}</span>
          </div>
          <h3 class="project-title">${esc(p.title)}</h3>
          <p class="project-desc">${esc(p.short)}</p>
          <div class="project-tags-mini">
            ${p.tags.slice(0, 3).map(tag => `<span>${esc(tag)}</span>`).join('')}
            ${p.tags.length > 3 ? `<span class="more-tag">+${p.tags.length - 3}</span>` : ''}
          </div>
          <span class="project-card-link">${esc(linkText)} <span>→</span></span>
        </div>
      </button>
    `;
  }).join('');

  if (typeof window.__syncProjectsCarousel === 'function') {
    window.__syncProjectsCarousel(resetToFirst);
  }
}

// Initial Project Cards Render
renderProjectsGrid({ resetToFirst: true });

// ==========================================================================
// PHASE 9P: WORK PROJECTS FILTERING & CONTINUOUS INFINITE SCROLL CAROUSEL
// Smooth rAF Linear Marquee + Accessible Minimum Clones + Manual Controls
// ==========================================================================
(function initWorkProjectsCarousel() {
  if (!grid) return;

  const viewport = document.getElementById('projects-carousel-viewport');
  const carouselNav = document.getElementById('proj-carousel-nav');
  const prevBtn = document.getElementById('proj-prev-btn');
  const nextBtn = document.getElementById('proj-next-btn');
  const counterEl = document.getElementById('proj-carousel-counter');
  const filterButtons = document.querySelectorAll('.filter');
  const liveRegion = document.getElementById('filter-live-region');

  const CANONICAL_IDS = projects.map(p => p.id);
  const TOTAL_CARDS = projects.length;
  const SPEED_DESKTOP_PX_PER_SEC = 35;
  const AUTOPLAY_MOBILE_DWELL_MS = 2200;
  const MANUAL_GLIDE_MS = 480;
  const MANUAL_RESUME_SETTLE_MS = 320;
  const SPEED_RAMP_MS = 200;

  const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const isReducedMotion = () => Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  const isAllWorkActive = () => activeProjectCategory === 'all';
  const getTargetSpeed = () => SPEED_DESKTOP_PX_PER_SEC;

  let offsetPx = 0;
  let loopSpanPx = 0;
  let stepPx = 0;
  let baseRestShiftPx = 0;
  let cloneCountBuilt = 0;
  let lastDisplayedIndex = -1;

  let rafId = null;
  let lastFrameTime = 0;
  let speedRampStart = 0;
  let resumeAfterTime = 0;
  let mobileDwellStart = 0;
  let glideState = null;

  let isViewportHovered = false;
  let isNavHovered = false;
  let isTouchActive = false;
  let lastTouchInteractionAt = 0;

  function isSyntheticTouchHover(e) {
    if (e && e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents) return true;
    return Date.now() - lastTouchInteractionAt < 800;
  }

  function getOriginalCards() {
    return Array.from(grid.children).filter(
      el => el.classList && el.classList.contains('project-card') && !el.classList.contains('is-carousel-clone')
    );
  }

  function removeClones() {
    Array.from(grid.children).forEach(el => {
      if (el.classList && el.classList.contains('is-carousel-clone')) {
        el.remove();
      }
    });
    cloneCountBuilt = 0;
  }

  function getVisibleCols() {
    const cssCols = parseInt(getComputedStyle(grid).getPropertyValue('--proj-cols'), 10);
    if (cssCols > 0) return cssCols;
    if (window.innerWidth <= 767) return 1;
    if (window.innerWidth <= 1000) return 2;
    return 3;
  }

  function isSingleCardMode() {
    return getVisibleCols() === 1;
  }

  function createCardClone(sourceNode, roleClass) {
    const clone = sourceNode.cloneNode(true);
    clone.classList.add('is-carousel-clone', roleClass);
    clone.setAttribute('aria-hidden', 'true');
    clone.setAttribute('tabindex', '-1');
    clone.dataset.carouselClone = 'true';
    clone.dataset.carouselSource = sourceNode.dataset.project || '';
    clone.removeAttribute('data-project');
    clone.removeAttribute('id');
    clone.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
    clone.hidden = false;
    return clone;
  }

  function ensureClonesForCarousel() {
    const neededTrailing = Math.min(TOTAL_CARDS, getVisibleCols() + 1);
    const neededLeading = TOTAL_CARDS > 1 ? 1 : 0;
    const currentLeading = grid.querySelectorAll('.is-carousel-leading-clone').length;
    const currentTrailing = grid.querySelectorAll('.is-carousel-trailing-clone').length;
    if (currentLeading === neededLeading && currentTrailing === neededTrailing) {
      cloneCountBuilt = neededLeading + neededTrailing;
      return;
    }

    removeClones();
    const originals = getOriginalCards();
    if (neededLeading > 0 && originals.length > 0) {
      grid.insertBefore(createCardClone(originals[originals.length - 1], 'is-carousel-leading-clone'), originals[0]);
    }
    for (let i = 0; i < neededTrailing && i < originals.length; i++) {
      grid.appendChild(createCardClone(originals[i], 'is-carousel-trailing-clone'));
    }
    cloneCountBuilt = neededLeading + Math.min(neededTrailing, originals.length);
  }

  function measureTrackMetrics() {
    const originals = getOriginalCards();
    const firstLeadingClone = grid.querySelector('.is-carousel-leading-clone');
    const firstTrailingClone = grid.querySelector('.is-carousel-trailing-clone');
    const refEl = document.querySelector('#projects .proj-rule') || document.querySelector('#projects .projects-container');
    const gutterPx = refEl && viewport
      ? Math.max(0, refEl.getBoundingClientRect().left - viewport.getBoundingClientRect().left)
      : 0;
    const cardWidth = originals[0] ? originals[0].getBoundingClientRect().width : 0;
    const vpWidth = viewport ? viewport.getBoundingClientRect().width : 0;
    const desiredLeftPx = (isSingleCardMode() && vpWidth > 0 && cardWidth > 0)
      ? Math.max(0, (vpWidth - cardWidth) / 2)
      : gutterPx;

    let measured = false;
    if (originals.length > 0 && firstTrailingClone) {
      const span = firstTrailingClone.getBoundingClientRect().left - originals[0].getBoundingClientRect().left;
      if (span > 0) {
        loopSpanPx = span;
        stepPx = loopSpanPx / TOTAL_CARDS;
        measured = true;
      }
    }
    if (!measured) {
      const gap = parseFloat(getComputedStyle(grid).columnGap || getComputedStyle(grid).gap) || 30;
      stepPx = cardWidth > 0 ? cardWidth + gap : 0;
      loopSpanPx = stepPx * TOTAL_CARDS;
    }

    if (originals.length > 0 && firstLeadingClone) {
      const leadSpan = originals[0].getBoundingClientRect().left - firstLeadingClone.getBoundingClientRect().left;
      baseRestShiftPx = leadSpan > 0 ? leadSpan - desiredLeftPx : Math.max(0, stepPx - desiredLeftPx);
    } else {
      baseRestShiftPx = 0;
    }
  }

  function normalizeOffset(px) {
    if (!loopSpanPx || loopSpanPx <= 0) return 0;
    return ((px % loopSpanPx) + loopSpanPx) % loopSpanPx;
  }

  function snapOffsetToNearestSlot(px) {
    if (!stepPx || stepPx <= 0 || !loopSpanPx || loopSpanPx <= 0) return 0;
    const norm = normalizeOffset(px);
    const slot = Math.round(norm / stepPx) % TOTAL_CARDS;
    return normalizeOffset(slot * stepPx);
  }

  function applyTrackTransform(rawPx) {
    if (!grid) return;
    const shiftPx = baseRestShiftPx + rawPx;
    grid.style.transform = shiftPx === 0 ? 'translate3d(0, 0, 0)' : `translate3d(${-shiftPx.toFixed(3)}px, 0, 0)`;
  }

  function getLeadIndex(px = offsetPx) {
    if (!stepPx || stepPx <= 0) return 0;
    const norm = normalizeOffset(px);
    return Math.floor((norm + stepPx * 0.5) / stepPx) % TOTAL_CARDS;
  }

  function updateControlsUI(force = false) {
    const idx = getLeadIndex(glideState ? glideState.currentRawPx : offsetPx);
    if (counterEl && (force || idx !== lastDisplayedIndex)) {
      lastDisplayedIndex = idx;
      const pad = n => String(n).padStart(2, '0');
      counterEl.textContent = `${pad(idx + 1)} / ${pad(TOTAL_CARDS)}`;
    }
    if (force) {
      if (prevBtn) prevBtn.setAttribute('aria-label', t('projects.prevAria', 'Previous project'));
      if (nextBtn) nextBtn.setAttribute('aria-label', t('projects.nextAria', 'Next project'));
      if (carouselNav) {
        carouselNav.setAttribute('aria-label', t('projects.carouselNavAria', 'Projects carousel navigation'));
      }
      if (liveRegion) {
        if (isAllWorkActive()) {
          liveRegion.textContent = t('projects.liveAll', 'Showing all 5 projects.');
        } else {
          const visibleCount = getOriginalCards().filter(card => !card.hidden).length;
          liveRegion.textContent = tFmt(
            visibleCount === 1 ? 'projects.liveCountSingle' : 'projects.liveCountPlural',
            { count: visibleCount },
            `Showing ${visibleCount} ${visibleCount === 1 ? 'project' : 'projects'}.`
          );
        }
      }
    }
  }

  function isModalBlockingScroll() {
    const projModal = document.getElementById('project-modal');
    const lightbox = document.getElementById('image-lightbox');
    return Boolean((projModal && projModal.open) || (lightbox && lightbox.open));
  }

  function shouldScrollContinuously() {
    return (
      isAllWorkActive() &&
      TOTAL_CARDS > 1 &&
      loopSpanPx > 0 &&
      !isViewportHovered &&
      !isNavHovered &&
      !isTouchActive &&
      !document.hidden &&
      !isReducedMotion() &&
      !isModalBlockingScroll()
    );
  }

  function stopAnimationLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function tickScroll(now) {
    rafId = null;
    if (!isAllWorkActive()) return;

    const singleCard = isSingleCardMode();

    if (glideState) {
      const elapsed = now - glideState.startTime;
      const progress = Math.min(1, elapsed / glideState.durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = glideState.fromPx + (glideState.toPx - glideState.fromPx) * eased;
      glideState.currentRawPx = current;
      offsetPx = normalizeOffset(current);
      applyTrackTransform(progress < 1 ? current : (singleCard ? snapOffsetToNearestSlot(glideState.toPx) : offsetPx));
      updateControlsUI();

      if (progress < 1) {
        rafId = requestAnimationFrame(tickScroll);
        return;
      }

      offsetPx = singleCard ? snapOffsetToNearestSlot(glideState.toPx) : normalizeOffset(glideState.toPx);
      glideState = null;
      applyTrackTransform(offsetPx);
      updateControlsUI(true);
      lastFrameTime = now;
      if (singleCard) {
        mobileDwellStart = now;
      } else {
        resumeAfterTime = now + MANUAL_RESUME_SETTLE_MS;
        speedRampStart = resumeAfterTime;
      }
      if (shouldScrollContinuously()) {
        rafId = requestAnimationFrame(tickScroll);
      }
      return;
    }

    if (!shouldScrollContinuously()) {
      return;
    }

    if (singleCard) {
      if (!mobileDwellStart) {
        mobileDwellStart = now;
      }
      if (now - mobileDwellStart >= AUTOPLAY_MOBILE_DWELL_MS && stepPx > 0) {
        const slot = Math.round(normalizeOffset(offsetPx) / stepPx) % TOTAL_CARDS;
        const fromPx = normalizeOffset(slot * stepPx);
        offsetPx = fromPx;
        glideState = {
          fromPx,
          toPx: fromPx + stepPx,
          currentRawPx: fromPx,
          startTime: now,
          durationMs: MANUAL_GLIDE_MS
        };
        mobileDwellStart = 0;
      }
      rafId = requestAnimationFrame(tickScroll);
      return;
    }

    if (now < resumeAfterTime) {
      lastFrameTime = now;
      rafId = requestAnimationFrame(tickScroll);
      return;
    }

    if (!lastFrameTime) lastFrameTime = now;
    const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
    lastFrameTime = now;

    let speed = getTargetSpeed();
    if (speedRampStart > 0) {
      const rampProgress = Math.min(1, Math.max(0, (now - speedRampStart) / SPEED_RAMP_MS));
      speed *= rampProgress;
      if (rampProgress >= 1) speedRampStart = 0;
    }

    offsetPx = normalizeOffset(offsetPx + speed * dt);
    applyTrackTransform(offsetPx);
    updateControlsUI();

    rafId = requestAnimationFrame(tickScroll);
  }

  function syncScrollState(useRamp = true) {
    if (glideState) {
      if (rafId === null) {
        rafId = requestAnimationFrame(tickScroll);
      }
      return;
    }
    if (!shouldScrollContinuously()) {
      mobileDwellStart = 0;
      stopAnimationLoop();
      return;
    }
    const now = performance.now();
    lastFrameTime = now;
    if (isSingleCardMode()) {
      mobileDwellStart = now;
    } else if (useRamp && resumeAfterTime <= now) {
      speedRampStart = now;
    } else if (!useRamp) {
      speedRampStart = 0;
    }
    if (rafId === null) {
      rafId = requestAnimationFrame(tickScroll);
    }
  }

  function restoreCanonicalOrder() {
    stopAnimationLoop();
    glideState = null;
    mobileDwellStart = 0;
    removeClones();
    grid.style.transition = 'none';
    grid.style.transform = '';

    const cardsById = new Map();
    getOriginalCards().forEach(node => {
      if (node.dataset && node.dataset.project) {
        cardsById.set(node.dataset.project, node);
      }
    });
    CANONICAL_IDS.forEach(id => {
      const node = cardsById.get(id);
      if (node) grid.appendChild(node);
    });
    offsetPx = 0;
    baseRestShiftPx = 0;
    lastDisplayedIndex = -1;
    if (viewport) viewport.scrollLeft = 0;
  }

  function slideBy(delta) {
    if (!isAllWorkActive() || TOTAL_CARDS <= 1) return;
    measureTrackMetrics();
    if (!stepPx || !loopSpanPx) return;

    const dir = delta >= 0 ? 1 : -1;
    const singleCard = isSingleCardMode();
    const basePx = glideState ? normalizeOffset(glideState.toPx) : normalizeOffset(offsetPx);
    let currentDisplayPx = normalizeOffset(glideState ? glideState.currentRawPx : offsetPx);

    let targetPx;
    if (singleCard) {
      const currentSlot = Math.round(basePx / stepPx) % TOTAL_CARDS;
      targetPx = (currentSlot + dir) * stepPx;
    } else if (dir > 0) {
      const nextSlot = Math.floor(basePx / stepPx) + 1;
      targetPx = nextSlot * stepPx;
      if (targetPx - basePx < stepPx * 0.35) {
        targetPx += stepPx;
      }
    } else {
      const prevSlot = Math.floor(basePx / stepPx);
      targetPx = prevSlot * stepPx;
      if (basePx - targetPx < stepPx * 0.35) {
        targetPx -= stepPx;
      }
    }

    if (isReducedMotion()) {
      stopAnimationLoop();
      glideState = null;
      offsetPx = singleCard ? snapOffsetToNearestSlot(targetPx) : normalizeOffset(targetPx);
      applyTrackTransform(offsetPx);
      updateControlsUI(true);
      return;
    }

    let fromPx = currentDisplayPx;
    if (targetPx < 0) {
      fromPx += loopSpanPx;
      targetPx += loopSpanPx;
    } else if (dir > 0 && targetPx < fromPx) {
      targetPx += loopSpanPx;
    }

    mobileDwellStart = 0;
    glideState = {
      fromPx,
      toPx: targetPx,
      currentRawPx: fromPx,
      startTime: performance.now(),
      durationMs: MANUAL_GLIDE_MS
    };
    updateControlsUI(true);
    if (rafId === null) {
      rafId = requestAnimationFrame(tickScroll);
    }
  }

  function syncCarouselMode(resetToFirst = false) {
    if (isAllWorkActive()) {
      if (resetToFirst) {
        restoreCanonicalOrder();
      }
      getOriginalCards().forEach(card => {
        card.hidden = false;
      });
      grid.classList.add('is-carousel');
      ensureClonesForCarousel();
      if (carouselNav) carouselNav.hidden = false;
      if (viewport) viewport.scrollLeft = 0;
      measureTrackMetrics();
      if (resetToFirst) {
        offsetPx = 0;
      } else {
        offsetPx = isSingleCardMode() ? snapOffsetToNearestSlot(offsetPx) : normalizeOffset(offsetPx);
      }
      mobileDwellStart = performance.now();
      applyTrackTransform(offsetPx);
      updateControlsUI(true);
      syncScrollState(false);
    } else {
      stopAnimationLoop();
      restoreCanonicalOrder();
      grid.classList.remove('is-carousel');
      grid.style.transform = '';
      if (carouselNav) carouselNav.hidden = true;
      getOriginalCards().forEach(card => {
        card.hidden = card.dataset.category !== activeProjectCategory;
      });
      updateControlsUI(true);
    }
  }

  // Filter Buttons Interaction with Continuous Scroll Mode & Screen-Reader Live Region
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      button.classList.add('active');
      button.setAttribute('aria-pressed', 'true');
      activeProjectCategory = button.dataset.filter;

      syncCarouselMode(true);

      const visibleCount = getOriginalCards().filter(card => !card.hidden).length;
      if (liveRegion) {
        if (isAllWorkActive()) {
          liveRegion.textContent = t('projects.liveAll', 'Showing all 5 projects.');
        } else {
          liveRegion.textContent = tFmt(
            visibleCount === 1 ? 'projects.liveCountSingle' : 'projects.liveCountPlural',
            { count: visibleCount },
            `Showing ${visibleCount} ${visibleCount === 1 ? 'project' : 'projects'}.`
          );
        }
      }
    });
  });

  // Manual Arrow Controls + Keyboard Support
  if (prevBtn) {
    prevBtn.addEventListener('click', e => {
      e.preventDefault();
      slideBy(-1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', e => {
      e.preventDefault();
      slideBy(1);
    });
  }
  if (carouselNav) {
    carouselNav.addEventListener('mouseenter', e => {
      if (isSyntheticTouchHover(e)) return;
      isNavHovered = true;
      if (!glideState) stopAnimationLoop();
    });
    carouselNav.addEventListener('mouseleave', () => {
      isNavHovered = false;
      syncScrollState(true);
    });
    carouselNav.addEventListener('touchstart', () => {
      lastTouchInteractionAt = Date.now();
    }, { passive: true });
    carouselNav.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        slideBy(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        slideBy(1);
      }
    });
  }

  // Hover Pause/Resume-in-Place, Scroll-Reset Guard, Keyboard Focus Align & Mobile Touch Swipe
  if (viewport) {
    viewport.addEventListener('mouseenter', e => {
      if (isSyntheticTouchHover(e)) return;
      isViewportHovered = true;
      if (!glideState) stopAnimationLoop();
    });
    viewport.addEventListener('mouseleave', () => {
      isViewportHovered = false;
      syncScrollState(true);
    });

    viewport.addEventListener('scroll', () => {
      if (viewport.scrollLeft !== 0) viewport.scrollLeft = 0;
    }, { passive: true });

    let touchStartX = 0;
    let touchStartY = 0;
    viewport.addEventListener('touchstart', e => {
      lastTouchInteractionAt = Date.now();
      if (e.changedTouches && e.changedTouches[0]) {
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
        isTouchActive = true;
        if (!glideState) stopAnimationLoop();
      }
    }, { passive: true });

    viewport.addEventListener('touchend', e => {
      lastTouchInteractionAt = Date.now();
      isTouchActive = false;
      if (!isAllWorkActive() || !e.changedTouches || !e.changedTouches[0]) {
        syncScrollState(true);
        return;
      }
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        suppressProjectCardClickUntil = Date.now() + 350;
        slideBy(dx < 0 ? 1 : -1);
      } else {
        syncScrollState(true);
      }
    }, { passive: true });

    viewport.addEventListener('touchcancel', () => {
      lastTouchInteractionAt = Date.now();
      isTouchActive = false;
      syncScrollState(true);
    }, { passive: true });
  }

  // Keep keyboard focus on real project cards framed inside viewport
  grid.addEventListener('focusin', e => {
    if (viewport) viewport.scrollLeft = 0;
    const card = e.target.closest('.project-card');
    if (!card || card.classList.contains('is-carousel-clone') || !isAllWorkActive() || !viewport) return;
    const cRect = card.getBoundingClientRect();
    const vRect = viewport.getBoundingClientRect();
    if (cRect.left < vRect.left + 4 || cRect.right > vRect.right - 4) {
      viewport.scrollLeft = 0;
      const originals = getOriginalCards();
      const idx = originals.indexOf(card);
      if (idx >= 0 && stepPx > 0) {
        glideState = null;
        offsetPx = normalizeOffset(idx * stepPx);
        mobileDwellStart = performance.now();
        applyTrackTransform(offsetPx);
        updateControlsUI(true);
      }
    }
  });

  // Tab Visibility, Reduced Motion, Responsive Resize & Page Teardown
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAnimationLoop();
    } else {
      syncScrollState(true);
    }
  });

  if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', () => {
      glideState = null;
      syncScrollState(true);
    });
  }

  let resizeRafPending = false;
  window.addEventListener('resize', () => {
    if (viewport) viewport.scrollLeft = 0;
    if (!isAllWorkActive() || resizeRafPending) return;
    resizeRafPending = true;
    requestAnimationFrame(() => {
      resizeRafPending = false;
      if (!isAllWorkActive()) return;
      const prevSpan = loopSpanPx;
      const prevFraction = prevSpan > 0 ? normalizeOffset(offsetPx) / prevSpan : 0;
      glideState = null;
      const needed = Math.min(TOTAL_CARDS, getVisibleCols() + 1) + (TOTAL_CARDS > 1 ? 1 : 0);
      if (needed !== cloneCountBuilt) {
        ensureClonesForCarousel();
      }
      measureTrackMetrics();
      const scaledPx = normalizeOffset(prevFraction * loopSpanPx);
      offsetPx = isSingleCardMode() ? snapOffsetToNearestSlot(scaledPx) : scaledPx;
      mobileDwellStart = performance.now();
      applyTrackTransform(offsetPx);
      updateControlsUI(true);
      syncScrollState(false);
    });
  }, { passive: true });

  window.addEventListener('pagehide', stopAnimationLoop);

  // Expose hooks cleanly for language switching & modal/lightbox pause/resume
  window.__syncProjectsCarousel = syncCarouselMode;
  window.__syncProjectsAutoplay = () => syncScrollState(true);

  syncCarouselMode(true);
})();

// Modal Dialog Population & Interactive Opening (Phase 8E)
function renderStandardProjectModal(rawP) {
  const p = getLocalizedProject(rawP);
  const scopeHeading = t('projects.standardModal.scopeHeading', 'Scope & contributions');
  const noteLabel = t('projects.standardModal.academicNoteLabel', 'Academic Note:');
  let actionsHtml = '';
  if (p.link) {
    actionsHtml += `<a class="modal-link-btn" href="${p.link}" target="_blank" rel="noopener noreferrer">${esc(p.linkLabel)}</a>`;
  }
  if (p.note) {
    actionsHtml += `<div class="modal-note-box"><strong>${esc(noteLabel)}</strong> ${esc(p.note)}</div>`;
  }

  return `
    <p class="eyebrow" id="modal-category">${esc(p.type)}</p>
    <h2 id="modal-title">${esc(p.title)}</h2>
    <p class="modal-period" id="modal-period">${esc(p.period)}</p>
    <p id="modal-intro">${esc(p.intro)}</p>
    <h3>${esc(scopeHeading)}</h3>
    <ul id="modal-bullets">
      ${p.bullets.map(s => `<li>${esc(s)}</li>`).join('')}
    </ul>
    <div class="modal-tags" id="modal-tags">
      ${p.tags.map(tag => `<span>${esc(tag)}</span>`).join('')}
    </div>
    <div class="modal-actions" id="modal-actions">${actionsHtml}</div>
  `;
}

function renderAdigovCaseStudy(rawP) {
  const p = getLocalizedProject(rawP);
  const cs = tVal('projects.caseStudies.adigov') || {};
  const ov = cs.overview || {};
  const ct = cs.contributions || {};
  const ev = cs.eval || {};
  const lr = cs.learnings || {};
  const highlights = cs.highlights || [];
  const tabs = cs.tabs || ['PROJECT OVERVIEW', 'MY CONTRIBUTIONS', 'EVALUATION & TOOLS', 'KEY LEARNINGS'];
  const highlightIcons = ['🏛️', '📋', '🔬'];

  const governFeedback = (ev.feedback || []).map(item => ({
    criterion: item.criterion,
    score: 3.5,
    note: item.note,
    aria: item.aria
  }));

  return `
    <div class="case-study-wrap adigov-case-wrap">
      <!-- 1. Case Study Header Block & Scope Clarification -->
      <div class="case-header-block">
        <div class="case-meta-bar">
          <span class="case-category-badge">${esc(p.type)}</span>
          <span class="case-period-badge">${esc(p.period)}</span>
        </div>
        <h2 id="modal-title" class="case-modal-title">${esc(p.title)}</h2>
        <p class="case-lead-intro">${esc(p.intro)}</p>

        <!-- Team vs Individual Scope Clarification Notice -->
        <div class="case-scope-notice adigov-notice">
          <span class="scope-icon" aria-hidden="true">◈</span>
          <div class="scope-text">${cs.scopeNotice || ''}</div>
        </div>
      </div>

      <!-- Core Assessment Highlights -->
      <div class="adigov-highlights-section">
        <span class="highlights-kicker">${esc(cs.highlightsKicker || '')}</span>
        <h3 class="highlights-title">${esc(cs.highlightsTitle || '')}</h3>
        <div class="adigov-highlights-grid">
          ${highlights.map((h, i) => `
            <div class="adigov-highlight-badge">
              <span class="highlight-badge-icon" aria-hidden="true">${highlightIcons[i] || '◈'}</span>
              <div class="highlight-badge-body">
                <strong class="highlight-badge-title">${esc(h.title)}</strong>
                <span class="highlight-badge-sub">${esc(h.sub)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Interactive 4-Tab System -->
      <div class="adigov-tabs-widget">
        <div class="adigov-tab-nav" role="tablist" aria-label="${esc(cs.tabsAria || 'ADIGOV Case Study Sections')}">
          <button type="button" role="tab" id="adigov-tab-overview" class="adigov-tab-btn is-active" aria-selected="true" aria-controls="adigov-panel-overview" tabindex="0">
            <span class="tab-index">01</span>
            <span class="tab-title">${esc(tabs[0])}</span>
          </button>
          <button type="button" role="tab" id="adigov-tab-contributions" class="adigov-tab-btn" aria-selected="false" aria-controls="adigov-panel-contributions" tabindex="-1">
            <span class="tab-index">02</span>
            <span class="tab-title">${esc(tabs[1])}</span>
          </button>
          <button type="button" role="tab" id="adigov-tab-eval" class="adigov-tab-btn" aria-selected="false" aria-controls="adigov-panel-eval" tabindex="-1">
            <span class="tab-index">03</span>
            <span class="tab-title">${esc(tabs[2])}</span>
          </button>
          <button type="button" role="tab" id="adigov-tab-learnings" class="adigov-tab-btn" aria-selected="false" aria-controls="adigov-panel-learnings" tabindex="-1">
            <span class="tab-index">04</span>
            <span class="tab-title">${esc(tabs[3])}</span>
          </button>
        </div>

        <!-- Tab Panels Container -->
        <div class="adigov-tab-panels">
          <!-- TAB 01: Project Overview -->
          <div id="adigov-panel-overview" role="tabpanel" aria-labelledby="adigov-tab-overview" class="adigov-tab-panel is-active">
            <div class="tab-panel-inner">
              <div class="ad-overview-grid">
                <div class="ad-overview-block">
                  <h4 class="ad-panel-h4">${esc(ov.bgTitle || '')}</h4>
                  <p class="ad-panel-text">${esc(ov.bgText || '')}</p>
                </div>
                <div class="ad-overview-block">
                  <h4 class="ad-panel-h4">${esc(ov.ctxTitle || '')}</h4>
                  <p class="ad-panel-text">${esc(ov.ctxText || '')}</p>
                </div>
              </div>

              <div class="ad-overview-summary">
                <h4 class="ad-panel-h4">${esc(ov.objTitle || '')}</h4>
                <ul class="ad-objectives-list">
                  ${(ov.objectives || []).map(item => `<li>${item}</li>`).join('')}
                </ul>
              </div>

              <div class="ad-frameworks-section">
                <h4 class="ad-panel-h4" style="margin-bottom: 10px;">${esc(ov.fwTitle || '')}</h4>
                <div class="case-framework-tags">
                  ${(ov.frameworks || []).map(fw => `
                    <div class="framework-card">
                      <span class="framework-name">${esc(fw.name)}</span>
                      <span class="framework-desc">${esc(fw.desc)}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 02: My Contributions -->
          <div id="adigov-panel-contributions" role="tabpanel" aria-labelledby="adigov-tab-contributions" class="adigov-tab-panel" hidden>
            <div class="tab-panel-inner">
              <p class="ad-panel-intro">${ct.intro || ''}</p>
              <div class="ad-contrib-cards-list">
                ${(ct.cards || []).map(c => `
                  <div class="ad-contrib-card">
                    <div class="ad-contrib-badge">${esc(c.badge)}</div>
                    <h4 class="ad-contrib-title">${esc(c.title)}</h4>
                    <p class="ad-contrib-desc">${esc(c.desc)}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- TAB 03: Assessment & Evaluation -->
          <div id="adigov-panel-eval" role="tabpanel" aria-labelledby="adigov-tab-eval" class="adigov-tab-panel" hidden>
            <div class="tab-panel-inner">
              <!-- A. Deliverables (Spreadsheets) -->
              <div class="case-deliverables-section" style="margin-top: 0;">
                <div class="case-section-head">
                  <span class="case-section-kicker">${esc(ev.delivKicker || '')}</span>
                  <h3 class="case-section-title">${esc(ev.delivTitle || '')}</h3>
                  <p class="case-section-subtitle">${esc(ev.delivSubtitle || '')}</p>
                </div>

                <div class="case-docs-grid">
                  <div class="case-doc-card">
                    <div class="doc-card-top">
                      <div class="doc-icon-wrap" aria-hidden="true">
                        <svg class="doc-sheet-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                          <line x1="3" y1="9" x2="21" y2="9"></line>
                          <line x1="3" y1="15" x2="21" y2="15"></line>
                          <line x1="9" y1="9" x2="9" y2="21"></line>
                          <line x1="15" y1="9" x2="15" y2="21"></line>
                        </svg>
                      </div>
                      <span class="doc-type-badge">${esc(ev.doc1Badge || '')}</span>
                    </div>
                    <div class="doc-card-body">
                      <h4 class="doc-card-title">${esc(ev.doc1Title || '')}</h4>
                      <p class="doc-card-desc">${esc(ev.doc1Desc || '')}</p>
                    </div>
                    <div class="doc-card-action">
                      <a href="https://docs.google.com/spreadsheets/d/1r5aBUCqjLku1VJ9eHX-4sZ1bcvk6fRL2/edit" target="_blank" rel="noopener noreferrer" class="doc-link-btn" aria-label="${esc(ev.doc1Aria || '')}">
                        <span>${esc(ev.doc1Btn || '')}</span>
                        <span class="doc-link-arrow" aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>

                  <div class="case-doc-card">
                    <div class="doc-card-top">
                      <div class="doc-icon-wrap" aria-hidden="true">
                        <svg class="doc-sheet-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                          <line x1="3" y1="9" x2="21" y2="9"></line>
                          <line x1="3" y1="15" x2="21" y2="15"></line>
                          <line x1="9" y1="9" x2="9" y2="21"></line>
                          <line x1="15" y1="9" x2="15" y2="21"></line>
                        </svg>
                      </div>
                      <span class="doc-type-badge">${esc(ev.doc2Badge || '')}</span>
                    </div>
                    <div class="doc-card-body">
                      <h4 class="doc-card-title">${esc(ev.doc2Title || '')}</h4>
                      <p class="doc-card-desc">${esc(ev.doc2Desc || '')}</p>
                      <div class="doc-context-note">
                        <span class="context-dot" aria-hidden="true"></span>
                        <span>${esc(ev.doc2Note || '')}</span>
                      </div>
                    </div>
                    <div class="doc-card-action">
                      <a href="https://docs.google.com/spreadsheets/d/1nQ6W8xmthPinwEFUwYkooguPfcXLM-GW/edit" target="_blank" rel="noopener noreferrer" class="doc-link-btn" aria-label="${esc(ev.doc2Aria || '')}">
                        <span>${esc(ev.doc2Btn || '')}</span>
                        <span class="doc-link-arrow" aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <!-- B. GOVERN Domain Evaluation Chart -->
              <div class="case-eval-section" id="case-eval-section">
                <div class="case-section-head">
                  <div class="eval-head-meta">
                    <span class="case-section-kicker">${esc(ev.metricsKicker || '')}</span>
                    <span class="eval-domain-tag">${esc(ev.metricsDomainTag || '')}</span>
                  </div>
                  <h3 class="case-section-title">${esc(ev.metricsTitle || '')}</h3>
                  <p class="case-section-subtitle">${esc(ev.metricsSubtitle || '')}</p>
                </div>

                <div class="eval-kpi-grid">
                  <div class="eval-kpi-card">
                    <span class="kpi-label">${esc(ev.kpi1Label || '')}</span>
                    <strong class="kpi-value">2</strong>
                    <span class="kpi-sub">${esc(ev.kpi1Sub || '')}</span>
                  </div>
                  <div class="eval-kpi-card">
                    <span class="kpi-label">${esc(ev.kpi2Label || '')}</span>
                    <strong class="kpi-value">3</strong>
                    <span class="kpi-sub">${esc(ev.kpi2Sub || '')}</span>
                  </div>
                  <div class="eval-kpi-card highlight">
                    <span class="kpi-label">${esc(ev.kpi3Label || '')}</span>
                    <strong class="kpi-value">3.50 <span>/ 4.00</span></strong>
                    <span class="kpi-sub">${esc(ev.kpi3Sub || '')}</span>
                  </div>
                </div>

                <div class="eval-chart-box" role="region" aria-label="${esc(ev.chartAria || '')}">
                  <div class="chart-scale-labels" aria-hidden="true">
                    <span class="scale-mark" style="left: 0%;">0</span>
                    <span class="scale-mark" style="left: 25%;">1.0</span>
                    <span class="scale-mark" style="left: 50%;">2.0</span>
                    <span class="scale-mark" style="left: 75%;">3.0</span>
                    <span class="scale-mark" style="left: 100%;">${esc(ev.chartMaxLabel || '4.0 (Max)')}</span>
                  </div>

                  <div class="chart-bars-list" role="list">
                    ${governFeedback.map(item => `
                      <div class="chart-bar-item" role="listitem" tabindex="0" aria-label="${esc(item.aria || '')}">
                        <div class="chart-item-header">
                          <span class="chart-criterion-title">${esc(item.criterion)}</span>
                          <span class="chart-score-tag"><strong>${item.score.toFixed(2)}</strong> / 4.00</span>
                        </div>
                        <div class="chart-track">
                          <div class="chart-track-grid" aria-hidden="true">
                            <span class="grid-line" style="left: 25%;"></span>
                            <span class="grid-line" style="left: 50%;"></span>
                            <span class="grid-line" style="left: 75%;"></span>
                          </div>
                          <div class="chart-fill-bar" style="--bar-pct: ${(item.score / 4) * 100}%;">
                            <span class="chart-fill-val">${((item.score / 4) * 100).toFixed(1)}%</span>
                          </div>
                        </div>
                        <div class="chart-item-tooltip" aria-hidden="true">
                          <span>${esc(item.note)}</span>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>

                <div class="eval-notes-box">
                  <div class="eval-note-item">
                    <span class="note-bullet">◈</span>
                    <p>${ev.explanatoryNote || ''}</p>
                  </div>
                  <div class="eval-note-item disclaimer">
                    <span class="note-bullet red">⚠</span>
                    <p>${ev.disclaimer || ''}</p>
                  </div>
                </div>
              </div>

              <!-- C. On-Site Assessment Documentation Photograph -->
              <div class="case-doc-photo-section">
                <div class="case-section-head">
                  <span class="case-section-kicker">${esc(ev.photoKicker || '')}</span>
                  <h3 class="case-section-title">${esc(ev.photoTitle || '')}</h3>
                  <p class="case-section-subtitle">${esc(ev.photoSubtitle || '')}</p>
                </div>

                <div class="case-photo-card">
                  <button type="button" class="case-photo-trigger lightbox-trigger" data-lightbox="assets/images/projects/adigov/adigov-assessment-documentation.png" data-caption="${esc(ev.photoCaption || '')}" data-alt="${esc(ev.photoAlt || '')}" aria-label="${esc(ev.photoAria || '')}">
                    <div class="case-photo-frame">
                      <img src="assets/images/projects/adigov/adigov-assessment-documentation.png" alt="${esc(ev.photoAlt || '')}" class="case-photo-img" loading="lazy" decoding="async" onerror="this.closest('.case-photo-card').style.display='none'">
                      <div class="case-photo-overlay" aria-hidden="true">
                        <span class="case-photo-zoom-pill">${esc(ev.photoZoomPill || '')}</span>
                      </div>
                    </div>
                  </button>
                  <figcaption class="case-photo-caption">
                    <div class="caption-lead">
                      <span class="caption-icon" aria-hidden="true">📷</span>
                      <strong class="caption-title">${esc(ev.photoTitle || '')}</strong>
                    </div>
                    <p class="caption-desc">
                      ${esc(ev.photoDesc || '')}
                      <span class="caption-disclaimer">${esc(ev.photoDisclaimer || '')}</span>
                    </p>
                  </figcaption>
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 04: Key Learnings -->
          <div id="adigov-panel-learnings" role="tabpanel" aria-labelledby="adigov-tab-learnings" class="adigov-tab-panel" hidden>
            <div class="tab-panel-inner">
              <div class="ad-learnings-block">
                <h4 class="ad-panel-h4" style="margin-bottom: 14px;">${esc(lr.heading || '')}</h4>
                <div class="ad-learnings-list">
                  ${(lr.items || []).map((item, idx) => `
                    <div class="ad-learning-card">
                      <div class="ad-learning-number">0${idx + 1}</div>
                      <div class="ad-learning-body">
                        <h4 class="ad-panel-h4">${esc(item.title)}</h4>
                        <p class="ad-panel-text">${esc(item.desc)}</p>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tags & Metadata Footer -->
      <div class="case-modal-tags">
        ${p.tags.map(tag => `<span>${esc(tag)}</span>`).join('')}
      </div>
    </div>
  `;
}

function renderBiCaseStudy(rawP) {
  const p = getLocalizedProject(rawP);
  const cs = tVal('projects.caseStudies.bi') || {};
  const ov = cs.overview || {};
  const ct = cs.contributions || {};
  const db = cs.dashboard || {};
  const tabs = cs.tabs || ['PROJECT OVERVIEW', 'MY CONTRIBUTIONS', 'DASHBOARD & TECH', 'DEVELOPMENT & LEARNINGS'];
  const highlightIcons = ['☁️', '📊', '📈'];
  const toolIcons = ['📊', '☁', '⚙', '📈'];

  return `
    <div class="case-study-wrap bi-case-wrap">
      <div class="case-header-block">
        <div class="case-meta-bar">
          <span class="case-category-badge">${esc(p.type)}</span>
          <span class="case-period-badge">${esc(p.period)}</span>
        </div>
        <h2 id="modal-title" class="case-modal-title">${esc(p.title)}</h2>
        <p class="case-lead-intro">${esc(p.intro)}</p>

        <div class="case-scope-notice bi-notice">
          <span class="scope-icon" aria-hidden="true">◈</span>
          <div class="scope-text">${cs.scopeNotice || ''}</div>
        </div>
      </div>

      <div class="bi-highlights-section">
        <span class="highlights-kicker">${esc(cs.highlightsKicker || '')}</span>
        <h3 class="highlights-title">${esc(cs.highlightsTitle || '')}</h3>
        <div class="bi-highlights-grid">
          ${(cs.highlights || []).map((h, i) => `
            <div class="bi-highlight-badge">
              <span class="highlight-badge-icon" aria-hidden="true">${highlightIcons[i] || '◈'}</span>
              <div class="highlight-badge-body">
                <strong class="highlight-badge-title">${esc(h.title)}</strong>
                <span class="highlight-badge-sub">${esc(h.sub)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="bi-tabs-widget">
        <div class="bi-tab-nav" role="tablist" aria-label="${esc(cs.tabsAria || '')}">
          <button type="button" role="tab" id="bi-tab-overview" class="bi-tab-btn is-active" aria-selected="true" aria-controls="bi-panel-overview" tabindex="0">
            <span class="tab-index">01</span>
            <span class="tab-title">${esc(tabs[0])}</span>
          </button>
          <button type="button" role="tab" id="bi-tab-contributions" class="bi-tab-btn" aria-selected="false" aria-controls="bi-panel-contributions" tabindex="-1">
            <span class="tab-index">02</span>
            <span class="tab-title">${esc(tabs[1])}</span>
          </button>
          <button type="button" role="tab" id="bi-tab-dashboard" class="bi-tab-btn" aria-selected="false" aria-controls="bi-panel-dashboard" tabindex="-1">
            <span class="tab-index">03</span>
            <span class="tab-title">${esc(tabs[2])}</span>
          </button>
          <button type="button" role="tab" id="bi-tab-learnings" class="bi-tab-btn" aria-selected="false" aria-controls="bi-panel-learnings" tabindex="-1">
            <span class="tab-index">04</span>
            <span class="tab-title">${esc(tabs[3])}</span>
          </button>
        </div>

        <div class="bi-tab-panels">
          <div id="bi-panel-overview" role="tabpanel" aria-labelledby="bi-tab-overview" class="bi-tab-panel is-active">
            <div class="tab-panel-inner">
              <div class="bi-overview-grid">
                <div class="bi-overview-block">
                  <h4 class="bi-panel-h4">${esc(ov.ctxTitle || '')}</h4>
                  <p class="bi-panel-text">${ov.ctxText || ''}</p>
                </div>
                <div class="bi-overview-block">
                  <h4 class="bi-panel-h4">${esc(ov.probTitle || '')}</h4>
                  <p class="bi-panel-text">${esc(ov.probText || '')}</p>
                </div>
              </div>
              <div class="bi-overview-summary">
                <h4 class="bi-panel-h4">${esc(ov.objTitle || '')}</h4>
                <ul class="bi-objectives-list">
                  ${(ov.objectives || []).map(item => `<li>${item}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>

          <div id="bi-panel-contributions" role="tabpanel" aria-labelledby="bi-tab-contributions" class="bi-tab-panel" hidden>
            <div class="tab-panel-inner">
              <p class="bi-panel-intro">${esc(ct.intro || '')}</p>
              <div class="bi-contrib-cards-list">
                ${(ct.cards || []).map(c => `
                  <div class="bi-contrib-card">
                    <div class="bi-contrib-badge">${esc(c.badge)}</div>
                    <h4 class="bi-contrib-title">${esc(c.title)}</h4>
                    <p class="bi-contrib-desc">${esc(c.desc)}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <div id="bi-panel-dashboard" role="tabpanel" aria-labelledby="bi-tab-dashboard" class="bi-tab-panel" hidden>
            <div class="tab-panel-inner">
              <div class="case-deliverables-section bi-dashboard-section" style="margin-top: 0;">
                <div class="case-section-head">
                  <span class="case-section-kicker">${esc(db.kicker || '')}</span>
                  <h3 class="case-section-title">${esc(db.title || '')}</h3>
                  <p class="case-section-subtitle">${esc(db.subtitle || '')}</p>
                </div>

                <div class="bi-showcase-card">
                  <button type="button" class="bi-preview-trigger lightbox-trigger" data-lightbox="assets/images/projects/business-intelligence/bi-dashboard.png" data-caption="${esc(db.caption || '')}" data-alt="${esc(db.alt || '')}" aria-label="${esc(db.aria || '')}">
                    <div class="bi-preview-frame">
                      <img src="assets/images/projects/business-intelligence/bi-dashboard.png" alt="${esc(db.alt || '')}" class="bi-dashboard-img" loading="lazy" decoding="async">
                      <div class="bi-preview-overlay" aria-hidden="true">
                        <span class="bi-zoom-pill">${esc(db.zoomPill || '')}</span>
                      </div>
                    </div>
                  </button>

                  <div class="bi-showcase-body">
                    <div class="bi-tech-pill-row">
                      ${(db.pills || []).map(pill => `<span class="bi-tech-tag">${esc(pill)}</span>`).join('')}
                    </div>
                    <p class="bi-showcase-desc">${esc(db.desc || '')}</p>
                    <div class="bi-disclosure-box">
                      <span class="disclosure-dot" aria-hidden="true"></span>
                      <p class="bi-disclosure-text">${db.disclosure || ''}</p>
                    </div>
                    <div class="bi-showcase-actions">
                      <button type="button" class="bi-enlarge-btn lightbox-trigger" data-lightbox="assets/images/projects/business-intelligence/bi-dashboard.png" data-caption="${esc(db.caption || '')}" data-alt="${esc(db.alt || '')}" aria-label="${esc(db.enlargeAria || '')}">
                        <span>${esc(db.enlargeBtn || '')}</span>
                        <span class="btn-arrow" aria-hidden="true">↗</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div class="bi-tools-section" style="margin-top: 16px;">
                <h4 class="bi-panel-h4" style="margin-bottom: 12px;">${esc(db.toolsTitle || '')}</h4>
                <div class="bi-tools-grid">
                  ${(db.tools || []).map((tl, idx) => `
                    <div class="bi-tool-card">
                      <span class="bi-tool-icon" aria-hidden="true">${toolIcons[idx] || '◈'}</span>
                      <div class="bi-tool-info">
                        <strong class="bi-tool-name">${esc(tl.name)}</strong>
                        <span class="bi-tool-role">${esc(tl.role)}</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>

          <div id="bi-panel-learnings" role="tabpanel" aria-labelledby="bi-tab-learnings" class="bi-tab-panel" hidden>
            <div class="tab-panel-inner">
              <div class="bi-learnings-list">
                ${(cs.learnings || []).map((item, idx) => `
                  <div class="bi-learning-card">
                    <div class="bi-learning-number">0${idx + 1}</div>
                    <div class="bi-learning-body">
                      <h4 class="bi-panel-h4">${esc(item.title)}</h4>
                      <p class="bi-panel-text">${esc(item.desc)}</p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="case-modal-tags">
        ${p.tags.map(tag => `<span>${esc(tag)}</span>`).join('')}
      </div>
    </div>
  `;
}


function renderIstockCaseStudy(rawP) {
  const p = getLocalizedProject(rawP);
  const cs = tVal('projects.caseStudies.istock') || {};
  const ov = cs.overview || {};
  const ct = cs.contributions || {};
  const pr = cs.process || {};
  const tabs = cs.tabs || ['PROJECT OVERVIEW', 'MY CONTRIBUTIONS', 'PROCESS & DESIGN', 'KEY LEARNINGS'];
  const highlightIcons = ['🔄', '📊', '🎨'];
  const processIcons = ['🔄', '⏱️', '📐', '🎨'];

  return `
    <div class="case-study-wrap istock-case-wrap">
      <div class="case-header-block">
        <div class="case-meta-bar">
          <span class="case-category-badge">${esc(p.type)}</span>
          <span class="case-period-badge">${esc(p.period)}</span>
        </div>
        <h2 id="modal-title" class="case-modal-title">${esc(cs.modalTitle || p.title)}</h2>
        <p class="case-lead-intro">${esc(cs.leadIntro || p.intro)}</p>

        <div class="case-scope-notice istock-notice">
          <span class="scope-icon" aria-hidden="true">◈</span>
          <div class="scope-text">${cs.scopeNotice || ''}</div>
        </div>
      </div>

      <div class="istock-highlights-section">
        <span class="highlights-kicker">${esc(cs.highlightsKicker || '')}</span>
        <h3 class="highlights-title">${esc(cs.highlightsTitle || '')}</h3>
        <div class="istock-highlights-grid">
          ${(cs.highlights || []).map((h, i) => `
            <div class="istock-highlight-badge">
              <span class="highlight-badge-icon" aria-hidden="true">${highlightIcons[i] || '◈'}</span>
              <div class="highlight-badge-body">
                <strong class="highlight-badge-title">${esc(h.title)}</strong>
                <span class="highlight-badge-sub">${esc(h.sub)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="istock-tabs-widget">
        <div class="istock-tab-nav" role="tablist" aria-label="${esc(cs.tabsAria || '')}">
          <button type="button" role="tab" id="is-tab-overview" class="istock-tab-btn is-active" aria-selected="true" aria-controls="is-panel-overview" tabindex="0">
            <span class="tab-index">01</span>
            <span class="tab-title">${esc(tabs[0])}</span>
          </button>
          <button type="button" role="tab" id="is-tab-contributions" class="istock-tab-btn" aria-selected="false" aria-controls="is-panel-contributions" tabindex="-1">
            <span class="tab-index">02</span>
            <span class="tab-title">${esc(tabs[1])}</span>
          </button>
          <button type="button" role="tab" id="is-tab-process" class="istock-tab-btn" aria-selected="false" aria-controls="is-panel-process" tabindex="-1">
            <span class="tab-index">03</span>
            <span class="tab-title">${esc(tabs[2])}</span>
          </button>
          <button type="button" role="tab" id="is-tab-learnings" class="istock-tab-btn" aria-selected="false" aria-controls="is-panel-learnings" tabindex="-1">
            <span class="tab-index">04</span>
            <span class="tab-title">${esc(tabs[3])}</span>
          </button>
        </div>

        <div class="istock-tab-panels">
          <div id="is-panel-overview" role="tabpanel" aria-labelledby="is-tab-overview" class="istock-tab-panel is-active">
            <div class="tab-panel-inner">
              <div class="is-overview-grid">
                <div class="is-overview-block">
                  <h4 class="is-panel-h4">${esc(ov.ctxTitle || '')}</h4>
                  <p class="is-panel-text">${ov.ctxText || ''}</p>
                </div>
                <div class="is-overview-block">
                  <h4 class="is-panel-h4">${esc(ov.entTitle || '')}</h4>
                  <p class="is-panel-text">${ov.entText || ''}</p>
                </div>
              </div>
              <div class="is-overview-summary">
                <h4 class="is-panel-h4">${esc(ov.objTitle || '')}</h4>
                <ul class="is-objectives-list">
                  ${(ov.objectives || []).map(item => `<li>${item}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>

          <div id="is-panel-contributions" role="tabpanel" aria-labelledby="is-tab-contributions" class="istock-tab-panel" hidden>
            <div class="tab-panel-inner">
              <p class="is-panel-intro">${esc(ct.intro || '')}</p>
              <div class="is-contrib-cards-list">
                ${(ct.cards || []).map(c => `
                  <div class="is-contrib-card">
                    <div class="is-contrib-badge">${esc(c.badge)}</div>
                    <h4 class="is-contrib-title">${esc(c.title)}</h4>
                    <p class="is-contrib-desc">${esc(c.desc)}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <div id="is-panel-process" role="tabpanel" aria-labelledby="is-tab-process" class="istock-tab-panel" hidden>
            <div class="tab-panel-inner">
              <div class="is-process-grid">
                ${(pr.cards || []).map((c, idx) => `
                  <div class="is-process-card">
                    <div class="is-cat-header">
                      <span class="cat-icon" aria-hidden="true">${processIcons[idx] || '◈'}</span>
                      <h4 class="is-cat-title">${esc(c.title)}</h4>
                    </div>
                    <div class="is-process-body">
                      <strong class="is-body-lead">${esc(c.lead)}</strong>
                      <p class="is-panel-text">${esc(c.desc)}</p>
                    </div>
                  </div>
                `).join('')}
              </div>

              <div class="is-simulation-section">
                <h4 class="is-panel-h4" style="margin-bottom: 10px;">${esc(pr.simHeading || '')}</h4>
                <div class="istock-metrics-grid">
                  ${(pr.metrics || []).map(m => `
                    <div class="istock-metric-card">
                      <span class="metric-label">${esc(m.label)}</span>
                      <strong class="metric-val">${esc(m.val)}</strong>
                      <span class="metric-sub">${esc(m.sub)}</span>
                    </div>
                  `).join('')}
                </div>
                <div class="bi-disclosure-box istock-disclosure-box">
                  <span class="disclosure-dot" aria-hidden="true"></span>
                  <p class="bi-disclosure-text">${pr.disclosure || ''}</p>
                </div>
              </div>
            </div>
          </div>

          <div id="is-panel-learnings" role="tabpanel" aria-labelledby="is-tab-learnings" class="istock-tab-panel" hidden>
            <div class="tab-panel-inner">
              <div class="is-learnings-list">
                ${(cs.learnings || []).map((item, idx) => `
                  <div class="is-learning-card">
                    <div class="is-learning-number">0${idx + 1}</div>
                    <div class="is-learning-body">
                      <h4 class="is-panel-h4">${esc(item.title)}</h4>
                      <p class="is-panel-text">${esc(item.desc)}</p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="case-modal-tags">
        ${p.tags.map(tag => `<span>${esc(tag)}</span>`).join('')}
      </div>
    </div>
  `;
}

function renderSkillhubCaseStudy(rawP) {
  const p = getLocalizedProject(rawP);
  const cs = tVal('projects.caseStudies.skillhub') || {};
  const ov = cs.overview || {};
  const ct = cs.contributions || {};
  const tc = cs.tech || {};
  const tabs = cs.tabs || ['PROJECT OVERVIEW', 'MY CONTRIBUTIONS', 'TECHNOLOGY STACK', 'DEVELOPMENT & TESTING'];
  const highlightIcons = ['💻', '📝', '⚡'];

  return `
    <div class="case-study-wrap skillhub-case-wrap">
      <div class="case-header-block">
        <div class="case-meta-bar">
          <span class="case-category-badge">${esc(p.type)}</span>
          <span class="case-period-badge">${esc(p.period)}</span>
        </div>
        <h2 id="modal-title" class="case-modal-title">${esc(p.title)}</h2>
        <p class="case-lead-intro">${esc(p.intro)}</p>

        <div class="case-scope-notice skillhub-notice">
          <span class="scope-icon" aria-hidden="true">◈</span>
          <div class="scope-text">${cs.scopeNotice || ''}</div>
        </div>
      </div>

      <div class="skillhub-highlights-section">
        <span class="highlights-kicker">${esc(cs.highlightsKicker || '')}</span>
        <h3 class="highlights-title">${esc(cs.highlightsTitle || '')}</h3>
        <div class="skillhub-highlights-grid">
          ${(cs.highlights || []).map((h, i) => `
            <div class="skillhub-highlight-badge">
              <span class="highlight-badge-icon" aria-hidden="true">${highlightIcons[i] || '◈'}</span>
              <div class="highlight-badge-body">
                <strong class="highlight-badge-title">${esc(h.title)}</strong>
                <span class="highlight-badge-sub">${esc(h.sub)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="skillhub-tabs-widget">
        <div class="skillhub-tab-nav" role="tablist" aria-label="${esc(cs.tabsAria || '')}">
          <button type="button" role="tab" id="sh-tab-overview" class="skillhub-tab-btn is-active" aria-selected="true" aria-controls="sh-panel-overview" tabindex="0">
            <span class="tab-index">01</span>
            <span class="tab-title">${esc(tabs[0])}</span>
          </button>
          <button type="button" role="tab" id="sh-tab-contributions" class="skillhub-tab-btn" aria-selected="false" aria-controls="sh-panel-contributions" tabindex="-1">
            <span class="tab-index">02</span>
            <span class="tab-title">${esc(tabs[1])}</span>
          </button>
          <button type="button" role="tab" id="sh-tab-tech" class="skillhub-tab-btn" aria-selected="false" aria-controls="sh-panel-tech" tabindex="-1">
            <span class="tab-index">03</span>
            <span class="tab-title">${esc(tabs[2])}</span>
          </button>
          <button type="button" role="tab" id="sh-tab-testing" class="skillhub-tab-btn" aria-selected="false" aria-controls="sh-panel-testing" tabindex="-1">
            <span class="tab-index">04</span>
            <span class="tab-title">${esc(tabs[3])}</span>
          </button>
        </div>

        <div class="skillhub-tab-panels">
          <div id="sh-panel-overview" role="tabpanel" aria-labelledby="sh-tab-overview" class="skillhub-tab-panel is-active">
            <div class="tab-panel-inner">
              <div class="sh-overview-grid">
                <div class="sh-overview-block">
                  <h4 class="sh-panel-h4">${esc(ov.ctxTitle || '')}</h4>
                  <p class="sh-panel-text">${esc(ov.ctxText || '')}</p>
                </div>
                <div class="sh-overview-block">
                  <h4 class="sh-panel-h4">${esc(ov.purposeTitle || '')}</h4>
                  <p class="sh-panel-text">${esc(ov.purposeText || '')}</p>
                </div>
              </div>
              <div class="sh-overview-summary">
                <h4 class="sh-panel-h4">${esc(ov.scopeTitle || '')}</h4>
                <p class="sh-panel-text">${esc(ov.scopeText || '')}</p>
              </div>
            </div>
          </div>

          <div id="sh-panel-contributions" role="tabpanel" aria-labelledby="sh-tab-contributions" class="skillhub-tab-panel" hidden>
            <div class="tab-panel-inner">
              <p class="sh-panel-intro">${esc(ct.intro || '')}</p>
              <div class="sh-contrib-cards-list">
                ${(ct.cards || []).map(c => `
                  <div class="sh-contrib-card">
                    <div class="sh-contrib-badge">${esc(c.badge)}</div>
                    <h4 class="sh-contrib-title">${esc(c.title)}</h4>
                    <p class="sh-contrib-desc">${esc(c.desc)}</p>
                  </div>
                `).join('')}
              </div>
              <p class="sh-distinction-note">${ct.distinction || ''}</p>
            </div>
          </div>

          <div id="sh-panel-tech" role="tabpanel" aria-labelledby="sh-tab-tech" class="skillhub-tab-panel" hidden>
            <div class="tab-panel-inner">
              <p class="sh-panel-intro">${esc(tc.intro || '')}</p>
              <div class="sh-tech-categories">
                <div class="sh-tech-category-card">
                  <div class="sh-tech-cat-header">
                    <span class="cat-icon" aria-hidden="true">⚙</span>
                    <h4 class="sh-tech-cat-title">${esc(tc.backendTitle || '')}</h4>
                  </div>
                  <div class="sh-tech-badges-row">
                    <div class="sh-tech-pill">
                      <strong>Laravel</strong>
                      <span>${esc(tc.laravelDesc || '')}</span>
                    </div>
                    <div class="sh-tech-pill">
                      <strong>PHP</strong>
                      <span>${esc(tc.phpDesc || '')}</span>
                    </div>
                  </div>
                </div>

                <div class="sh-tech-category-card">
                  <div class="sh-tech-cat-header">
                    <span class="cat-icon" aria-hidden="true">🗄</span>
                    <h4 class="sh-tech-cat-title">${esc(tc.dbTitle || '')}</h4>
                  </div>
                  <div class="sh-tech-badges-row">
                    <div class="sh-tech-pill">
                      <strong>MySQL</strong>
                      <span>${esc(tc.mysqlDesc || '')}</span>
                    </div>
                  </div>
                </div>

                <div class="sh-tech-category-card">
                  <div class="sh-tech-cat-header">
                    <span class="cat-icon" aria-hidden="true">🧪</span>
                    <h4 class="sh-tech-cat-title">${esc(tc.testingTitle || '')}</h4>
                  </div>
                  <div class="sh-tech-badges-row">
                    <div class="sh-tech-pill">
                      <strong>Laravel Dusk</strong>
                      <span>${esc(tc.duskDesc || '')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="sh-panel-testing" role="tabpanel" aria-labelledby="sh-tab-testing" class="skillhub-tab-panel" hidden>
            <div class="tab-panel-inner">
              <div class="sh-dev-blocks">
                ${(cs.dev || []).map(item => `
                  <div class="sh-dev-card">
                    <h4 class="sh-panel-h4">${esc(item.title)}</h4>
                    <p class="sh-panel-text">${esc(item.desc)}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="skillhub-action-row">
        <a href="https://github.com/KEL1-PPL/SKILLHUB_KELOMPOK1" target="_blank" rel="noopener noreferrer" class="skillhub-repo-btn" aria-label="${esc(cs.repoAria || '')}">
          <span class="repo-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </span>
          <span>${esc(cs.repoBtn || '')}</span>
          <span class="btn-arrow" aria-hidden="true">↗</span>
        </a>
      </div>

      <div class="case-modal-tags">
        ${p.tags.map(tag => `<span>${esc(tag)}</span>`).join('')}
      </div>
    </div>
  `;
}

function initSkillhubTabs(container) {
  const tabButtons = container.querySelectorAll('.skillhub-tab-btn');
  const tabPanels = container.querySelectorAll('.skillhub-tab-panel');
  if (!tabButtons.length || !tabPanels.length) return;

  function switchTab(targetBtn) {
    const targetPanelId = targetBtn.getAttribute('aria-controls');
    tabButtons.forEach(btn => {
      const isActive = btn === targetBtn;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.setAttribute('tabindex', isActive ? '0' : '-1');
    });

    tabPanels.forEach(panel => {
      if (panel.id === targetPanelId) {
        panel.classList.add('is-active');
        panel.removeAttribute('hidden');
      } else {
        panel.classList.remove('is-active');
        panel.setAttribute('hidden', '');
      }
    });
  }

  tabButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => switchTab(btn));

    btn.addEventListener('keydown', e => {
      let newIndex = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        newIndex = (index + 1) % tabButtons.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        newIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      } else if (e.key === 'Home') {
        newIndex = 0;
      } else if (e.key === 'End') {
        newIndex = tabButtons.length - 1;
      }

      if (newIndex !== null) {
        e.preventDefault();
        tabButtons[newIndex].focus();
        switchTab(tabButtons[newIndex]);
      }
    });
  });
}

function renderTranstrackCaseStudy(rawP) {
  const p = getLocalizedProject(rawP);
  const cs = tVal('projects.caseStudies.transtrack') || {};
  const ov = cs.overview || {};
  const ct = cs.contributions || {};
  const tabs = cs.tabs || ['PROJECT OVERVIEW', 'MY CONTRIBUTIONS', 'FRAMEWORK & METHODOLOGY', 'KEY LEARNINGS'];
  const highlightIcons = ['📋', '🔍', '🗺️'];
  const fwIcons = ['🏛️', '📐', '📊', '🛠️'];

  return `
    <div class="case-study-wrap transtrack-case-wrap">
      <div class="case-header-block">
        <div class="case-meta-bar">
          <span class="case-category-badge">${esc(p.type)}</span>
          <span class="case-period-badge">${esc(p.period)}</span>
        </div>
        <h2 id="modal-title" class="case-modal-title">${esc(p.title)}</h2>
        <p class="case-lead-intro">${esc(p.intro)}</p>

        <div class="case-scope-notice transtrack-notice">
          <span class="scope-icon" aria-hidden="true">◈</span>
          <div class="scope-text">${cs.scopeNotice || ''}</div>
        </div>
      </div>

      <div class="transtrack-highlights-section">
        <span class="highlights-kicker">${esc(cs.highlightsKicker || '')}</span>
        <h3 class="highlights-title">${esc(cs.highlightsTitle || '')}</h3>
        <div class="transtrack-highlights-grid">
          ${(cs.highlights || []).map((h, i) => `
            <div class="transtrack-highlight-badge">
              <span class="highlight-badge-icon" aria-hidden="true">${highlightIcons[i] || '◈'}</span>
              <div class="highlight-badge-body">
                <strong class="highlight-badge-title">${esc(h.title)}</strong>
                <span class="highlight-badge-sub">${esc(h.sub)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="transtrack-tabs-widget">
        <div class="transtrack-tab-nav" role="tablist" aria-label="${esc(cs.tabsAria || '')}">
          <button type="button" role="tab" id="tt-tab-overview" class="transtrack-tab-btn is-active" aria-selected="true" aria-controls="tt-panel-overview" tabindex="0">
            <span class="tab-index">01</span>
            <span class="tab-title">${esc(tabs[0])}</span>
          </button>
          <button type="button" role="tab" id="tt-tab-contributions" class="transtrack-tab-btn" aria-selected="false" aria-controls="tt-panel-contributions" tabindex="-1">
            <span class="tab-index">02</span>
            <span class="tab-title">${esc(tabs[1])}</span>
          </button>
          <button type="button" role="tab" id="tt-tab-framework" class="transtrack-tab-btn" aria-selected="false" aria-controls="tt-panel-framework" tabindex="-1">
            <span class="tab-index">03</span>
            <span class="tab-title">${esc(tabs[2])}</span>
          </button>
          <button type="button" role="tab" id="tt-tab-learnings" class="transtrack-tab-btn" aria-selected="false" aria-controls="tt-panel-learnings" tabindex="-1">
            <span class="tab-index">04</span>
            <span class="tab-title">${esc(tabs[3])}</span>
          </button>
        </div>

        <div class="transtrack-tab-panels">
          <div id="tt-panel-overview" role="tabpanel" aria-labelledby="tt-tab-overview" class="transtrack-tab-panel is-active">
            <div class="tab-panel-inner">
              <div class="tt-overview-grid">
                <div class="tt-overview-block">
                  <h4 class="tt-panel-h4">${esc(ov.ctxTitle || '')}</h4>
                  <p class="tt-panel-text">${ov.ctxText || ''}</p>
                </div>
                <div class="tt-overview-block">
                  <h4 class="tt-panel-h4">${esc(ov.focusTitle || '')}</h4>
                  <p class="tt-panel-text">${esc(ov.focusText || '')}</p>
                </div>
              </div>
              <div class="tt-overview-summary">
                <h4 class="tt-panel-h4">${esc(ov.objTitle || '')}</h4>
                <ul class="tt-objectives-list">
                  ${(ov.objectives || []).map(item => `<li>${item}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>

          <div id="tt-panel-contributions" role="tabpanel" aria-labelledby="tt-tab-contributions" class="transtrack-tab-panel" hidden>
            <div class="tab-panel-inner">
              <p class="tt-panel-intro">${esc(ct.intro || '')}</p>
              <div class="tt-contrib-cards-list">
                ${(ct.cards || []).map(c => `
                  <div class="tt-contrib-card">
                    <div class="tt-contrib-badge">${esc(c.badge)}</div>
                    <h4 class="tt-contrib-title">${esc(c.title)}</h4>
                    <p class="tt-contrib-desc">${c.desc}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <div id="tt-panel-framework" role="tabpanel" aria-labelledby="tt-tab-framework" class="transtrack-tab-panel" hidden>
            <div class="tab-panel-inner">
              <div class="tt-framework-grid">
                ${(cs.framework || []).map((fw, idx) => `
                  <div class="tt-framework-card">
                    <div class="tt-cat-header">
                      <span class="cat-icon" aria-hidden="true">${fwIcons[idx] || '◈'}</span>
                      <h4 class="tt-cat-title">${esc(fw.title)}</h4>
                    </div>
                    <div class="tt-framework-body">
                      <strong class="tt-body-lead">${esc(fw.lead)}</strong>
                      <p class="tt-panel-text">${fw.desc}</p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <div id="tt-panel-learnings" role="tabpanel" aria-labelledby="tt-tab-learnings" class="transtrack-tab-panel" hidden>
            <div class="tab-panel-inner">
              <div class="tt-learnings-list">
                ${(cs.learnings || []).map((item, idx) => `
                  <div class="tt-learning-card">
                    <div class="tt-learning-number">0${idx + 1}</div>
                    <div class="tt-learning-body">
                      <h4 class="tt-panel-h4">${esc(item.title)}</h4>
                      <p class="tt-panel-text">${item.desc}</p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="case-modal-tags">
        ${p.tags.map(tag => `<span>${esc(tag)}</span>`).join('')}
      </div>
    </div>
  `;
}

function initTranstrackTabs(container) {
  const tabButtons = container.querySelectorAll('.transtrack-tab-btn');
  const tabPanels = container.querySelectorAll('.transtrack-tab-panel');
  if (!tabButtons.length || !tabPanels.length) return;

  function switchTab(targetBtn) {
    const targetPanelId = targetBtn.getAttribute('aria-controls');
    tabButtons.forEach(btn => {
      const isActive = btn === targetBtn;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.setAttribute('tabindex', isActive ? '0' : '-1');
    });

    tabPanels.forEach(panel => {
      if (panel.id === targetPanelId) {
        panel.classList.add('is-active');
        panel.removeAttribute('hidden');
      } else {
        panel.classList.remove('is-active');
        panel.setAttribute('hidden', '');
      }
    });
  }

  tabButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => switchTab(btn));

    btn.addEventListener('keydown', e => {
      let newIndex = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        newIndex = (index + 1) % tabButtons.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        newIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      } else if (e.key === 'Home') {
        newIndex = 0;
      } else if (e.key === 'End') {
        newIndex = tabButtons.length - 1;
      }

      if (newIndex !== null) {
        e.preventDefault();
        tabButtons[newIndex].focus();
        switchTab(tabButtons[newIndex]);
      }
    });
  });
}

function initIstockTabs(container) {
  const tabButtons = container.querySelectorAll('.istock-tab-btn');
  const tabPanels = container.querySelectorAll('.istock-tab-panel');
  if (!tabButtons.length || !tabPanels.length) return;

  function switchTab(targetBtn) {
    const targetPanelId = targetBtn.getAttribute('aria-controls');
    tabButtons.forEach(btn => {
      const isActive = btn === targetBtn;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.setAttribute('tabindex', isActive ? '0' : '-1');
    });

    tabPanels.forEach(panel => {
      if (panel.id === targetPanelId) {
        panel.classList.add('is-active');
        panel.removeAttribute('hidden');
      } else {
        panel.classList.remove('is-active');
        panel.setAttribute('hidden', '');
      }
    });
  }

  tabButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => switchTab(btn));

    btn.addEventListener('keydown', e => {
      let newIndex = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        newIndex = (index + 1) % tabButtons.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        newIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      } else if (e.key === 'Home') {
        newIndex = 0;
      } else if (e.key === 'End') {
        newIndex = tabButtons.length - 1;
      }

      if (newIndex !== null) {
        e.preventDefault();
        tabButtons[newIndex].focus();
        switchTab(tabButtons[newIndex]);
      }
    });
  });
}

function initAdigovTabs(container) {
  const tabButtons = container.querySelectorAll('.adigov-tab-btn');
  const tabPanels = container.querySelectorAll('.adigov-tab-panel');
  if (!tabButtons.length || !tabPanels.length) return;

  function switchTab(targetBtn) {
    const targetPanelId = targetBtn.getAttribute('aria-controls');
    tabButtons.forEach(btn => {
      const isActive = btn === targetBtn;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.setAttribute('tabindex', isActive ? '0' : '-1');
    });

    tabPanels.forEach(panel => {
      if (panel.id === targetPanelId) {
        panel.classList.add('is-active');
        panel.removeAttribute('hidden');
        if (panel.id === 'adigov-panel-eval') {
          setTimeout(() => {
            const barsList = panel.querySelector('.chart-bars-list');
            if (barsList) barsList.classList.add('is-animated');
          }, 60);
        }
      } else {
        panel.classList.remove('is-active');
        panel.setAttribute('hidden', '');
      }
    });
  }

  tabButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => switchTab(btn));

    btn.addEventListener('keydown', e => {
      let newIndex = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        newIndex = (index + 1) % tabButtons.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        newIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      } else if (e.key === 'Home') {
        newIndex = 0;
      } else if (e.key === 'End') {
        newIndex = tabButtons.length - 1;
      }

      if (newIndex !== null) {
        e.preventDefault();
        tabButtons[newIndex].focus();
        switchTab(tabButtons[newIndex]);
      }
    });
  });
}

function initBiTabs(container) {
  const tabButtons = container.querySelectorAll('.bi-tab-btn');
  const tabPanels = container.querySelectorAll('.bi-tab-panel');
  if (!tabButtons.length || !tabPanels.length) return;

  function switchTab(targetBtn) {
    const targetPanelId = targetBtn.getAttribute('aria-controls');
    tabButtons.forEach(btn => {
      const isActive = btn === targetBtn;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.setAttribute('tabindex', isActive ? '0' : '-1');
    });

    tabPanels.forEach(panel => {
      if (panel.id === targetPanelId) {
        panel.classList.add('is-active');
        panel.removeAttribute('hidden');
      } else {
        panel.classList.remove('is-active');
        panel.setAttribute('hidden', '');
      }
    });
  }

  tabButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => switchTab(btn));

    btn.addEventListener('keydown', e => {
      let newIndex = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        newIndex = (index + 1) % tabButtons.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        newIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      } else if (e.key === 'Home') {
        newIndex = 0;
      } else if (e.key === 'End') {
        newIndex = tabButtons.length - 1;
      }

      if (newIndex !== null) {
        e.preventDefault();
        tabButtons[newIndex].focus();
        switchTab(tabButtons[newIndex]);
      }
    });
  });
}

const modal = document.querySelector('#project-modal');
const modalContainer = document.querySelector('#modal-body-container');

let currentOpenProjectId = null;

function openProjectById(projectId) {
  const p = projects.find(item => item.id === projectId);
  if (!p || !modal || !modalContainer) return;

  currentOpenProjectId = projectId;

  if (p.id === 'adigov') {
    modalContainer.innerHTML = renderAdigovCaseStudy(p);
    initAdigovTabs(modalContainer);
  } else if (p.id === 'bi') {
    modalContainer.innerHTML = renderBiCaseStudy(p);
    initBiTabs(modalContainer);
  } else if (p.id === 'istock') {
    modalContainer.innerHTML = renderIstockCaseStudy(p);
    initIstockTabs(modalContainer);
  } else if (p.id === 'skillhub') {
    modalContainer.innerHTML = renderSkillhubCaseStudy(p);
    initSkillhubTabs(modalContainer);
  } else if (p.id === 'transtrack') {
    modalContainer.innerHTML = renderTranstrackCaseStudy(p);
    initTranstrackTabs(modalContainer);
  } else {
    modalContainer.innerHTML = renderStandardProjectModal(p);
  }

  if (!modal.open) {
    modal.showModal();
  }
  if (typeof window.__syncProjectsAutoplay === 'function') {
    window.__syncProjectsAutoplay();
  }
}

if (modal) {
  modal.addEventListener('close', () => {
    currentOpenProjectId = null;
    if (typeof window.__syncProjectsAutoplay === 'function') {
      window.__syncProjectsAutoplay();
    }
  });
}

window.refreshOpenProjectModal = function() {
  if (currentOpenProjectId && modal && modal.open) {
    const tabSelector = '.adigov-tab-btn, .bi-tab-btn, .istock-tab-btn, .skillhub-tab-btn, .transtrack-tab-btn';
    const prevTabs = Array.from(modalContainer.querySelectorAll(tabSelector));
    const activeTabIdx = prevTabs.findIndex(btn => btn.classList.contains('is-active'));
    const prevScrollTop = modal.scrollTop;

    openProjectById(currentOpenProjectId);

    if (activeTabIdx > 0) {
      const nextTabs = Array.from(modalContainer.querySelectorAll(tabSelector));
      if (nextTabs[activeTabIdx]) {
        nextTabs[activeTabIdx].click();
      }
    }
    modal.scrollTop = prevScrollTop;
  }
};

grid.addEventListener('click', e => {
  if (Date.now() < suppressProjectCardClickUntil) {
    e.preventDefault();
    return;
  }
  const card = e.target.closest('.project-card');
  if (!card) return;
  const projectId = card.dataset.project || card.dataset.carouselSource;
  if (projectId) openProjectById(projectId);
});

document.querySelector('.modal-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => {
  if (e.target === modal) modal.close();
});
// ==========================================================================
// PHASE 9A: SMART STICKY NAVIGATION, MORE DROPDOWN & ACTIVE SCROLL SPY
// ==========================================================================
(function initStickyNav() {
  const header = document.querySelector('.site-header');
  const menuBtn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  const moreWrap = document.getElementById('nav-more-wrap');
  const moreBtn = document.getElementById('nav-more-btn');
  const moreDropdown = document.getElementById('nav-more-dropdown');

  // Sticky header shadow / height change on scroll
  function handleHeaderScroll() {
    if (!header) return;
    const isScrolled = window.scrollY > 30;
    header.classList.toggle('is-scrolled', isScrolled);
  }
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // Mobile drawer toggle
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // MORE dropdown controls
  function openMoreDropdown() {
    if (!moreBtn || !moreDropdown || !moreWrap) return;
    moreBtn.setAttribute('aria-expanded', 'true');
    moreDropdown.hidden = false;
    moreWrap.classList.add('is-open');
  }

  function closeMoreDropdown() {
    if (!moreBtn || !moreDropdown || !moreWrap) return;
    moreBtn.setAttribute('aria-expanded', 'false');
    moreDropdown.hidden = true;
    moreWrap.classList.remove('is-open');
  }

  function toggleMoreDropdown() {
    const isExpanded = moreBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) closeMoreDropdown();
    else openMoreDropdown();
  }

  if (moreBtn && moreDropdown) {
    moreBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMoreDropdown();
    });

    // Close when clicking dropdown items
    moreDropdown.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        closeMoreDropdown();
        if (nav) nav.classList.remove('open');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && moreBtn.getAttribute('aria-expanded') === 'true') {
        closeMoreDropdown();
        moreBtn.focus();
      }
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (moreWrap && !moreWrap.contains(e.target)) {
        closeMoreDropdown();
      }
    });
  }

  // Close mobile drawer on any top-level link click
  if (nav) {
    nav.querySelectorAll(':scope > a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
        closeMoreDropdown();
      });
    });
  }

  // Smooth scroll to Home without gaps
  const homeLink = nav ? nav.querySelector('a[href="#home"]') : null;
  if (homeLink) {
    homeLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (history.pushState) {
        history.pushState(null, null, '#home');
      } else {
        window.location.hash = '#home';
      }
      updateActiveState('home');
    });
  }

  const brandLink = document.querySelector('header a.brand[href="#home"]');
  if (brandLink) {
    brandLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (history.pushState) {
        history.pushState(null, null, '#home');
      } else {
        window.location.hash = '#home';
      }
      updateActiveState('home');
    });
  }

  // Align About nav links directly below the settled sticky header
  const aboutNavLinks = document.querySelectorAll('a[href="#about"]');
  function scrollToAboutSection(behavior) {
    const aboutSec = document.getElementById('about');
    if (!aboutSec || !header) return;
    const hdrRect = header.getBoundingClientRect();
    const targetY = Math.max(0, Math.round(aboutSec.getBoundingClientRect().top + window.scrollY - hdrRect.height));
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: targetY, behavior: prefersReduced ? 'auto' : (behavior || 'smooth') });
    updateActiveState('about');
  }

  if (aboutNavLinks.length) {
    aboutNavLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        const aboutSec = document.getElementById('about');
        if (!aboutSec || !header) return;
        e.preventDefault();
        scrollToAboutSection('smooth');
        if (history.pushState) {
          history.pushState(null, null, '#about');
        } else {
          window.location.hash = '#about';
        }
      });
    });
  }

  if (window.location.hash === '#about') {
    window.addEventListener('load', () => {
      scrollToAboutSection('auto');
    }, { once: true });
  }

  // Align Organizations nav links directly below the settled sticky header
  const orgNavLinks = document.querySelectorAll('a[href="#organizations"]');
  if (orgNavLinks.length) {
    orgNavLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        const orgSec = document.getElementById('organizations');
        if (!orgSec || !header) return;
        e.preventDefault();
        const hdrRect = header.getBoundingClientRect();
        const targetY = Math.max(0, Math.ceil(orgSec.getBoundingClientRect().top + window.scrollY - hdrRect.height));
        const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: targetY, behavior: prefersReduced ? 'auto' : 'smooth' });
        if (history.pushState) {
          history.pushState(null, null, '#organizations');
        } else {
          window.location.hash = '#organizations';
        }
        updateActiveState('organizations');
      });
    });
  }

  // Active Navigation Scroll Spy
  const topNavLinks = nav ? nav.querySelectorAll(':scope > a[href^="#"]') : [];
  const dropdownNavLinks = moreDropdown ? moreDropdown.querySelectorAll('a[href^="#"]') : [];
  const moreSectionIds = ['professional-capabilities', 'skills', 'research', 'languages', 'contact'];
  const trackedIds = ['home', 'about', 'education', 'experience', 'projects', 'organizations', 'professional-capabilities', 'skills', 'research', 'languages', 'contact'];
  const sections = trackedIds.map(id => document.getElementById(id)).filter(Boolean);

  function updateActiveState(activeId) {
    // Clear or set top-level links
    topNavLinks.forEach(link => {
      const isCurrent = link.getAttribute('href') === '#' + activeId;
      link.classList.toggle('is-active', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    // Clear or set dropdown links
    dropdownNavLinks.forEach(link => {
      const href = link.getAttribute('href');
      const isCurrent = href === '#' + activeId || 
        (href === '#professional-capabilities' && ['professional-capabilities', 'skills', 'research', 'languages'].includes(activeId));
      link.classList.toggle('is-active', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    // Set MORE parent button active if activeId belongs to MORE
    if (moreBtn) {
      const isMoreActive = moreSectionIds.includes(activeId);
      moreBtn.classList.toggle('is-active', isMoreActive);
    }
  }

  // Initial active state determination on load
  updateActiveState(window.location.hash ? window.location.hash.substring(1) : 'home');

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      if (window.scrollY < 120) {
        updateActiveState('home');
        return;
      }
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          updateActiveState(entry.target.id);
        }
      });
    }, {
      rootMargin: '-15% 0px -65% 0px',
      threshold: 0
    });

    sections.forEach(sec => observer.observe(sec));
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY < 120) {
      updateActiveState('home');
    }
  }, { passive: true });

  const yearEl = document.querySelector('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

// Profile portrait image handler
const heroImg = document.getElementById('hero-portrait-img');
if (heroImg) {
  if (heroImg.complete && heroImg.naturalWidth > 0) {
    heroImg.classList.add('is-loaded');
  } else {
    heroImg.addEventListener('load', () => heroImg.classList.add('is-loaded'));
  }
}

// ==========================================================================
// Academic Milestones Continuous Smooth Horizontal Carousel (Education Section)
// Pure requestAnimationFrame time-based linear scrolling (~30px/sec, GPU translate3d)
// Seamless 2x duplicated track loop, zero competing timers, smooth manual glide
// ==========================================================================
(function initEducationMilestonesGallery() {
  const SCROLL_SPEED_PX_PER_SEC = 30;
  const SLIDE_GAP_PX = 16;
  const MANUAL_GLIDE_MS = 420;
  const POST_INTERACTION_PAUSE_MS = 1400;

  const galleryEl = document.getElementById('edu-milestone-gallery');
  const viewportEl = document.getElementById('edu-milestone-viewport');
  const trackEl = document.getElementById('edu-milestone-track');
  const counterEl = document.getElementById('edu-milestone-counter');
  const prevBtn = document.getElementById('edu-milestone-prev');
  const nextBtn = document.getElementById('edu-milestone-next');
  const dotBtns = galleryEl ? Array.from(galleryEl.querySelectorAll('.edu-milestone-dot')) : [];
  const imageLightbox = document.getElementById('image-lightbox');

  if (!galleryEl || !viewportEl || !trackEl) return;

  const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const isReducedMotion = () => Boolean(reducedMotionQuery && reducedMotionQuery.matches);

  const milestones = [
    {
      src: 'assets/images/education/seminar-proposal.png',
      isPlaceholder: false,
      objectPosition: 'center 24%',
      labelKey: 'education.milestoneLabel1',
      labelFallback: 'MILESTONE 01',
      dateKey: 'education.milestoneDate1',
      dateFallback: 'January 14, 2026',
      isoDate: '2026-01-14',
      titleKey: 'education.milestone1',
      titleFallback: 'Thesis Proposal Seminar',
      descKey: 'education.milestoneDesc1',
      descFallback: 'Presenting my undergraduate thesis proposal.',
      captionKey: 'education.milestoneCaption1',
      captionFallback: 'Thesis Proposal Seminar — Presenting my undergraduate thesis proposal, Telkom University',
      ariaKey: 'education.milestoneAria1',
      ariaFallback: 'View Thesis Proposal Seminar photograph in full size'
    },
    {
      src: 'assets/images/education/sidang-akhir.png',
      isPlaceholder: false,
      objectPosition: 'center 26%',
      labelKey: 'education.milestoneLabel2',
      labelFallback: 'MILESTONE 02',
      dateKey: 'education.milestoneDate2',
      dateFallback: 'August 6, 2026',
      isoDate: '2026-08-06',
      titleKey: 'education.milestone2',
      titleFallback: 'Final Thesis Defense',
      descKey: 'education.milestoneDesc2',
      descFallback: 'Completing my undergraduate thesis defense.',
      captionKey: 'education.milestoneCaption2',
      captionFallback: 'Final Thesis Defense — Completing my undergraduate thesis defense, Telkom University',
      ariaKey: 'education.milestoneAria2',
      ariaFallback: 'View Final Thesis Defense photograph in full size'
    },
    {
      src: 'assets/images/education/graduation-day.png',
      isPlaceholder: false,
      objectPosition: 'center 31%',
      labelKey: 'education.milestoneLabel3',
      labelFallback: 'MILESTONE 03',
      dateKey: 'education.milestoneDate3',
      dateFallback: 'November 24, 2026',
      isoDate: '2026-11-24',
      titleKey: 'education.milestone3',
      titleFallback: 'Graduation Day',
      descKey: 'education.milestoneDesc3',
      descFallback: 'Celebrating my graduation from Telkom University.',
      captionKey: 'education.milestoneCaption3',
      captionFallback: 'Graduation Day — Celebrating my graduation from Telkom University',
      ariaKey: 'education.milestoneAria3',
      ariaFallback: 'View Graduation Day photograph in full size'
    }
  ];

  const TOTAL_REAL = milestones.length;
  // Duplicated seamless cycle: [0, 1, 2, 0, 1, 2]
  const TRACK_ORDER = [0, 1, 2, 0, 1, 2];

  let slideNodes = [];
  let slideWidth = 0;
  let stride = 0;
  let loopWidth = 0;

  let offsetPx = 0;
  let activeRealIndex = -1;
  let rafId = null;
  let lastFrameTs = null;
  let resumeAfterTs = 0;
  let manualGlide = null;

  let isHovered = false;
  let isKeyboardFocused = false;
  let isTouching = false;
  let recentKeyboardNav = false;

  function getLocalizedMilestone(idx) {
    const item = milestones[idx] || milestones[0];
    const title = t(item.titleKey, item.titleFallback);
    const altTemplate = t('education.gallery.altTemplate', 'Azhara Rahma Effendi — {title}');
    return {
      src: item.src,
      isPlaceholder: Boolean(item.isPlaceholder || !item.src),
      objectPosition: item.objectPosition || 'center 24%',
      label: t(item.labelKey, item.labelFallback),
      date: t(item.dateKey, item.dateFallback),
      isoDate: item.isoDate || '',
      title,
      desc: t(item.descKey, item.descFallback),
      caption: t(item.captionKey, item.captionFallback),
      aria: t(item.ariaKey, item.ariaFallback),
      alt: altTemplate.replace('{title}', title),
      comingSoon: t('education.gallery.comingSoon', 'Photo Coming Soon'),
      viewPhotoPill: t('education.viewPhotoPill', 'View Photo ↗')
    };
  }

  function createSlideElement(realIdx, isClone) {
    const slide = document.createElement('div');
    slide.className = 'edu-milestone-slide';
    slide.setAttribute('data-milestone-slide', String(realIdx));
    if (isClone) slide.setAttribute('data-milestone-clone', 'true');

    const m = getLocalizedMilestone(realIdx);

    const stage = document.createElement('div');
    stage.className = m.isPlaceholder
      ? 'edu-milestone-stage is-placeholder'
      : 'edu-milestone-stage lightbox-trigger';

    const frame = document.createElement('div');
    frame.className = 'edu-milestone-frame';

    if (m.isPlaceholder) {
      const ph = document.createElement('div');
      ph.className = 'edu-milestone-placeholder';

      const inner = document.createElement('div');
      inner.className = 'edu-placeholder-inner';

      const emblem = document.createElement('div');
      emblem.className = 'edu-placeholder-emblem';
      emblem.setAttribute('aria-hidden', 'true');
      emblem.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M22 10L12 5 2 10l10 5 10-5z"/>' +
        '<path d="M6 12v5c0 1.65 2.69 3 6 3s6-1.35 6-3v-5"/>' +
        '<path d="M22 10v6"/>' +
        '</svg>';

      const kicker = document.createElement('span');
      kicker.className = 'edu-placeholder-kicker';

      const phTitle = document.createElement('p');
      phTitle.className = 'edu-placeholder-title';

      inner.appendChild(emblem);
      inner.appendChild(kicker);
      inner.appendChild(phTitle);
      ph.appendChild(inner);
      frame.appendChild(ph);
    } else {
      const img = document.createElement('img');
      img.className = 'edu-milestone-img';
      img.src = m.src;
      img.style.objectPosition = m.objectPosition;
      img.decoding = 'async';

      const overlay = document.createElement('div');
      overlay.className = 'edu-milestone-overlay';
      overlay.setAttribute('aria-hidden', 'true');

      const pill = document.createElement('span');
      pill.className = 'edu-zoom-pill';
      overlay.appendChild(pill);

      frame.appendChild(img);
      frame.appendChild(overlay);
    }

    stage.appendChild(frame);

    const caption = document.createElement('div');
    caption.className = 'edu-milestone-caption';

    const tag = document.createElement('span');
    tag.className = 'edu-milestone-tag';

    const date = document.createElement('time');
    date.className = 'edu-milestone-date';

    const name = document.createElement('h4');
    name.className = 'edu-milestone-name';

    const sub = document.createElement('p');
    sub.className = 'edu-milestone-sub';

    caption.appendChild(tag);
    caption.appendChild(date);
    caption.appendChild(name);
    caption.appendChild(sub);

    slide.appendChild(stage);
    slide.appendChild(caption);

    updateSlideNodeText(slide, realIdx);
    return slide;
  }

  function updateSlideNodeText(slide, realIdx) {
    const m = getLocalizedMilestone(realIdx);
    const stage = slide.querySelector('.edu-milestone-stage');
    const tag = slide.querySelector('.edu-milestone-tag');
    const date = slide.querySelector('.edu-milestone-date');
    const name = slide.querySelector('.edu-milestone-name');
    const sub = slide.querySelector('.edu-milestone-sub');

    if (tag) tag.textContent = m.label;
    if (date) {
      date.textContent = m.date;
      if (m.isoDate) date.setAttribute('datetime', m.isoDate);
    }
    if (name) name.textContent = m.title;
    if (sub) sub.textContent = m.desc;

    if (m.isPlaceholder) {
      const kicker = slide.querySelector('.edu-placeholder-kicker');
      const phTitle = slide.querySelector('.edu-placeholder-title');
      if (kicker) kicker.textContent = m.label;
      if (phTitle) phTitle.textContent = m.comingSoon;
      if (stage) {
        stage.removeAttribute('data-lightbox');
        stage.removeAttribute('data-caption');
        stage.removeAttribute('data-alt');
        stage.removeAttribute('role');
        stage.removeAttribute('aria-label');
      }
    } else {
      const img = slide.querySelector('.edu-milestone-img');
      const pill = slide.querySelector('.edu-zoom-pill');
      if (img) img.alt = m.alt;
      if (pill) pill.textContent = m.viewPhotoPill;
      if (stage) {
        stage.setAttribute('data-lightbox', m.src);
        stage.setAttribute('data-caption', m.caption);
        stage.setAttribute('data-alt', m.alt);
        stage.setAttribute('role', 'button');
        stage.setAttribute('aria-label', m.aria);
      }
    }
  }

  function buildTrack() {
    trackEl.textContent = '';
    slideNodes = TRACK_ORDER.map((realIdx, pos) => {
      const isClone = pos >= TOTAL_REAL;
      const node = createSlideElement(realIdx, isClone);
      trackEl.appendChild(node);
      return node;
    });
  }

  function normalizeOffset(val) {
    if (loopWidth <= 0) return 0;
    return ((val % loopWidth) + loopWidth) % loopWidth;
  }

  function computePrimaryIndex() {
    if (stride <= 0) return 0;
    const raw = Math.round(offsetPx / stride);
    return ((raw % TOTAL_REAL) + TOTAL_REAL) % TOTAL_REAL;
  }

  function syncIndicators(force) {
    const primary = computePrimaryIndex();
    if (!force && primary === activeRealIndex) return;
    activeRealIndex = primary;

    const dotTemplate = t('education.gallery.dotAriaTemplate', 'Go to milestone {index}: {title}');
    dotBtns.forEach((dot, i) => {
      const isActive = i === primary;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-current', isActive ? 'true' : 'false');
      const m = getLocalizedMilestone(i);
      dot.setAttribute(
        'aria-label',
        dotTemplate.replace('{index}', String(i + 1)).replace('{title}', m.title)
      );
    });

    if (counterEl) {
      const currStr = String(primary + 1).padStart(2, '0');
      const totalStr = String(TOTAL_REAL).padStart(2, '0');
      counterEl.textContent = `${currStr} / ${totalStr}`;
    }

    slideNodes.forEach((slide, pos) => {
      const isPrimaryOriginal = pos === primary;
      slide.classList.toggle('is-active', isPrimaryOriginal);
      slide.setAttribute('aria-hidden', pos >= TOTAL_REAL ? 'true' : (isPrimaryOriginal ? 'false' : 'true'));
      const stage = slide.querySelector('.edu-milestone-stage');
      if (stage) {
        const isPlaceholder = stage.classList.contains('is-placeholder');
        stage.setAttribute('tabindex', isPrimaryOriginal && !isPlaceholder ? '0' : '-1');
      }
    });
  }

  function renderTransform() {
    trackEl.style.transform = `translate3d(${(-offsetPx).toFixed(2)}px, 0, 0)`;
    syncIndicators(false);
  }

  function measureMetrics() {
    const newWidth = viewportEl.clientWidth;
    if (!newWidth) return;
    const prevLoop = loopWidth;
    const progress = prevLoop > 0 ? offsetPx / prevLoop : 0;

    slideWidth = newWidth;
    stride = slideWidth + SLIDE_GAP_PX;
    loopWidth = stride * TOTAL_REAL;

    if (manualGlide) {
      offsetPx = normalizeOffset(manualGlide.targetReal * stride);
      manualGlide = null;
    } else if (prevLoop > 0) {
      offsetPx = normalizeOffset(progress * loopWidth);
    }

    renderTransform();
  }

  function canAutoScroll() {
    return (
      !isReducedMotion() &&
      !document.hidden &&
      !isHovered &&
      !isKeyboardFocused &&
      !isTouching &&
      !(imageLightbox && imageLightbox.open) &&
      loopWidth > 0
    );
  }

  function needsRafLoop() {
    return Boolean(manualGlide) || canAutoScroll();
  }

  function stopRafLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastFrameTs = null;
  }

  function tick(ts) {
    rafId = null;

    if (manualGlide) {
      const elapsed = ts - manualGlide.startTs;
      const p = Math.min(elapsed / MANUAL_GLIDE_MS, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const rawOffset = manualGlide.startOffset + (manualGlide.targetOffset - manualGlide.startOffset) * eased;
      offsetPx = normalizeOffset(rawOffset);
      renderTransform();

      if (p >= 1) {
        offsetPx = normalizeOffset(manualGlide.targetReal * stride);
        manualGlide = null;
        renderTransform();
        resumeAfterTs = ts + POST_INTERACTION_PAUSE_MS;
        lastFrameTs = ts;
      }

      if (needsRafLoop()) {
        rafId = requestAnimationFrame(tick);
      }
      return;
    }

    if (!canAutoScroll()) {
      lastFrameTs = null;
      return;
    }

    if (lastFrameTs !== null && ts >= resumeAfterTs) {
      const dt = Math.min((ts - lastFrameTs) / 1000, 0.05);
      offsetPx = normalizeOffset(offsetPx + SCROLL_SPEED_PX_PER_SEC * dt);
      renderTransform();
    }
    lastFrameTs = ts;

    if (needsRafLoop()) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function ensureRafLoop() {
    if (!needsRafLoop()) {
      stopRafLoop();
      return;
    }
    if (rafId === null) {
      lastFrameTs = null;
      rafId = requestAnimationFrame(tick);
    }
  }

  function startManualGlide(targetReal, directionHint) {
    if (stride <= 0) measureMetrics();
    if (stride <= 0) return;

    const normalizedTarget = ((targetReal % TOTAL_REAL) + TOTAL_REAL) % TOTAL_REAL;
    const baseTarget = normalizedTarget * stride;

    if (isReducedMotion()) {
      manualGlide = null;
      offsetPx = normalizeOffset(baseTarget);
      renderTransform();
      return;
    }

    let start = normalizeOffset(offsetPx);
    let target = baseTarget;

    if (directionHint > 0) {
      // Forward (right-to-left) shortest positive travel
      if (target <= start + 1) target += loopWidth;
    } else if (directionHint < 0) {
      // Backward (left-to-right) shortest negative travel
      if (target >= start - 1) start += loopWidth;
    } else {
      // Direct dot click: choose shortest wrap-around path
      const forwardDist = ((target - start) + loopWidth) % loopWidth;
      const backwardDist = ((start - target) + loopWidth) % loopWidth;
      if (forwardDist <= backwardDist) {
        target = start + forwardDist;
      } else {
        start += loopWidth;
        target = start - backwardDist;
      }
    }

    manualGlide = {
      startOffset: start,
      targetOffset: target,
      targetReal: normalizedTarget,
      startTs: performance.now()
    };

    ensureRafLoop();
  }

  function stepManual(delta) {
    const baseIdx = manualGlide ? manualGlide.targetReal : computePrimaryIndex();
    startManualGlide(baseIdx + delta, delta);
  }

  // Manual Controls
  if (prevBtn) {
    prevBtn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      stepManual(-1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      stepManual(1);
    });
  }

  dotBtns.forEach((dot, idx) => {
    dot.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      startManualGlide(idx, 0);
    });
  });

  // Hover pause/resume from current position
  galleryEl.addEventListener('mouseenter', () => {
    isHovered = true;
    ensureRafLoop();
  });

  galleryEl.addEventListener('mouseleave', () => {
    isHovered = false;
    resumeAfterTs = 0;
    ensureRafLoop();
  });

  // Keyboard focus pause/resume (distinct from mouse pointer click)
  document.addEventListener('keydown', e => {
    if (e.key === 'Tab' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      recentKeyboardNav = true;
    }
  }, true);

  galleryEl.addEventListener('mousedown', () => {
    recentKeyboardNav = false;
    isKeyboardFocused = false;
  });

  galleryEl.addEventListener('focusin', e => {
    const isFocusVisible = Boolean(
      recentKeyboardNav || (e.target && e.target.matches && e.target.matches(':focus-visible'))
    );
    if (isFocusVisible) {
      isKeyboardFocused = true;
      ensureRafLoop();
    }
  });

  galleryEl.addEventListener('focusout', e => {
    if (!galleryEl.contains(e.relatedTarget)) {
      isKeyboardFocused = false;
      ensureRafLoop();
    }
  });

  galleryEl.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepManual(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepManual(1);
    }
  });

  // Touch swipe & pause/resume on mobile
  let touchStartX = 0;
  let touchStartY = 0;
  viewportEl.addEventListener('touchstart', e => {
    isTouching = true;
    manualGlide = null;
    ensureRafLoop();
    if (e.changedTouches && e.changedTouches[0]) {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }
  }, { passive: true });

  viewportEl.addEventListener('touchend', e => {
    isTouching = false;
    if (e.changedTouches && e.changedTouches[0]) {
      const dx = e.changedTouches[0].screenX - touchStartX;
      const dy = e.changedTouches[0].screenY - touchStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        stepManual(dx < 0 ? 1 : -1);
        return;
      }
    }
    resumeAfterTs = performance.now() + 450;
    ensureRafLoop();
  }, { passive: true });

  viewportEl.addEventListener('touchcancel', () => {
    isTouching = false;
    ensureRafLoop();
  }, { passive: true });

  // Pause/resume on browser tab visibility changes
  document.addEventListener('visibilitychange', () => {
    lastFrameTs = null;
    ensureRafLoop();
  });

  // Pause/resume when image lightbox opens or closes
  if (imageLightbox) {
    const lbObserver = new MutationObserver(() => {
      lastFrameTs = null;
      ensureRafLoop();
    });
    lbObserver.observe(imageLightbox, { attributes: true, attributeFilter: ['open'] });
    imageLightbox.addEventListener('close', () => {
      lastFrameTs = null;
      ensureRafLoop();
    });
  }

  // Respect prefers-reduced-motion live updates
  if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', () => {
      lastFrameTs = null;
      ensureRafLoop();
    });
  }

  // Responsive metric updates (ResizeObserver + fallback resize listener)
  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(measureMetrics);
    ro.observe(viewportEl);
  } else {
    window.addEventListener('resize', measureMetrics, { passive: true });
  }

  // Live bilingual refresh hook (updates all 6 slides without resetting scroll position)
  window.refreshEducationMilestonesLang = function() {
    slideNodes.forEach((slide, pos) => {
      updateSlideNodeText(slide, TRACK_ORDER[pos]);
    });
    syncIndicators(true);
  };

  // Initialize seamless duplicated track and start smooth continuous scrolling
  buildTrack();
  measureMetrics();
  syncIndicators(true);
  ensureRafLoop();
})();

// ==========================================================================
// Certifications & Credentials Interactive Square Slider (Education Section)
// Independent 2-slide visitor-driven controller (no automatic slideshow)
// ==========================================================================
(function initEducationCertsGallery() {
  const galleryEl = document.getElementById('edu-cert-gallery');
  const stageEl = document.getElementById('edu-cert-stage');
  const imgEl = document.getElementById('edu-cert-img');
  const captionWrapEl = document.getElementById('edu-cert-caption');
  const badgeEl = document.getElementById('edu-cert-badge');
  const dateEl = document.getElementById('edu-cert-date');
  const titleEl = document.getElementById('edu-cert-title');
  const issuerEl = document.getElementById('edu-cert-issuer');
  const focusListEl = document.getElementById('edu-cert-focus-list');
  const counterEl = document.getElementById('edu-cert-counter');
  const prevBtn = document.getElementById('edu-cert-prev');
  const nextBtn = document.getElementById('edu-cert-next');
  const dotBtns = galleryEl ? Array.from(galleryEl.querySelectorAll('.edu-cert-dot')) : [];

  if (!galleryEl || !stageEl || !imgEl) return;

  const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const isReducedMotion = () => Boolean(reducedMotionQuery && reducedMotionQuery.matches);

  const certifications = [
    {
      src: 'assets/images/certifications/togaf-certificate.png',
      keyPrefix: 'education.certifications.0',
      badgeFallback: 'ARCHITECTURE & GOVERNANCE',
      dateFallback: 'MAY 2025',
      titleFallback: 'Enterprise Architecture Foundation with TOGAF 10 Standard',
      issuerFallback: 'Udemy · Instructors: Dr. Christopher Schulz, Tobias Smuda',
      captionFallback: 'Enterprise Architecture Foundation with TOGAF 10 Standard — Verified Certificate issued by Udemy (Completed May 2025)',
      ariaFallback: 'View TOGAF 10 Certificate in full size',
      focusFallbacks: [
        'Enterprise Architecture',
        'TOGAF 10',
        'Architecture Governance',
        'IT Strategy'
      ]
    },
    {
      src: 'assets/images/certifications/google-it-support-certificate.png',
      keyPrefix: 'education.certifications.1',
      badgeFallback: 'SYSTEMS & IT SUPPORT',
      dateFallback: 'NOV 2022',
      titleFallback: 'Google IT Support Professional Certificate',
      issuerFallback: 'Google via Coursera',
      captionFallback: 'Google IT Support Professional Certificate — Verified Certificate issued by Google via Coursera (Completed November 2022)',
      ariaFallback: 'View Google IT Support Certificate in full size',
      focusFallbacks: [
        'Technical Troubleshooting',
        'Networking',
        'System Administration',
        'Cybersecurity Fundamentals'
      ]
    }
  ];

  let currentIndex = 0;
  let fadeTimer = null;

  function getLocalizedCert(idx) {
    const item = certifications[idx] || certifications[0];
    const p = item.keyPrefix;
    const title = t(`${p}.title`, item.titleFallback);
    const altTemplate = t('education.certGallery.altTemplate', '{title} Preview');
    const focusAreas = item.focusFallbacks.map((fb, i) => t(`${p}.focusAreas.${i}`, fb));
    return {
      src: item.src,
      badge: t(`${p}.badge`, item.badgeFallback),
      date: t(`${p}.date`, item.dateFallback),
      title,
      issuer: t(`${p}.issuer`, item.issuerFallback),
      caption: t(`${p}.caption`, item.captionFallback),
      aria: t(`${p}.aria`, item.ariaFallback),
      alt: altTemplate.replace('{title}', title),
      focusAreas
    };
  }

  function updateIndicators(idx) {
    const dotTemplate = t('education.certGallery.dotAriaTemplate', 'Go to certification {index}: {title}');
    dotBtns.forEach((dot, i) => {
      const isActive = i === idx;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-current', isActive ? 'true' : 'false');
      const c = getLocalizedCert(i);
      dot.setAttribute(
        'aria-label',
        dotTemplate.replace('{index}', String(i + 1)).replace('{title}', c.title)
      );
    });
    if (counterEl) {
      const currStr = String(idx + 1).padStart(2, '0');
      const totalStr = String(certifications.length).padStart(2, '0');
      counterEl.textContent = `${currStr} / ${totalStr}`;
    }
  }

  function applySlideContent(idx) {
    const c = getLocalizedCert(idx);
    if (imgEl.getAttribute('src') !== c.src) {
      imgEl.setAttribute('src', c.src);
    }
    imgEl.alt = c.alt;

    stageEl.setAttribute('data-lightbox', c.src);
    stageEl.setAttribute('data-caption', c.caption);
    stageEl.setAttribute('data-alt', c.alt);
    stageEl.setAttribute('aria-label', c.aria);

    if (badgeEl) badgeEl.textContent = c.badge;
    if (dateEl) dateEl.textContent = c.date;
    if (titleEl) titleEl.textContent = c.title;
    if (issuerEl) issuerEl.textContent = c.issuer;

    if (focusListEl) {
      focusListEl.textContent = '';
      c.focusAreas.forEach(area => {
        const pill = document.createElement('span');
        pill.className = 'cert-focus-pill';
        pill.textContent = area;
        focusListEl.appendChild(pill);
      });
    }

    updateIndicators(idx);
  }

  function goToCert(targetIndex, { animate = true } = {}) {
    const total = certifications.length;
    const normalized = ((targetIndex % total) + total) % total;
    const isSameSlide = normalized === currentIndex;
    currentIndex = normalized;

    if (fadeTimer !== null) {
      clearTimeout(fadeTimer);
      fadeTimer = null;
    }

    if (!animate || isSameSlide || isReducedMotion()) {
      imgEl.classList.remove('is-fading');
      if (captionWrapEl) captionWrapEl.classList.remove('is-fading');
      applySlideContent(currentIndex);
      return;
    }

    imgEl.classList.add('is-fading');
    if (captionWrapEl) captionWrapEl.classList.add('is-fading');

    fadeTimer = setTimeout(() => {
      applySlideContent(currentIndex);
      requestAnimationFrame(() => {
        imgEl.classList.remove('is-fading');
        if (captionWrapEl) captionWrapEl.classList.remove('is-fading');
      });
      fadeTimer = null;
    }, 150);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      goToCert(currentIndex - 1, { animate: true });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      goToCert(currentIndex + 1, { animate: true });
    });
  }

  dotBtns.forEach((dot, idx) => {
    dot.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      goToCert(idx, { animate: true });
    });
  });

  // Keyboard navigation (ArrowLeft / ArrowRight) when focused inside the certifications card
  galleryEl.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToCert(currentIndex - 1, { animate: true });
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToCert(currentIndex + 1, { animate: true });
    }
  });

  // Touch swipe navigation on mobile devices
  let touchStartX = 0;
  let touchStartY = 0;
  stageEl.addEventListener('touchstart', e => {
    if (e.changedTouches && e.changedTouches[0]) {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }
  }, { passive: true });

  stageEl.addEventListener('touchend', e => {
    if (!e.changedTouches || !e.changedTouches[0]) return;
    const dx = e.changedTouches[0].screenX - touchStartX;
    const dy = e.changedTouches[0].screenY - touchStartY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      goToCert(dx < 0 ? currentIndex + 1 : currentIndex - 1, { animate: true });
    }
  }, { passive: true });

  // Live bilingual refresh hook (preserves currently selected certification index)
  window.refreshEducationCertsLang = function() {
    applySlideContent(currentIndex);
  };

  // Initial render (no fade)
  applySlideContent(currentIndex);
})();

// ==========================================================================
// Interactive Image Lightbox + Work Experience Slideshow Controller
// (Phase 8C / 8D / 9N.2 / 9N.3 — Single Unified Controller, Zero Duplicate Timers)
// ==========================================================================
(function initExperienceGalleryAndLightbox() {
  const SLIDE_INTERVAL_MS = 4000;
  const CROSSFADE_MS = 600;
  const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const isReducedMotion = () => Boolean(reducedMotionQuery && reducedMotionQuery.matches);

  // Shared Internship Photo Registry
  const expPhotos = [
    {
      src: 'assets/images/experience/pertamina-internship-01.png',
      lightboxSrc: 'assets/images/experience/pertamina-internship-01-cropped.png',
      alt: 'Azhara Rahma Effendi during IT Business Solutions Internship at PT Pertamina Hulu Rokan',
      title: 'On-Site Internship Documentation',
      sub: 'IT Business Solutions · PT Pertamina Hulu Rokan (June – August 2025)',
      caption: 'Azhara Rahma Effendi — IT Business Solutions Internship Documentation at PT Pertamina Hulu Rokan (June – August 2025)',
      position: 'center 40%'
    },
    {
      src: 'assets/images/experience/pertamina-internship-02.png',
      lightboxSrc: 'assets/images/experience/pertamina-internship-02-cropped.png',
      alt: 'Internship collaboration and workplace engagement at PT Pertamina Hulu Rokan',
      title: 'Professional Collaboration',
      sub: 'Enterprise Workplace Engagement · PT Pertamina Hulu Rokan',
      caption: 'Internship Documentation & Professional Engagement — PT Pertamina Hulu Rokan',
      position: 'center'
    },
    {
      src: 'assets/images/experience/pertamina-internship-03.png',
      lightboxSrc: 'assets/images/experience/pertamina-internship-03-cropped.png',
      alt: 'On-site internship milestone documentation at PT Pertamina Hulu Rokan',
      title: 'Milestone Documentation',
      sub: 'On-Site Experience Milestone · PT Pertamina Hulu Rokan',
      caption: 'Internship Field & Office Milestone Documentation — PT Pertamina Hulu Rokan',
      position: 'center 35%'
    }
  ];

  // Preload both carousel and lightbox cropped assets cleanly once idle
  function preloadSlideAssets() {
    expPhotos.forEach(photo => {
      const cImg = new Image();
      cImg.src = photo.src;
      if (photo.lightboxSrc) {
        const lImg = new Image();
        lImg.src = photo.lightboxSrc;
      }
    });
  }
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(preloadSlideAssets, { timeout: 1500 });
  } else {
    setTimeout(preloadSlideAssets, 400);
  }

  // --------------------------------------------------------------------------
  // 1. Work Experience Tabs
  // --------------------------------------------------------------------------
  const tabButtons = document.querySelectorAll('.exp-tab-btn');
  const tabPanels = document.querySelectorAll('.exp-tab-panel');

  if (tabButtons.length && tabPanels.length) {
    function switchTab(targetBtn) {
      const panelId = targetBtn.getAttribute('aria-controls');
      tabButtons.forEach(btn => {
        const isActive = btn === targetBtn;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        btn.setAttribute('tabindex', isActive ? '0' : '-1');
      });

      tabPanels.forEach(panel => {
        if (panel.id === panelId) {
          panel.classList.add('is-active');
          panel.removeAttribute('hidden');
        } else {
          panel.classList.remove('is-active');
          panel.setAttribute('hidden', '');
        }
      });
    }

    tabButtons.forEach((btn, index) => {
      btn.addEventListener('click', () => switchTab(btn));

      btn.addEventListener('keydown', e => {
        let newIndex = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          newIndex = (index + 1) % tabButtons.length;
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          newIndex = (index - 1 + tabButtons.length) % tabButtons.length;
        }
        if (newIndex !== null) {
          e.preventDefault();
          tabButtons[newIndex].focus();
          switchTab(tabButtons[newIndex]);
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 2. Main Photo Carousel + Lightbox Slideshow State
  // --------------------------------------------------------------------------
  const galleryWidget = document.querySelector('.exp-gallery-widget');
  const featuredStage = document.getElementById('exp-featured-stage');
  const featuredFrame = featuredStage ? featuredStage.querySelector('.exp-featured-frame') : null;
  const featuredImg = document.getElementById('exp-featured-img');
  const captionTitle = document.getElementById('exp-caption-title');
  const captionSub = document.getElementById('exp-caption-sub');
  const galleryCounter = document.getElementById('exp-gallery-counter');
  const thumbCards = document.querySelectorAll('.exp-thumb-card');
  const prevBtn = document.getElementById('exp-prev-btn');
  const nextBtn = document.getElementById('exp-next-btn');

  const imageLightbox = document.querySelector('#image-lightbox');
  const lightboxImg = imageLightbox ? imageLightbox.querySelector('#lightbox-img') : null;
  const lightboxCaption = imageLightbox ? imageLightbox.querySelector('#lightbox-caption') : null;
  const lightboxCloseBtn = imageLightbox ? imageLightbox.querySelector('#lightbox-close') : null;
  const lightboxContainer = imageLightbox ? imageLightbox.querySelector('.lightbox-container') : null;
  const lightboxBody = imageLightbox ? imageLightbox.querySelector('.lightbox-body') : null;
  const lightboxStage = imageLightbox ? imageLightbox.querySelector('.lightbox-stage') : null;
  const lightboxPrevBtn = imageLightbox ? imageLightbox.querySelector('#lightbox-prev') : null;
  const lightboxNextBtn = imageLightbox ? imageLightbox.querySelector('#lightbox-next') : null;

  let currentPhotoIndex = 0;
  let carouselTimer = null;
  let isCarouselHovered = false;
  let carouselFadeToken = 0;
  let carouselOutgoingEl = null;

  let lastActiveElement = null;
  let activeLightboxTriggerEl = null;
  let isExpLightboxActive = false;
  let isLightboxHovered = false;
  let lightboxTimer = null;
  let lightboxFadeToken = 0;
  let lightboxOutgoingEl = null;

  function getLocalizedExpPhoto(index) {
    const base = expPhotos[index] || expPhotos[0];
    const locList = tVal('experience.gallery.photos');
    const loc = Array.isArray(locList) && locList[index] ? locList[index] : null;
    if (!loc) return base;
    return {
      ...base,
      alt: loc.alt || base.alt,
      title: loc.title || base.title,
      sub: loc.sub || base.sub,
      caption: loc.caption || base.caption
    };
  }

  function clearCarouselOutgoing() {
    if (carouselOutgoingEl && carouselOutgoingEl.parentNode) {
      carouselOutgoingEl.parentNode.removeChild(carouselOutgoingEl);
    }
    carouselOutgoingEl = null;
  }

  function clearLightboxOutgoing() {
    if (lightboxOutgoingEl && lightboxOutgoingEl.parentNode) {
      lightboxOutgoingEl.parentNode.removeChild(lightboxOutgoingEl);
    }
    lightboxOutgoingEl = null;
  }

  function stopCarouselAutoplay() {
    if (carouselTimer !== null) {
      clearInterval(carouselTimer);
      carouselTimer = null;
    }
  }

  function stopLightboxAutoplay() {
    if (lightboxTimer !== null) {
      clearInterval(lightboxTimer);
      lightboxTimer = null;
    }
  }

  function syncCarouselAutoplay() {
    stopCarouselAutoplay();
    if (
      !featuredImg ||
      isReducedMotion() ||
      document.hidden ||
      isCarouselHovered ||
      isExpLightboxActive ||
      (imageLightbox && imageLightbox.open)
    ) {
      return;
    }
    carouselTimer = setInterval(() => {
      updateGallery(currentPhotoIndex + 1, { animate: true, fromAutoplay: true });
    }, SLIDE_INTERVAL_MS);
  }

  function syncLightboxAutoplay() {
    stopLightboxAutoplay();
    if (
      !isExpLightboxActive ||
      !imageLightbox ||
      !imageLightbox.open ||
      isReducedMotion() ||
      document.hidden ||
      isLightboxHovered
    ) {
      return;
    }
    lightboxTimer = setInterval(() => {
      stepLightboxGallery(1, true);
    }, SLIDE_INTERVAL_MS);
  }

  function updateCarouselMetadata(index) {
    const photo = getLocalizedExpPhoto(index);
    if (featuredStage) {
      featuredStage.setAttribute('data-lightbox', photo.lightboxSrc || photo.src);
      featuredStage.setAttribute('data-caption', photo.caption);
      featuredStage.setAttribute('aria-label', tFmt('experience.gallery.viewFullTemplate', { title: photo.title }, `View ${photo.title} in full size`));
    }
    if (captionTitle) captionTitle.textContent = photo.title;
    if (captionSub) captionSub.textContent = photo.sub;
    if (galleryCounter) galleryCounter.textContent = `0${index + 1} / 0${expPhotos.length}`;

    thumbCards.forEach((thumb, i) => {
      const isActive = i === index;
      thumb.classList.toggle('is-active', isActive);
      thumb.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function applyCarouselImageImmediately(photo) {
    if (!featuredImg) return;
    featuredImg.classList.remove('is-fading');
    featuredImg.src = photo.src;
    featuredImg.alt = photo.alt;
    featuredImg.style.objectPosition = photo.position || 'center';
  }

  function updateGallery(index, options = {}) {
    const { animate = true, fromAutoplay = false, silentSync = false } = options;
    if (index < 0) index = expPhotos.length - 1;
    if (index >= expPhotos.length) index = 0;

    const prevIndex = currentPhotoIndex;
    currentPhotoIndex = index;
    const photo = getLocalizedExpPhoto(index);
    updateCarouselMetadata(index);

    if (!featuredImg) return;

    const shouldAnimate =
      animate &&
      !silentSync &&
      prevIndex !== index &&
      !isReducedMotion() &&
      Boolean(featuredFrame);

    if (!shouldAnimate) {
      carouselFadeToken++;
      clearCarouselOutgoing();
      applyCarouselImageImmediately(photo);
    } else {
      const token = ++carouselFadeToken;
      const oldSrc = featuredImg.getAttribute('src');
      const oldAlt = featuredImg.getAttribute('alt') || '';
      const oldPos = featuredImg.style.objectPosition || 'center';

      const preloader = new Image();
      let hasStarted = false;
      const performCrossfade = () => {
        if (hasStarted || token !== carouselFadeToken) return;
        hasStarted = true;
        clearCarouselOutgoing();

        const outgoing = document.createElement('img');
        outgoing.src = oldSrc;
        outgoing.alt = oldAlt;
        outgoing.className = 'exp-featured-photo exp-featured-photo-outgoing';
        outgoing.setAttribute('aria-hidden', 'true');
        outgoing.style.objectPosition = oldPos;
        outgoing.style.opacity = '1';
        outgoing.style.transition = 'none';
        featuredFrame.appendChild(outgoing);
        carouselOutgoingEl = outgoing;

        applyCarouselImageImmediately(photo);
        void outgoing.offsetWidth;

        outgoing.style.transition = `opacity ${CROSSFADE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
        outgoing.style.opacity = '0';

        const cleanup = () => {
          if (carouselOutgoingEl === outgoing) {
            clearCarouselOutgoing();
          }
        };
        outgoing.addEventListener('transitionend', e => {
          if (e.propertyName === 'opacity') cleanup();
        }, { once: true });
        setTimeout(cleanup, CROSSFADE_MS + 80);
      };

      preloader.onload = performCrossfade;
      preloader.onerror = performCrossfade;
      preloader.src = photo.src;
      if (preloader.complete && preloader.naturalWidth > 0) {
        performCrossfade();
      }
    }

    if (!fromAutoplay && !silentSync) {
      syncCarouselAutoplay();
    }
  }

  function applyLightboxSlide(photo, prevWidth, prevHeight, oldSrc, animate) {
    if (!lightboxImg) return;
    if (lightboxCaption) {
      lightboxCaption.textContent = photo.caption || '';
      lightboxCaption.style.display = photo.caption ? 'block' : 'none';
    }

    if (!animate || !lightboxStage || isReducedMotion() || !prevWidth || !prevHeight || !oldSrc) {
      lightboxFadeToken++;
      clearLightboxOutgoing();
      lightboxImg.src = photo.lightboxSrc || photo.src;
      lightboxImg.alt = photo.alt || photo.caption || 'Image preview';
      return;
    }

    const token = ++lightboxFadeToken;
    const nextSrc = photo.lightboxSrc || photo.src;
    const nextAlt = photo.alt || photo.caption || 'Image preview';
    const preloader = new Image();
    let hasStarted = false;

    const performLightboxCrossfade = () => {
      if (hasStarted || token !== lightboxFadeToken || !isExpLightboxActive) return;
      hasStarted = true;
      clearLightboxOutgoing();

      const outgoing = document.createElement('img');
      outgoing.src = oldSrc;
      outgoing.alt = '';
      outgoing.className = 'lightbox-img lightbox-img-outgoing';
      outgoing.setAttribute('aria-hidden', 'true');
      outgoing.style.width = `${prevWidth}px`;
      outgoing.style.height = `${prevHeight}px`;
      outgoing.style.opacity = '1';
      outgoing.style.transition = 'none';
      lightboxStage.appendChild(outgoing);
      lightboxOutgoingEl = outgoing;

      lightboxImg.src = nextSrc;
      lightboxImg.alt = nextAlt;
      void outgoing.offsetWidth;

      outgoing.style.transition = `opacity ${CROSSFADE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
      outgoing.style.opacity = '0';

      const cleanup = () => {
        if (lightboxOutgoingEl === outgoing) {
          clearLightboxOutgoing();
        }
      };
      outgoing.addEventListener('transitionend', e => {
        if (e.propertyName === 'opacity') cleanup();
      }, { once: true });
      setTimeout(cleanup, CROSSFADE_MS + 80);
    };

    preloader.onload = performLightboxCrossfade;
    preloader.onerror = performLightboxCrossfade;
    preloader.src = nextSrc;
    if (preloader.complete && preloader.naturalWidth > 0) {
      performLightboxCrossfade();
    }
  }

  function stepLightboxGallery(delta, fromAutoplay = false) {
    if (!isExpLightboxActive || !lightboxImg) return;
    const nextIdx = (currentPhotoIndex + delta + expPhotos.length) % expPhotos.length;
    const oldRect = lightboxImg.getBoundingClientRect();
    const oldSrc = lightboxImg.getAttribute('src');

    // Synchronize carousel index silently so main gallery matches on close
    updateGallery(nextIdx, { animate: false, silentSync: true });
    applyLightboxSlide(
      getLocalizedExpPhoto(nextIdx),
      oldRect.width,
      oldRect.height,
      oldSrc,
      true
    );

    if (!fromAutoplay) {
      // Pause during manual navigation and start a fresh 4s interval afterwards
      syncLightboxAutoplay();
    }
  }

  function openLightbox(src, alt, caption, isExpGallery = false) {
    if (!imageLightbox || !lightboxImg || !src) return;
    lastActiveElement = document.activeElement;
    isExpLightboxActive = Boolean(isExpGallery);
    isLightboxHovered = false;
    lightboxFadeToken++;
    clearLightboxOutgoing();

    imageLightbox.classList.toggle('lightbox-exp-gallery', isExpLightboxActive);
    if (lightboxPrevBtn) lightboxPrevBtn.hidden = !isExpLightboxActive;
    if (lightboxNextBtn) lightboxNextBtn.hidden = !isExpLightboxActive;

    lightboxImg.src = src;
    lightboxImg.alt = alt || caption || t('lightbox.defaultAlt', 'Image preview');
    if (lightboxCaption) {
      lightboxCaption.textContent = caption || '';
      lightboxCaption.style.display = caption ? 'block' : 'none';
    }

    document.body.classList.add('lightbox-open');
    imageLightbox.showModal();
    if (lightboxCloseBtn) lightboxCloseBtn.focus();

    stopCarouselAutoplay();
    if (typeof window.__syncProjectsAutoplay === 'function') {
      window.__syncProjectsAutoplay();
    }
    if (typeof window.__syncOrgAutoplay === 'function') {
      window.__syncOrgAutoplay();
    }
    if (isExpLightboxActive) {
      syncLightboxAutoplay();
    }
  }

  function cleanupLightboxState() {
    stopLightboxAutoplay();
    lightboxFadeToken++;
    clearLightboxOutgoing();
    isExpLightboxActive = false;
    activeLightboxTriggerEl = null;
    isLightboxHovered = false;
    if (imageLightbox) imageLightbox.classList.remove('lightbox-exp-gallery');
    if (lightboxPrevBtn) lightboxPrevBtn.hidden = true;
    if (lightboxNextBtn) lightboxNextBtn.hidden = true;
    document.body.classList.remove('lightbox-open');
    syncCarouselAutoplay();
    if (typeof window.__syncProjectsAutoplay === 'function') {
      window.__syncProjectsAutoplay();
    }
    if (typeof window.__syncOrgAutoplay === 'function') {
      window.__syncOrgAutoplay();
    }
  }

  function closeLightbox() {
    if (!imageLightbox) return;
    if (imageLightbox.open) imageLightbox.close();
    cleanupLightboxState();
    if (lastActiveElement && typeof lastActiveElement.focus === 'function') {
      lastActiveElement.focus();
    }
  }

  // Lightbox Listeners
  if (imageLightbox) {
    document.addEventListener('click', e => {
      const trigger = e.target.closest('[data-lightbox]');
      if (!trigger) return;
      e.preventDefault();
      activeLightboxTriggerEl = trigger;
      const src = trigger.getAttribute('data-lightbox');
      const caption = trigger.getAttribute('data-caption') || '';
      const imgEl = trigger.querySelector('img');
      const alt = trigger.getAttribute('data-alt') || (imgEl ? imgEl.alt : caption);
      const isExpGallery = Boolean(trigger.closest('.exp-gallery-widget'));
      openLightbox(src, alt, caption, isExpGallery);
    });

    document.addEventListener('keydown', e => {
      if (
        (e.key === 'Enter' || e.key === ' ') &&
        e.target &&
        e.target.matches &&
        e.target.matches('[data-lightbox][role="button"]')
      ) {
        e.preventDefault();
        e.target.click();
        return;
      }

      if (imageLightbox.open && isExpLightboxActive) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepLightboxGallery(-1, false);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepLightboxGallery(1, false);
        }
      }
    });

    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener('click', closeLightbox);
    }

    if (lightboxPrevBtn) {
      lightboxPrevBtn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        stepLightboxGallery(-1, false);
      });
    }

    if (lightboxNextBtn) {
      lightboxNextBtn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        stepLightboxGallery(1, false);
      });
    }

    if (lightboxStage) {
      lightboxStage.addEventListener('mouseenter', () => {
        if (!isExpLightboxActive) return;
        isLightboxHovered = true;
        stopLightboxAutoplay();
      });
      lightboxStage.addEventListener('mouseleave', () => {
        if (!isExpLightboxActive) return;
        isLightboxHovered = false;
        syncLightboxAutoplay();
      });

      // Touch swipe inside Work Experience lightbox
      let lbTouchStartX = 0;
      let lbTouchStartY = 0;
      lightboxStage.addEventListener('touchstart', e => {
        if (e.changedTouches && e.changedTouches[0]) {
          lbTouchStartX = e.changedTouches[0].screenX;
          lbTouchStartY = e.changedTouches[0].screenY;
        }
      }, { passive: true });
      lightboxStage.addEventListener('touchend', e => {
        if (!isExpLightboxActive || !e.changedTouches || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].screenX - lbTouchStartX;
        const dy = e.changedTouches[0].screenY - lbTouchStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          stepLightboxGallery(dx < 0 ? 1 : -1, false);
        }
      }, { passive: true });
    }

    // Close by clicking backdrop or empty container area outside image/caption/buttons
    imageLightbox.addEventListener('click', e => {
      if (
        e.target === imageLightbox ||
        (isExpLightboxActive &&
          (e.target === lightboxContainer || e.target === lightboxBody || e.target === lightboxStage))
      ) {
        closeLightbox();
      }
    });

    // Native Escape dialog cancellation
    imageLightbox.addEventListener('cancel', () => {
      cleanupLightboxState();
      if (lastActiveElement && typeof lastActiveElement.focus === 'function') {
        lastActiveElement.focus();
      }
    });
  }

  // Main Gallery Controls & Hover Pause
  thumbCards.forEach((thumb, i) => {
    thumb.addEventListener('click', e => {
      e.preventDefault();
      updateGallery(i, { animate: true, fromAutoplay: false });
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      updateGallery(currentPhotoIndex - 1, { animate: true, fromAutoplay: false });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      updateGallery(currentPhotoIndex + 1, { animate: true, fromAutoplay: false });
    });
  }

  if (galleryWidget) {
    galleryWidget.addEventListener('mouseenter', () => {
      isCarouselHovered = true;
      stopCarouselAutoplay();
    });
    galleryWidget.addEventListener('mouseleave', () => {
      isCarouselHovered = false;
      syncCarouselAutoplay();
    });
  }

  if (featuredStage) {
    featuredStage.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        updateGallery(currentPhotoIndex - 1, { animate: true, fromAutoplay: false });
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        updateGallery(currentPhotoIndex + 1, { animate: true, fromAutoplay: false });
      }
    });

    let touchStartX = 0;
    let touchStartY = 0;
    featuredStage.addEventListener('touchstart', e => {
      if (e.changedTouches && e.changedTouches[0]) {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
      }
    }, { passive: true });

    featuredStage.addEventListener('touchend', e => {
      if (e.changedTouches && e.changedTouches[0]) {
        const dx = e.changedTouches[0].screenX - touchStartX;
        const dy = e.changedTouches[0].screenY - touchStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          updateGallery(currentPhotoIndex + (dx < 0 ? 1 : -1), { animate: true, fromAutoplay: false });
        }
      }
    }, { passive: true });
  }

  // Visibility & Reduced Motion Listeners + Timer Cleanup
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopCarouselAutoplay();
      stopLightboxAutoplay();
    } else {
      syncCarouselAutoplay();
      syncLightboxAutoplay();
    }
  });

  if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', () => {
      syncCarouselAutoplay();
      syncLightboxAutoplay();
    });
  }

  window.addEventListener('pagehide', () => {
    stopCarouselAutoplay();
    stopLightboxAutoplay();
  });

  // Start initial carousel autoplay cleanly once
  syncCarouselAutoplay();

  // --------------------------------------------------------------------------
  // 3. Power BI Conceptual Dashboard Card Collapse / Expand
  // --------------------------------------------------------------------------
  const dashToggleBtn = document.getElementById('exp-dash-toggle-btn');
  const dashCollapseBody = document.getElementById('exp-dash-collapse-body');
  const dashToggleText = document.getElementById('exp-dash-toggle-text');
  const dashChevron = document.getElementById('exp-dash-chevron');

  function syncDashToggleLabel() {
    if (!dashToggleBtn || !dashToggleText) return;
    const isExpanded = dashToggleBtn.getAttribute('aria-expanded') === 'true';
    dashToggleText.textContent = isExpanded
      ? t('experience.dashboard.hideBtn', 'Hide Dashboard Schematic')
      : t('experience.dashboard.viewBtn', 'View Dashboard Schematic');
  }

  if (dashToggleBtn && dashCollapseBody) {
    let isTransitioning = false;
    syncDashToggleLabel();

    dashToggleBtn.addEventListener('click', () => {
      if (isTransitioning) return;
      const isExpanded = dashToggleBtn.getAttribute('aria-expanded') === 'true';

      if (!isExpanded) {
        isTransitioning = true;
        dashCollapseBody.removeAttribute('hidden');
        dashCollapseBody.setAttribute('aria-hidden', 'false');
        void dashCollapseBody.offsetHeight;
        dashCollapseBody.classList.add('is-expanded');
        dashToggleBtn.classList.add('is-active');
        dashToggleBtn.setAttribute('aria-expanded', 'true');
        syncDashToggleLabel();
        if (dashChevron) dashChevron.textContent = '↑';

        const onTransitionEnd = e => {
          if (e.target !== dashCollapseBody) return;
          dashCollapseBody.removeEventListener('transitionend', onTransitionEnd);
          isTransitioning = false;
        };
        dashCollapseBody.addEventListener('transitionend', onTransitionEnd);
        setTimeout(() => { isTransitioning = false; }, 400);
      } else {
        isTransitioning = true;
        dashCollapseBody.classList.remove('is-expanded');
        dashToggleBtn.classList.remove('is-active');
        dashToggleBtn.setAttribute('aria-expanded', 'false');
        dashCollapseBody.setAttribute('aria-hidden', 'true');
        syncDashToggleLabel();
        if (dashChevron) dashChevron.textContent = '↓';

        const onTransitionEnd = e => {
          if (e.target !== dashCollapseBody) return;
          dashCollapseBody.removeEventListener('transitionend', onTransitionEnd);
          dashCollapseBody.setAttribute('hidden', '');
          isTransitioning = false;
        };
        dashCollapseBody.addEventListener('transitionend', onTransitionEnd);
        setTimeout(() => {
          dashCollapseBody.setAttribute('hidden', '');
          isTransitioning = false;
        }, 400);
      }
    });
  }

  // Live bilingual refresh for Work Experience gallery, dashboard toggle, & open lightbox
  window.refreshExperienceAndLightboxLang = function() {
    updateCarouselMetadata(currentPhotoIndex);
    const activePhoto = getLocalizedExpPhoto(currentPhotoIndex);
    if (featuredImg && activePhoto) {
      featuredImg.alt = activePhoto.alt;
    }
    syncDashToggleLabel();

    if (imageLightbox && imageLightbox.open && lightboxImg) {
      if (isExpLightboxActive && activePhoto) {
        lightboxImg.alt = activePhoto.alt || activePhoto.caption || t('lightbox.defaultAlt', 'Image preview');
        if (lightboxCaption) {
          lightboxCaption.textContent = activePhoto.caption || '';
          lightboxCaption.style.display = activePhoto.caption ? 'block' : 'none';
        }
      } else if (activeLightboxTriggerEl && activeLightboxTriggerEl.isConnected) {
        const updatedCaption = activeLightboxTriggerEl.getAttribute('data-caption') || '';
        const imgEl = activeLightboxTriggerEl.querySelector('img');
        const updatedAlt = activeLightboxTriggerEl.getAttribute('data-alt') || (imgEl ? imgEl.alt : updatedCaption);
        lightboxImg.alt = updatedAlt || t('lightbox.defaultAlt', 'Image preview');
        if (lightboxCaption) {
          lightboxCaption.textContent = updatedCaption;
          lightboxCaption.style.display = updatedCaption ? 'block' : 'none';
        }
      }
    }
  };
})();


// ==========================================================================
// PHASE 8F: ADVANCED INTERACTIVE ORGANIZATIONAL EXPERIENCE
// Data, Modal Renderer, Tab Switching, Gallery and Event Listeners
// ==========================================================================
(function initOrganizationalExperience() {
  const orgExperiences = {
  "hmsi": {
    "id": "hmsi",
    "title": "Coordinator, Academic, Research & Technology",
    "organization": "HMSI Telkom University",
    "period": "Feb 2025 \u2014 Dec 2025",
    "category": "STUDENT ASSOCIATION DEPARTMENT LEADERSHIP",
    "roleType": "Leadership",
    "logo": "assets/images/organizations/logos/hmsi-logo.png",
    "logoAlt": "HMSI Telkom University Logo",
    "headline": "Coordinated academic development, research initiatives, and technical seminars for the Information Systems student body in collaboration with faculty leadership.",
    "keyContributions": [
      {
        "title": "Academic Program Leadership",
        "desc": "Planned and directed educational workshops, curriculum tutoring sessions, and study support initiatives for undergraduate students."
      },
      {
        "title": "Technical Skill Seminars",
        "desc": "Facilitated technical skill-building seminars, software engineering discussions, and undergraduate research workshops."
      },
      {
        "title": "Faculty & Stakeholder Liaison",
        "desc": "Served as departmental bridge between Information Systems faculty members, student committees, and external guest speakers."
      }
    ],
    "overview": {
      "summary": "As Coordinator of Akademik, Riset, & Teknologi in Himpunan Mahasiswa Sistem Informasi (HMSI) Telkom University from February to December 2025, led departmental initiatives designed to elevate student academic performance, foster technical competency, and stimulate undergraduate research participation.",
      "context": "The Academic, Research, and Technology department serves as the core academic catalyst within the Information Systems Student Association, bridging curriculum requirements with industry-relevant technical competencies and faculty research agendas.",
      "responsibilities": [
        "Coordinated departmental academic programs, workshops, seminars, and technical mentoring sessions throughout the 2025 term.",
        "Collaborated directly with Telkom University Information Systems faculty members and departmental heads to align student initiatives with academic standards.",
        "Facilitated academic study circles, exam preparation bootcamps, and technical skill development cohorts across multiple student batches.",
        "Monitored program attendance, feedback metrics, and learning outcomes to drive continuous iterative enhancement of student initiatives."
      ],
      "skills": [
        "Program Leadership",
        "Cross-Functional Collaboration",
        "Academic Mentoring",
        "Stakeholder Communication",
        "Workshop Facilitation",
        "Event Management"
      ]
    },
    "details": {
      "contributions": [
        {
          "label": "Strategic Program Planning",
          "text": "Architected semester-long roadmaps for technical workshops, ensuring topic alignment with emerging IT fields including Data Analytics, Software Engineering, and Enterprise Architecture."
        },
        {
          "label": "Faculty Collaboration",
          "text": "Organized consultative dialogues with university lecturers to identify student learning hurdles, securing faculty endorsements and guest speakers for specialized review sessions."
        },
        {
          "label": "Student Empowerment & Mentorship",
          "text": "Mentored junior committee members, delegating operational responsibilities, reviewing workshop curricula, and establishing standard operating procedures for event documentation."
        },
        {
          "label": "Impact & Evaluation",
          "text": "Gathered structured post-event participant evaluations to benchmark satisfaction, attendee engagement, and knowledge acquisition across all conducted sessions."
        }
      ],
      "outcomes": [
        "Successfully executed full-year schedule of academic tutorials and technical workshops with sustained high student attendance.",
        "Strengthened communicative linkages between undergraduate students and faculty administration.",
        "Formally recognized for dedicated departmental leadership and organizational service."
      ],
      "tools": [
        "Google Workspace",
        "Notion",
        "Figma",
        "Trello",
        "Zoom / Google Meet"
      ]
    },
    "documentation": {
      "hasDocumentation": true,
      "galleryType": "carousel",
      "photos": [
        {
          "src": "assets/images/organizations/documentation/hmsi-activity-2.png",
          "title": "Technical Seminar & Student Forum",
          "caption": "Interactive student seminar session facilitating technology discussions and academic guidance with student participants."
        },
        {
          "src": "assets/images/organizations/documentation/hmsi-activity-3.png",
          "title": "Departmental Collaboration & Planning Session",
          "caption": "Collaborative working session with student association leaders planning academic milestones and event logistics."
        },
        {
          "src": "assets/images/organizations/documentation/hmsi-activity-4.png",
          "title": "Student Body Community Gathering",
          "caption": "Broad student assembly and departmental presentation engaging the Telkom University Information Systems community."
        },
        {
          "src": "assets/images/organizations/documentation/hmsi-activity-5.png",
          "title": "Academic Milestone Review & Evaluation",
          "caption": "End-of-term evaluation and departmental wrap-up reviewing program outcomes and operational achievements."
        }
      ],
      "certificate": null
    }
  },
  "sag": {
    "id": "sag",
    "title": "Business Process Study Group Member",
    "organization": "SAG Laboratory \u2014 Telkom University",
    "period": "May 2024",
    "category": "ACADEMIC RESEARCH LABORATORY STUDY GROUP",
    "roleType": "Study Group",
    "logo": "assets/images/organizations/logos/sag-laboratory-logo.png",
    "logoAlt": "SAG Laboratory Logo",
    "headline": "Applied BPM methodologies and Bizagi Modeler to analyze, model, and simulate enterprise workflows within the Software Engineering & Architecture Group Laboratory.",
    "keyContributions": [
      {
        "title": "BPMN 2.0 Process Modeling",
        "desc": "Created standardized business process models using Bizagi Modeler adhering to BPMN 2.0 specifications."
      },
      {
        "title": "Workflow Simulation & Analysis",
        "desc": "Simulated process flow paths, cycle times, and resource constraints to identify operational bottlenecks."
      },
      {
        "title": "Collaborative Architecture Review",
        "desc": "Participated in laboratory study group sessions benchmarking enterprise business architecture best practices."
      }
    ],
    "overview": {
      "summary": "Participated as an active member in the Business Process Study Group at the Software Engineering & Architecture Group (SAG) Laboratory, Telkom University in May 2024, focusing on advanced business process modeling, workflow simulation, and enterprise architecture concepts.",
      "context": "SAG Laboratory specializes in software engineering, enterprise systems, and business architecture research, providing structured study groups for students to gain rigorous practical competence in industry-standard modeling tools.",
      "responsibilities": [
        "Modeled end-to-end business workflows and process architectures using Bizagi Modeler and BPMN 2.0 notation standards.",
        "Simulated operational execution paths, analyzing queue times, resource allocation, and workflow efficiency.",
        "Formulated process improvement recommendations by identifying redundant handoffs and operational bottlenecks.",
        "Engaged in collaborative review sessions, presenting workflow models and incorporating peer feedback."
      ],
      "skills": [
        "Business Process Modeling (BPMN)",
        "Bizagi Modeler",
        "Process Simulation",
        "Workflow Optimization",
        "Gap Analysis",
        "Business Architecture"
      ]
    },
    "details": {
      "contributions": [
        {
          "label": "Process Decomposition",
          "text": "Deconstructed complex organizational procedures into clear swimlanes, events, gateways, and automated vs manual task classifications."
        },
        {
          "label": "Simulation & Metric Analysis",
          "text": "Conducted discrete simulation runs to evaluate throughput times, processing delays, and human resource utilization rates."
        },
        {
          "label": "Optimization Proposals",
          "text": "Designed 'To-Be' process models that streamlined approvals, reduced transition latency, and enhanced operational transparency."
        }
      ],
      "outcomes": [
        "Successfully completed intensive Business Process study group curriculum with verified competence in Bizagi Modeler.",
        "Demonstrated proficiency in BPMN 2.0 standards, workflow simulation, and enterprise business process re-engineering.",
        "Awarded official SAG Laboratory Study Group completion certificate."
      ],
      "tools": [
        "Bizagi Modeler",
        "BPMN 2.0",
        "Microsoft Visio / Diagrams.net",
        "Google Docs"
      ]
    },
    "documentation": null
  },
  "esd": {
    "id": "esd",
    "title": "UI/UX Design Study Group Member",
    "organization": "ESD Laboratory \u2014 Telkom University",
    "period": "Jan 2024 \u2014 Sep 2024",
    "category": "ACADEMIC RESEARCH LABORATORY STUDY GROUP",
    "roleType": "Study Group",
    "logo": "assets/images/organizations/logos/esd-laboratory-logo.png",
    "logoAlt": "ESD Laboratory Logo",
    "headline": "Conducted user experience research, wireframing, and interactive prototyping using Figma and Miro within the Enterprise Systems Development Laboratory.",
    "keyContributions": [
      {
        "title": "User-Centered Interface Design",
        "desc": "Created wireframes, user personas, and high-fidelity interactive prototypes adhering to human-centered design principles."
      },
      {
        "title": "User Journey & Empathy Mapping",
        "desc": "Mapped end-to-end customer journeys and empathy diagrams to identify friction points and user pain areas."
      },
      {
        "title": "Heuristic Review & Usability",
        "desc": "Participated in regular design critique sessions, evaluating usability heuristics and component accessibility."
      }
    ],
    "overview": {
      "summary": "Participated in the UI/UX Design Study Group at the Enterprise Systems Development (ESD) Laboratory, Telkom University from January to September 2024, acquiring deep practical skills in user research, wireframing, interaction design, and design systems.",
      "context": "ESD Laboratory conducts applied research in enterprise applications, software engineering, and digital product design, offering study groups focused on industry-standard UI/UX methodologies.",
      "responsibilities": [
        "Conducted exploratory user research, developing user personas, empathy maps, and problem statements for digital products.",
        "Architected user flows, site maps, and low-fidelity wireframes using Miro to establish intuitive navigation hierarchies.",
        "Designed pixel-precise high-fidelity screens and component-based design systems in Figma.",
        "Created interactive, clickable prototypes to simulate realistic user journeys and micro-interactions.",
        "Participated in laboratory design critiques, presenting rationales and incorporating feedback into design iterations."
      ],
      "skills": [
        "Figma",
        "Miro",
        "UI/UX Design",
        "User Research",
        "Wireframing",
        "Interactive Prototyping",
        "Design Systems",
        "Usability Heuristics"
      ]
    },
    "details": {
      "contributions": [
        {
          "label": "Component-Based Design Systems",
          "text": "Built reusable UI components, color palettes, typography scales, and auto-layout frames in Figma to ensure consistent layout structures."
        },
        {
          "label": "Information Architecture",
          "text": "Created structured user journeys and flowcharts in Miro to eliminate cognitive friction and simplify multi-step task execution."
        },
        {
          "label": "Interactive Prototyping",
          "text": "Configured smart animate transitions, interactive component variants, and realistic user flows for usability validation."
        }
      ],
      "outcomes": [
        "Developed comprehensive UI/UX artifacts across 9 months of structured study group curriculum.",
        "Mastered industry-standard design tools including Figma and Miro.",
        "Awarded official ESD Laboratory Study Group certificate of completion."
      ],
      "tools": [
        "Figma",
        "Miro",
        "FigJam",
        "Google Slides"
      ]
    },
    "documentation": {
      "hasDocumentation": true,
      "galleryType": "static-cards",
      "photos": [
        {
          "src": "assets/images/organizations/documentation/esd-laboratory-activity-1.png",
          "title": "UI/UX Design Studio Session",
          "caption": "Interactive design study group session at ESD Laboratory discussing interface layouts, wireframes, and design systems."
        },
        {
          "src": "assets/images/organizations/documentation/esd-laboratory-activity-2.png",
          "title": "Collaborative Design Critique",
          "caption": "Collaborative design review session with ESD Laboratory members evaluating prototype usability and user flows."
        }
      ],
      "certificate": {
        "src": "assets/images/organizations/documentation/esd-laboratory-certificate.png",
        "title": "ESD Laboratory Study Group Certificate",
        "subtitle": "Issued by Enterprise Systems Development (ESD) Laboratory, Telkom University",
        "caption": "Official Certificate of Completion for the UI/UX Design Study Group at ESD Laboratory (Jan \u2014 Sep 2024)."
      }
    }
  },
  "search": {
    "id": "search",
    "title": "Essay Club Study Member",
    "organization": "SEARCH Telkom University",
    "period": "Nov 2023 \u2014 Sep 2024",
    "category": "ACADEMIC & RESEARCH SOCIETY",
    "roleType": "Study Club",
    "logo": "assets/images/organizations/logos/search-logo.png",
    "logoAlt": "SEARCH Telkom University Logo",
    "headline": "Engaged in rigorous peer-review sessions, academic argumentation structuring, and critical analysis discussions in SEARCH Telkom University.",
    "keyContributions": [
      {
        "title": "Academic Essay Structuring",
        "desc": "Crafted structured argumentative essays with sound thesis statements, empirical citations, and logical cohesion."
      },
      {
        "title": "Collaborative Peer Review",
        "desc": "Conducted systematic peer critique sessions evaluating clarity, persuasive rhetoric, and evidence rigor."
      },
      {
        "title": "Critical Discourse & Analysis",
        "desc": "Participated in group discussions analyzing contemporary technological, socio-economic, and scientific topics."
      }
    ],
    "overview": {
      "summary": "Active member of the Essay Club Study in SEARCH (Society of Educational and Academic Research Club) Telkom University from November 2023 to September 2024, sharpening scholarly writing, critical thinking, and structured debate abilities.",
      "context": "SEARCH is Telkom University's premier academic and scientific writing society, cultivating student excellence in scientific papers, competitive essays, and academic discourse.",
      "responsibilities": [
        "Participated in regular essay study sessions focusing on structural outlining, argumentative synthesis, and academic prose.",
        "Conducted rigorous peer evaluations on fellow members' essay drafts, providing actionable editorial feedback.",
        "Researched diverse topics spanning technology governance, sustainability, and socio-economic systems.",
        "Honed analytical argumentation techniques following international academic writing frameworks."
      ],
      "skills": [
        "Academic Writing",
        "Peer Review",
        "Critical Thinking",
        "Argumentation Structuring",
        "Literature Review",
        "Editorial Feedback"
      ]
    },
    "details": {
      "contributions": [
        {
          "label": "Analytical Essay Development",
          "text": "Authored structured essays focusing on logical progression, counter-argument refutation, and evidence synthesis."
        },
        {
          "label": "Constructive Peer Review",
          "text": "Reviewed and provided substantive line edits on draft essays, improving coherence, academic tone, and thesis alignment."
        },
        {
          "label": "Collaborative Ideation",
          "text": "Collaborated with club peers to brainstorm topic frameworks, evaluate research papers, and refine presentation pitches."
        }
      ],
      "outcomes": [
        "Deepened analytical rigor and academic writing fluency directly supporting academic coursework and research publication drafting.",
        "Contributed to 10 months of consistent weekly writing workshops and review circles."
      ],
      "tools": [
        "Google Docs",
        "Mendeley / Zotero",
        "Grammarly",
        "Notion"
      ]
    },
    "documentation": null
  },
  "ea-lecture": {
    "id": "ea-lecture",
    "title": "Publication, Decoration & Documentation Member",
    "organization": "Enterprise Architecture Public Lecture \u2014 Telkom University",
    "period": "Sep 2024",
    "category": "ACADEMIC EVENT ORGANIZING COMMITTEE",
    "roleType": "Committee",
    "logo": "assets/images/organizations/logos/sag-laboratory-logo.png",
    "monogram": null,
    "headline": "Designed official visual media assets, attendee certificates, and managed live event photography for the Enterprise Architecture Public Lecture.",
    "keyContributions": [
      {
        "title": "Promotional Asset Design",
        "desc": "Created official promotional posters and visual assets aligned with university design guidelines."
      },
      {
        "title": "Event Certification Design",
        "desc": "Authored and generated official attendance certificates for keynote speakers and participants."
      },
      {
        "title": "Live Photographic Documentation",
        "desc": "Captured high-definition photo coverage of keynote lectures, audience discussions, and Q&A sessions."
      }
    ],
    "overview": {
      "summary": "Served as an active member of the Publication, Decoration, and Documentation (Pubdekdok) Division for the Enterprise Architecture Public Lecture held at Telkom University in September 2024.",
      "context": "The public lecture featured prominent enterprise architecture practitioners presenting modern TOGAF frameworks and digital enterprise transformation to university students and faculty.",
      "responsibilities": [
        "Designed promotional marketing collateral including digital posters, social media banners, and stage backdrops.",
        "Formatted and produced official certificates of participation for keynote speakers and attendees.",
        "Managed real-time photographic documentation and captured live event proceedings throughout keynote and Q&A sessions.",
        "Archived and organized high-resolution visual assets for departmental social media distribution and post-event reporting."
      ],
      "skills": [
        "Visual Design",
        "Event Photography",
        "Digital Asset Management",
        "Typography & Layout",
        "Social Media Dissemination"
      ]
    },
    "details": {
      "contributions": [
        {
          "label": "Design Production",
          "text": "Created cohesive visual identity materials across digital announcements, screen backdrops, and printed name tags."
        },
        {
          "label": "Media Coverage",
          "text": "Documented keynote presentations, interactive question rounds, and formal memento handover ceremonies."
        },
        {
          "label": "Post-Event Publishing",
          "text": "Curated and color-graded photo documentation for immediate distribution via institutional channels."
        }
      ],
      "outcomes": [
        "Delivered complete visual package on schedule, enhancing attendee engagement and event prestige.",
        "Ensured 100% timely issuance of participant and speaker certificates."
      ],
      "tools": [
        "Canva / Figma",
        "Adobe Photoshop / Lightroom",
        "Google Drive"
      ]
    },
    "documentation": {
      "hasDocumentation": true,
      "galleryType": "static-cards",
      "galleryTitle": "Event Photographic Documentation",
      "photos": [
        {
          "src": "assets/images/organizations/documentation/sag-laboratory-activity.png",
          "title": "Enterprise Architecture Public Lecture Documentation",
          "caption": "Live event session and participant engagement during the Enterprise Architecture Public Lecture organized in collaboration with SAG Laboratory."
        }
      ],
      "certificate": {
        "src": "assets/images/organizations/documentation/sag-laboratory-certificate.png",
        "title": "Enterprise Architecture Committee Certificate",
        "subtitle": "Issued by SAG Laboratory & Telkom University",
        "caption": "Official Certificate of Appreciation recognizing contributions in the Publication, Decoration & Documentation Division (Sep 2024)."
      }
    },
    "logoAlt": "SAG Laboratory Logo"
  },
  "jbc": {
    "id": "jbc",
    "title": "Fundraising Division Member",
    "organization": "Java Business Competition \u2014 Telkom University",
    "period": "Jul 2023 \u2014 Oct 2023",
    "category": "NATIONAL STUDENT COMPETITION COMMITTEE",
    "roleType": "Committee",
    "logo": "assets/images/organizations/logos/search-logo.png",
    "monogram": null,
    "headline": "Prepared corporate sponsorship proposals, conducted partner outreach, and supported fundraising strategies for the prestigious Java Business Competition.",
    "keyContributions": [
      {
        "title": "Sponsorship Proposal Drafting",
        "desc": "Drafted compelling sponsorship packages detailing brand exposure tiers, attendee demographics, and partner ROI."
      },
      {
        "title": "Corporate Partner Outreach",
        "desc": "Contacted prospective corporate sponsors, delivering pitch communications and negotiating partnership deliverables."
      },
      {
        "title": "Fundraising Coordination",
        "desc": "Collaborated with the committee finance division to track sponsorship pipelines and meet organizational budget goals."
      }
    ],
    "overview": {
      "summary": "Served as a key member of the Fundraising (Dana Usaha / Sponsorship) Division for the Java Business Competition (JBC) at Telkom University from July to October 2023.",
      "context": "Java Business Competition is a flagship national-level business case and business plan competition drawing student delegates from top universities across Indonesia.",
      "responsibilities": [
        "Formulated sponsorship packages highlighting branding exposure, digital presence, and on-site activation benefits for enterprise partners.",
        "Prospected and established communication channels with potential corporate and retail sponsors.",
        "Coordinated the fulfillment of sponsor entitlements, including logo placements, marketing mentions, and product distributions.",
        "Collaborated with committee leadership to achieve event financial independence and meet overarching budgetary targets."
      ],
      "skills": [
        "Sponsorship Outreach",
        "Proposal Development",
        "B2B Communication",
        "Financial Budgeting",
        "Partnership Management",
        "Team Coordination"
      ]
    },
    "details": {
      "contributions": [
        {
          "label": "Proposal Customization",
          "text": "Tailored sponsorship decks to target enterprise industries, emphasizing graduate talent recruitment and brand positioning."
        },
        {
          "label": "Pipeline Management",
          "text": "Maintained outreach status logs, tracking proposal dispatches, follow-up calls, and contract approvals."
        },
        {
          "label": "Sponsor Liaison",
          "text": "Served as dedicated contact person ensuring sponsor brand assets met display standards across all competition media."
        }
      ],
      "outcomes": [
        "Contributed to the successful funding of a national business competition with hundreds of participants.",
        "Acquired practical experience in professional business communication, negotiation, and sponsorship contract management."
      ],
      "tools": [
        "Microsoft Word / Excel",
        "Google Workspace",
        "Canva",
        "WhatsApp Business / Email"
      ]
    },
    "documentation": null,
    "logoAlt": "Java Business Competition / SEARCH Logo"
  }
};

  let currentOpenOrgId = null;
  let currentOpenOrgTab = 0;
  let currentHmsiPhotoIndex = 0;

  function getLocalizedOrgData(org) {
    const loc = tVal(`organizations.details.${org.id}`) || {};
    const baseDoc = org.documentation;
    let localizedDoc = baseDoc;
    if (baseDoc && baseDoc.hasDocumentation) {
      const locPhotos = Array.isArray(loc.photos) ? loc.photos : [];
      const photos = (baseDoc.photos || []).map((p, idx) => ({
        ...p,
        title: (locPhotos[idx] && locPhotos[idx].title) || p.title,
        caption: (locPhotos[idx] && locPhotos[idx].caption) || p.caption
      }));
      const cert = baseDoc.certificate
        ? {
            ...baseDoc.certificate,
            title: (loc.certificate && loc.certificate.title) || baseDoc.certificate.title,
            subtitle: (loc.certificate && loc.certificate.subtitle) || baseDoc.certificate.subtitle,
            caption: (loc.certificate && loc.certificate.caption) || baseDoc.certificate.caption
          }
        : null;
      localizedDoc = {
        ...baseDoc,
        galleryTitle: loc.galleryTitle || baseDoc.galleryTitle,
        photos,
        certificate: cert
      };
    }

    return {
      ...org,
      title: loc.title || org.title,
      organization: loc.organization || org.organization,
      period: loc.period || org.period,
      category: loc.category || org.category,
      headline: loc.headline || org.headline,
      keyContributions: Array.isArray(loc.keyContributions) ? loc.keyContributions : org.keyContributions,
      overview: {
        ...org.overview,
        summary: loc.summary || org.overview.summary,
        context: loc.context || org.overview.context,
        responsibilities: Array.isArray(loc.responsibilities) ? loc.responsibilities : org.overview.responsibilities,
        skills: Array.isArray(loc.skills) ? loc.skills : org.overview.skills
      },
      details: {
        ...org.details,
        contributions: Array.isArray(loc.contributions) ? loc.contributions : org.details.contributions,
        outcomes: Array.isArray(loc.outcomes) ? loc.outcomes : org.details.outcomes,
        tools: Array.isArray(loc.tools) ? loc.tools : org.details.tools
      },
      documentation: localizedDoc
    };
  }

  function renderOrgModal(rawOrg) {
    const org = getLocalizedOrgData(rawOrg);
    const hasDocs = org.documentation && org.documentation.hasDocumentation;
    const h = tVal('organizations.modalHeadings') || {};
    const tabsDict = tVal('organizations.modalTabs') || {};

    const focusLabel = (h.focusRoles && h.focusRoles[org.roleType])
      ? h.focusRoles[org.roleType]
      : `${org.roleType} ${h.focus || 'Focus'}`;

    // Brand Logo or Monogram
    let logoHtml = '';
    if (org.logo) {
      logoHtml = `
        <div class="org-modal-logo-wrap">
          <img src="${org.logo}" alt="${esc(org.logoAlt || org.organization + ' Logo')}" class="org-modal-logo" width="50" height="50">
        </div>
      `;
    } else {
      logoHtml = `
        <div class="org-modal-monogram-wrap" aria-label="${esc(org.organization)}">
          <span class="org-modal-monogram">${esc(org.monogram || 'ORG')}</span>
        </div>
      `;
    }

    // Key Highlights Grid
    const highlightsHtml = (org.keyContributions || []).map(item => `
      <div class="org-highlight-card">
        <h4>${esc(item.title)}</h4>
        <p>${esc(item.desc)}</p>
      </div>
    `).join('');

    const tablistAria = tFmt('organizations.modalHeadings.tablistAriaTemplate', { title: org.title }, `${org.title} details tabs`);
    const docTabLabel = (org.documentation && org.documentation.certificate)
      ? (tabsDict.documentationCert || 'Documentation & Certificate')
      : (tabsDict.documentation || 'Documentation');

    // Tab Navigation Buttons
    let tabNavHtml = '';
    if (hasDocs) {
      tabNavHtml = `
        <div class="org-tab-nav" role="tablist" aria-label="${esc(tablistAria)}">
          <button type="button" class="org-tab-btn is-active" role="tab" id="org-tab-${org.id}-0" aria-selected="true" aria-controls="org-panel-${org.id}-0" data-tab="0">
            <span class="org-tab-num">01</span>
            <span class="org-tab-label">${esc(tabsDict.overview || 'Overview & Scope')}</span>
          </button>
          <button type="button" class="org-tab-btn" role="tab" id="org-tab-${org.id}-1" aria-selected="false" aria-controls="org-panel-${org.id}-1" data-tab="1" tabindex="-1">
            <span class="org-tab-num">02</span>
            <span class="org-tab-label">${esc(tabsDict.contributions || 'Contributions & Skills')}</span>
          </button>
          <button type="button" class="org-tab-btn" role="tab" id="org-tab-${org.id}-2" aria-selected="false" aria-controls="org-panel-${org.id}-2" data-tab="2" tabindex="-1">
            <span class="org-tab-num">03</span>
            <span class="org-tab-label">${esc(docTabLabel)}</span>
          </button>
        </div>
      `;
    } else {
      tabNavHtml = `
        <div class="org-tab-nav cols-2" role="tablist" aria-label="${esc(tablistAria)}">
          <button type="button" class="org-tab-btn is-active" role="tab" id="org-tab-${org.id}-0" aria-selected="true" aria-controls="org-panel-${org.id}-0" data-tab="0">
            <span class="org-tab-num">01</span>
            <span class="org-tab-label">${esc(tabsDict.overview || 'Overview & Scope')}</span>
          </button>
          <button type="button" class="org-tab-btn" role="tab" id="org-tab-${org.id}-1" aria-selected="false" aria-controls="org-panel-${org.id}-1" data-tab="1" tabindex="-1">
            <span class="org-tab-num">02</span>
            <span class="org-tab-label">${esc(tabsDict.contributions || 'Contributions & Skills')}</span>
          </button>
        </div>
      `;
    }

    // Panel 0: Overview & Scope
    const respItems = (org.overview.responsibilities || []).map(r => `<li>${esc(r)}</li>`).join('');
    const skillChips = (org.overview.skills || []).map(s => `<span class="org-chip">${esc(s)}</span>`).join('');

    const panel0Html = `
      <div class="org-tab-panel is-active" id="org-panel-${org.id}-0" role="tabpanel" aria-labelledby="org-tab-${org.id}-0" tabindex="0">
        <p class="org-prose-lead">${esc(org.overview.summary)}</p>
        <div class="org-context-box">
          <strong>${esc(h.contextMandate || 'Organizational Context & Mandate:')}</strong> ${esc(org.overview.context)}
        </div>
        <h4 class="org-subhead">${esc(h.coreResponsibilities || 'Core Responsibilities')}</h4>
        <ul class="org-responsibilities-list">
          ${respItems}
        </ul>
        <h4 class="org-subhead">${esc(h.appliedCompetencies || 'Applied Competencies')}</h4>
        <div class="org-chips-row">
          ${skillChips}
        </div>
      </div>
    `;

    // Panel 1: Contributions & Skills
    const contribCards = (org.details.contributions || []).map(c => `
      <div class="org-contrib-card">
        <strong>${esc(c.label)}</strong>
        <p>${esc(c.text)}</p>
      </div>
    `).join('');

    const outcomeItems = (org.details.outcomes || []).map(o => `<li>${esc(o)}</li>`).join('');
    const toolChips = (org.details.tools || []).map(tl => `<span class="org-chip">${esc(tl)}</span>`).join('');

    const panel1Html = `
      <div class="org-tab-panel" id="org-panel-${org.id}-1" role="tabpanel" aria-labelledby="org-tab-${org.id}-1" tabindex="0">
        <h4 class="org-subhead">${esc(h.keyIndividualContributions || 'Key Individual Contributions')}</h4>
        <div class="org-contrib-list">
          ${contribCards}
        </div>
        <h4 class="org-subhead">${esc(h.outcomesImpact || 'Verified Outcomes & Impact')}</h4>
        <ul class="org-responsibilities-list">
          ${outcomeItems}
        </ul>
        <h4 class="org-subhead">${esc(h.toolsPlatforms || 'Methodologies & Tools Utilized')}</h4>
        <div class="org-chips-row">
          ${toolChips}
        </div>
      </div>
    `;

    // Panel 2: Documentation & Certificate (If Available)
    let panel2Html = '';
    if (hasDocs) {
      const doc = org.documentation;
      let galleryHtml = '';
      const clickExpand = h.clickExpand || 'Click to expand ↗';
      const clickExpandCert = h.clickExpandCert || 'Click to expand certificate ↗';
      const clickPhotoTitle = h.clickPhotoTitle || 'Click to view high-resolution photo in lightbox';
      const clickCertTitle = h.clickCertTitle || 'Click to open official certificate in lightbox';

      if (doc.galleryType === 'carousel') {
        const initialIdx = Math.max(0, Math.min(currentHmsiPhotoIndex, doc.photos.length - 1));
        const initialPhoto = doc.photos[initialIdx];
        const thumbBtns = doc.photos.map((p, idx) => {
          const thumbAria = tFmt('organizations.modalHeadings.viewPhotoAriaTemplate', { index: idx + 1, title: p.title }, `View photo ${idx + 1}: ${p.title}`);
          return `
            <button type="button" class="org-thumb-btn ${idx === initialIdx ? 'is-active' : ''}" data-thumb-idx="${idx}" aria-label="${esc(thumbAria)}">
              <img src="${p.src}" alt="${esc(p.title)}" loading="lazy">
            </button>
          `;
        }).join('');

        const counterText = tFmt('organizations.modalHeadings.photoCounterTemplate', { current: initialIdx + 1, total: doc.photos.length }, `Photo ${initialIdx + 1} of ${doc.photos.length}`);

        galleryHtml = `
          <div class="org-gallery-widget" id="hmsi-gallery-widget">
            <div class="org-gallery-head">
              <span class="org-gallery-title">${esc(h.activityDocTitle || 'Activity Photographic Documentation')}</span>
              <span class="org-gallery-counter" id="hmsi-photo-counter">${esc(counterText)}</span>
            </div>
            <div class="org-featured-frame" id="hmsi-featured-frame" data-lightbox="${initialPhoto.src}" data-caption="${esc(initialPhoto.caption)} — ${esc(org.organization)}" data-alt="${esc(initialPhoto.title)}" role="button" tabindex="0" title="${esc(clickPhotoTitle)}">
              <img id="hmsi-featured-img" src="${initialPhoto.src}" alt="${esc(initialPhoto.title)}" loading="lazy">
              <div class="org-frame-zoom-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                <span>${esc(clickExpand)}</span>
              </div>
            </div>
            <p class="org-gallery-caption" id="hmsi-featured-caption">${esc(initialPhoto.caption)}</p>
            <div class="org-gallery-controls">
              <button type="button" class="org-gallery-nav-btn" id="hmsi-prev-btn" aria-label="${esc(h.prevPhotoAria || 'Previous photo')}">‹</button>
              <div class="org-thumb-strip" id="hmsi-thumb-strip" role="group" aria-label="${esc(h.thumbStripAria || 'Photo thumbnails')}">
                ${thumbBtns}
              </div>
              <button type="button" class="org-gallery-nav-btn" id="hmsi-next-btn" aria-label="${esc(h.nextPhotoAria || 'Next photo')}">›</button>
            </div>
          </div>
        `;
      } else if (doc.galleryType === 'static-cards') {
        const photoCards = doc.photos.map(p => `
          <div class="org-static-photo-card" data-lightbox="${p.src}" data-caption="${esc(p.caption)} — ${esc(org.organization)}" data-alt="${esc(p.title)}" role="button" tabindex="0" title="${esc(clickPhotoTitle)}">
            <div class="org-static-photo-frame">
              <img src="${p.src}" alt="${esc(p.title)}" loading="lazy">
              <div class="org-frame-zoom-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                <span>${esc(clickExpand)}</span>
              </div>
            </div>
            <p class="org-static-photo-caption">${esc(p.caption)}</p>
          </div>
        `).join('');

        const galleryHeading = doc.galleryTitle || (rawOrg.category && rawOrg.category.includes('LABORATORY') ? (h.labDocTitle || 'Laboratory Activity Documentation') : (h.eventDocTitle || 'Event Photographic Documentation'));
        galleryHtml = `
          <h4 class="org-subhead">${esc(galleryHeading)}</h4>
          <div class="org-static-photos-grid">
            ${photoCards}
          </div>
        `;
      }

      // Certificate Preview Card
      let certHtml = '';
      if (doc.certificate) {
        certHtml = `
          <h4 class="org-subhead">${esc(h.verifiedCertHeading || 'Verified Certificate of Completion / Appointment')}</h4>
          <div class="org-cert-card" data-lightbox="${doc.certificate.src}" data-caption="${esc(doc.certificate.caption)}" data-alt="${esc(doc.certificate.title)}" role="button" tabindex="0" title="${esc(clickCertTitle)}">
            <div class="org-cert-header">
              <div class="org-cert-title-group">
                <h5 class="org-cert-title">${esc(doc.certificate.title)}</h5>
                <p class="org-cert-subtitle">${esc(doc.certificate.subtitle)}</p>
              </div>
              <span class="org-cert-badge">${esc(h.verifiedCredential || 'Verified Credential')}</span>
            </div>
            <div class="org-cert-preview-wrap">
              <img src="${doc.certificate.src}" alt="${esc(doc.certificate.title)}" loading="lazy">
              <div class="org-frame-zoom-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                <span>${esc(clickExpandCert)}</span>
              </div>
            </div>
          </div>
        `;
      }

      panel2Html = `
        <div class="org-tab-panel" id="org-panel-${org.id}-2" role="tabpanel" aria-labelledby="org-tab-${org.id}-2" tabindex="0">
          ${galleryHtml}
          ${certHtml}
        </div>
      `;
    }

    return `
      <div class="org-modal-header">
        <div class="org-modal-category-row">
          <span class="org-modal-category">${esc(org.category)}</span>
          <span class="org-modal-verified-pill">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
            ${esc(h.verifiedCv || 'Verified CV Record')}
          </span>
        </div>
        <div class="org-modal-title-row">
          ${logoHtml}
          <div>
            <h2 id="org-modal-title" class="org-modal-title">${esc(org.title)}</h2>
            <p class="org-modal-entity">${esc(org.organization)}</p>
          </div>
        </div>
        <div class="org-modal-period-badge">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <span>${esc(org.period)}</span>
        </div>
      </div>

      <!-- Core Contributions Highlight Box -->
      <div class="org-highlights-box">
        <div class="org-highlights-header">
          <span class="org-highlights-eyebrow">${esc(h.myContributions || 'MY CORE CONTRIBUTIONS')}</span>
          <span class="org-highlights-role">${esc(focusLabel)}</span>
        </div>
        <div class="org-highlights-grid">
          ${highlightsHtml}
        </div>
      </div>

      <!-- Tabbed Details -->
      <div class="org-tabs-container">
        ${tabNavHtml}
        <div class="org-tab-panels">
          ${panel0Html}
          ${panel1Html}
          ${panel2Html}
        </div>
      </div>

      <!-- Modal Footer -->
      <div class="org-modal-footer">
        <p class="org-modal-footer-note">${esc(h.sourceNote || "Source: Azhara Rahma Effendi's verified Academic & Professional Curriculum Vitae (CV) records.")}</p>
        <button type="button" class="org-modal-close-bottom-btn" id="org-modal-close-bottom">${esc(h.closeDetails || 'Close Details')}</button>
      </div>
    `;
  }

  // Tab Switching Logic
  function initOrgModalTabs(container, initialTabIndex = 0) {
    const tabs = container.querySelectorAll('.org-tab-btn');
    const panels = container.querySelectorAll('.org-tab-panel');

    function activateTab(targetIndex) {
      const clamped = Math.max(0, Math.min(targetIndex, tabs.length - 1));
      currentOpenOrgTab = clamped;
      tabs.forEach((tab, i) => {
        const isMatch = i === clamped;
        tab.classList.toggle('is-active', isMatch);
        tab.setAttribute('aria-selected', String(isMatch));
        tab.setAttribute('tabindex', isMatch ? '0' : '-1');
      });

      panels.forEach((panel, i) => {
        panel.classList.toggle('is-active', i === clamped);
      });
    }

    if (initialTabIndex > 0 && initialTabIndex < tabs.length) {
      activateTab(initialTabIndex);
    } else {
      currentOpenOrgTab = 0;
    }

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const idx = parseInt(tab.getAttribute('data-tab'), 10);
        activateTab(idx);
      });

      tab.addEventListener('keydown', e => {
        const currentIdx = parseInt(tab.getAttribute('data-tab'), 10);
        let nextIdx = null;

        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          nextIdx = (currentIdx + 1) % tabs.length;
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          nextIdx = (currentIdx - 1 + tabs.length) % tabs.length;
        } else if (e.key === 'Home') {
          e.preventDefault();
          nextIdx = 0;
        } else if (e.key === 'End') {
          e.preventDefault();
          nextIdx = tabs.length - 1;
        }

        if (nextIdx !== null) {
          activateTab(nextIdx);
          tabs[nextIdx].focus();
        }
      });
    });
  }

  // HMSI Interactive Carousel Gallery
  function initHmsiGallery(container, org, initialIdx = 0) {
    const photos = org.documentation ? org.documentation.photos : [];
    const featuredFrame = container.querySelector('#hmsi-featured-frame');
    const featuredImg = container.querySelector('#hmsi-featured-img');
    const featuredCaption = container.querySelector('#hmsi-featured-caption');
    const counterEl = container.querySelector('#hmsi-photo-counter');
    const prevBtn = container.querySelector('#hmsi-prev-btn');
    const nextBtn = container.querySelector('#hmsi-next-btn');
    const thumbBtns = container.querySelectorAll('.org-thumb-btn');

    if (!featuredFrame || !featuredImg || !photos || photos.length === 0) return;

    let currentIndex = Math.max(0, Math.min(initialIdx, photos.length - 1));
    currentHmsiPhotoIndex = currentIndex;
    const total = photos.length;

    function renderPhoto(idx) {
      currentIndex = (idx + total) % total;
      currentHmsiPhotoIndex = currentIndex;
      const photo = photos[currentIndex];

      featuredImg.src = photo.src;
      featuredImg.alt = photo.title;
      featuredFrame.setAttribute('data-lightbox', photo.src);
      featuredFrame.setAttribute('data-caption', `${photo.caption} — ${org.organization}`);
      featuredFrame.setAttribute('data-alt', photo.title);

      if (featuredCaption) {
        featuredCaption.textContent = photo.caption;
      }
      if (counterEl) {
        counterEl.textContent = tFmt('organizations.modalHeadings.photoCounterTemplate', { current: currentIndex + 1, total }, `Photo ${currentIndex + 1} of ${total}`);
      }

      thumbBtns.forEach((btn, i) => {
        btn.classList.toggle('is-active', i === currentIndex);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', e => {
        e.stopPropagation();
        renderPhoto(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', e => {
        e.stopPropagation();
        renderPhoto(currentIndex + 1);
      });
    }

    thumbBtns.forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-thumb-idx'), 10);
        renderPhoto(idx);
      });
    });

    // Keyboard navigation within gallery
    const galleryWidget = container.querySelector('#hmsi-gallery-widget');
    if (galleryWidget) {
      galleryWidget.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          renderPhoto(currentIndex - 1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          renderPhoto(currentIndex + 1);
        }
      });
    }
  }

  // Organization Modal Open / Close Controller & Carousel State (Phase 8F / 9Q)
  const orgModal = document.querySelector('#org-modal');
  const orgModalBody = document.querySelector('#org-modal-body');
  const orgModalCloseBtn = document.querySelector('#org-modal-close');
  let lastFocusedOrgEl = null;
  let modalOpenedViaKeyboard = false;
  let lastInputWasKeyboard = false;
  let lastPointerDownAt = 0;
  let suppressOrgCardClickUntil = 0;

  document.addEventListener('keydown', e => {
    if (e.key === 'Tab' || e.key.startsWith('Arrow') || e.key === 'Enter' || e.key === ' ') {
      lastInputWasKeyboard = true;
    }
  }, { capture: true, passive: true });

  document.addEventListener('pointerdown', () => {
    lastInputWasKeyboard = false;
    lastPointerDownAt = Date.now();
  }, { capture: true, passive: true });

  function notifyOrgModalState() {
    if (typeof window.__syncOrgAutoplay === 'function') {
      window.__syncOrgAutoplay();
    }
  }

  function restoreOrgModalFocus() {
    if (!modalOpenedViaKeyboard) {
      modalOpenedViaKeyboard = false;
      return;
    }
    modalOpenedViaKeyboard = false;
    if (lastFocusedOrgEl && lastFocusedOrgEl.isConnected && typeof lastFocusedOrgEl.focus === 'function') {
      lastFocusedOrgEl.focus();
    }
  }

  function openOrgModal(orgId, options = {}) {
    const { preserveState = false } = options;
    const org = orgExperiences[orgId];
    if (!org || !orgModal || !orgModalBody) return;

    const localizedOrg = getLocalizedOrgData(org);
    const savedTab = preserveState ? currentOpenOrgTab : 0;
    const savedPhotoIdx = preserveState ? currentHmsiPhotoIndex : 0;
    const savedScrollTop = preserveState ? orgModal.scrollTop : 0;

    currentOpenOrgId = orgId;
    if (!preserveState) {
      currentOpenOrgTab = 0;
      currentHmsiPhotoIndex = 0;
      modalOpenedViaKeyboard = lastInputWasKeyboard;
      const activeEl = document.activeElement;
      if (activeEl && activeEl.classList && activeEl.closest('.is-org-clone')) {
        const canonicalCard = document.querySelector(`.org-gallery-card[data-org="${orgId}"]`);
        lastFocusedOrgEl = canonicalCard ? (canonicalCard.querySelector('.org-explore-btn') || canonicalCard) : activeEl;
      } else {
        lastFocusedOrgEl = activeEl;
      }
    }

    orgModalBody.innerHTML = renderOrgModal(org);

    // Initialize Tabs
    initOrgModalTabs(orgModalBody, savedTab);

    // Initialize Gallery if HMSI
    if (localizedOrg.documentation && localizedOrg.documentation.galleryType === 'carousel') {
      initHmsiGallery(orgModalBody, localizedOrg, savedPhotoIdx);
    }

    // Bottom close button inside modal
    const bottomClose = orgModalBody.querySelector('#org-modal-close-bottom');
    if (bottomClose) {
      bottomClose.addEventListener('click', closeOrgModal);
    }

    document.body.classList.add('org-modal-open');
    if (!orgModal.open) {
      orgModal.showModal();
    }
    notifyOrgModalState();

    if (preserveState) {
      orgModal.scrollTop = savedScrollTop;
    } else if (orgModalCloseBtn) {
      orgModalCloseBtn.focus();
    }
  }

  window.refreshOpenOrgModal = function() {
    if (currentOpenOrgId && orgModal && orgModal.open) {
      openOrgModal(currentOpenOrgId, { preserveState: true });
    }
  };

  function closeOrgModal() {
    if (!orgModal || !orgModal.open) return;
    orgModal.close();
    currentOpenOrgId = null;
    document.body.classList.remove('org-modal-open');
    restoreOrgModalFocus();
    notifyOrgModalState();
  }

  // Event Listeners for Opening Modal (supports originals and seamless carousel clones)
  document.addEventListener('click', e => {
    if (Date.now() < suppressOrgCardClickUntil) {
      const anyOrgTarget = e.target.closest('.org-explore-btn, .org-gallery-card');
      if (anyOrgTarget) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
    }

    const btn = e.target.closest('.org-explore-btn');
    if (btn) {
      e.preventDefault();
      const parentCard = btn.closest('.org-gallery-card');
      const orgId = btn.getAttribute('data-org') || btn.getAttribute('data-org-source') || (parentCard && (parentCard.getAttribute('data-org') || parentCard.getAttribute('data-org-source')));
      if (orgId) openOrgModal(orgId);
      return;
    }

    // Also handle click directly on card (if not clicking another interactive element)
    const card = e.target.closest('.org-gallery-card, .org-timeline-card');
    if (card && !e.target.closest('a, button, input')) {
      const orgId = card.getAttribute('data-org') || card.getAttribute('data-org-source');
      if (orgId) openOrgModal(orgId);
    }
  });

  // Keyboard accessibility on cards (Enter or Space)
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.org-gallery-card, .org-timeline-card');
      if (card && e.target === card) {
        e.preventDefault();
        const orgId = card.getAttribute('data-org') || card.getAttribute('data-org-source');
        if (orgId) openOrgModal(orgId);
      }
    }
  });

  if (orgModalCloseBtn) {
    orgModalCloseBtn.addEventListener('click', closeOrgModal);
  }

  if (orgModal) {
    // Close on backdrop click
    orgModal.addEventListener('click', e => {
      if (e.target === orgModal) {
        closeOrgModal();
      }
    });

    // Native Esc key cancel & close sync
    orgModal.addEventListener('cancel', () => {
      currentOpenOrgId = null;
      document.body.classList.remove('org-modal-open');
      restoreOrgModalFocus();
      queueMicrotask(notifyOrgModalState);
    });

    orgModal.addEventListener('close', () => {
      currentOpenOrgId = null;
      document.body.classList.remove('org-modal-open');
      notifyOrgModalState();
    });
  }

  // IntersectionObserver for Scroll Feedback (canonical cards only)
  if ('IntersectionObserver' in window) {
    const cards = Array.from(document.querySelectorAll('.org-gallery-card, .org-timeline-card'))
      .filter(card => !card.classList.contains('is-org-clone'));
    if (cards.length > 0) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          entry.target.classList.toggle('is-in-view', entry.isIntersecting);
        });
      }, {
        threshold: 0.35,
        rootMargin: '0px 0px -50px 0px'
      });

      cards.forEach(card => observer.observe(card));
    }
  }

  // Category Filtering & Continuous Infinite Carousel for Organizational Experience (Phase 9Q)
  const orgFilterBtns = document.querySelectorAll('.org-filter-btn');
  const orgGalleryGrid = document.getElementById('org-gallery-grid');
  const orgViewport = document.getElementById('org-carousel-viewport');
  const orgCarouselNav = document.getElementById('org-carousel-nav');
  const orgPrevBtn = document.getElementById('org-prev-btn');
  const orgNextBtn = document.getElementById('org-next-btn');
  const orgLiveRegion = document.getElementById('org-filter-live-region');

  let activeOrgCategory = 'all';

  if (orgGalleryGrid) {
    const canonicalCards = Array.from(orgGalleryGrid.children).filter(
      el => el.classList && el.classList.contains('org-gallery-card') && !el.classList.contains('is-org-clone')
    );
    const CANONICAL_ORG_IDS = canonicalCards.map(el => el.getAttribute('data-org')).filter(Boolean);
    const TOTAL_ORG_CARDS = canonicalCards.length;
    const SPEED_DESKTOP_PX_PER_SEC = 35;
    const AUTOPLAY_MOBILE_DWELL_MS = 2200;
    const MANUAL_GLIDE_MS = 480;
    const MANUAL_RESUME_SETTLE_MS = 320;
    const SPEED_RAMP_MS = 200;

    const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const isReducedMotion = () => Boolean(reducedMotionQuery && reducedMotionQuery.matches);
    const isAllOrgActive = () => activeOrgCategory === 'all';
    const getTargetSpeed = () => SPEED_DESKTOP_PX_PER_SEC;

    let offsetPx = 0;
    let loopSpanPx = 0;
    let stepPx = 0;
    let baseRestShiftPx = 0;
    let cloneCountBuilt = 0;

    let rafId = null;
    let lastFrameTime = 0;
    let speedRampStart = 0;
    let resumeAfterTime = 0;
    let mobileDwellStart = 0;
    let glideState = null;

    let isViewportHovered = false;
    let isNavHovered = false;
    let isFocusWithinCarousel = false;
    let isTouchActive = false;
    let lastTouchInteractionAt = 0;

    function isSyntheticTouchHover(e) {
      if (e && e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents) return true;
      return Date.now() - lastTouchInteractionAt < 800;
    }

    function getOriginalCards() {
      return Array.from(orgGalleryGrid.children).filter(
        el => el.classList && el.classList.contains('org-gallery-card') && !el.classList.contains('is-org-clone')
      );
    }

    function removeOrgClones() {
      Array.from(orgGalleryGrid.children).forEach(el => {
        if (el.classList && el.classList.contains('is-org-clone')) {
          el.remove();
        }
      });
      cloneCountBuilt = 0;
    }

    function getVisibleCols() {
      const cssCols = parseInt(getComputedStyle(orgGalleryGrid).getPropertyValue('--org-cols'), 10);
      if (cssCols > 0) return cssCols;
      if (window.innerWidth <= 767) return 1;
      if (window.innerWidth <= 1000) return 2;
      return 3;
    }

    function isSingleCardMode() {
      return getVisibleCols() === 1;
    }

    function createOrgClone(sourceNode, roleClass) {
      const clone = sourceNode.cloneNode(true);
      const srcOrg = sourceNode.getAttribute('data-org') || '';
      clone.classList.add('is-org-clone', roleClass);
      clone.classList.remove('is-hidden', 'is-in-view');
      clone.setAttribute('aria-hidden', 'true');
      clone.setAttribute('tabindex', '-1');
      clone.setAttribute('data-org-carousel-clone', 'true');
      clone.setAttribute('data-org-source', srcOrg);
      clone.removeAttribute('data-org');
      clone.removeAttribute('data-org-cat');
      clone.removeAttribute('id');
      clone.removeAttribute('aria-labelledby');
      clone.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
      clone.querySelectorAll('.org-explore-btn').forEach(btn => {
        const btnOrg = btn.getAttribute('data-org') || srcOrg;
        btn.setAttribute('data-org-source', btnOrg);
        btn.removeAttribute('data-org');
      });
      clone.querySelectorAll('a, button, input, select, textarea, [tabindex]').forEach(node => {
        node.setAttribute('tabindex', '-1');
      });
      return clone;
    }

    function ensureOrgClones(forceRebuild = false) {
      if (forceRebuild) {
        removeOrgClones();
      }
      const neededTrailing = Math.min(TOTAL_ORG_CARDS, getVisibleCols() + 1);
      const neededLeading = TOTAL_ORG_CARDS > 1 ? 1 : 0;
      const currentLeading = orgGalleryGrid.querySelectorAll('.is-org-leading-clone').length;
      const currentTrailing = orgGalleryGrid.querySelectorAll('.is-org-trailing-clone').length;
      if (!forceRebuild && currentLeading === neededLeading && currentTrailing === neededTrailing) {
        cloneCountBuilt = neededLeading + neededTrailing;
        return;
      }

      removeOrgClones();
      const originals = getOriginalCards();
      if (neededLeading > 0 && originals.length > 0) {
        orgGalleryGrid.insertBefore(createOrgClone(originals[originals.length - 1], 'is-org-leading-clone'), originals[0]);
      }
      for (let i = 0; i < neededTrailing && i < originals.length; i++) {
        orgGalleryGrid.appendChild(createOrgClone(originals[i], 'is-org-trailing-clone'));
      }
      cloneCountBuilt = neededLeading + Math.min(neededTrailing, originals.length);
    }

    function measureTrackMetrics() {
      const originals = getOriginalCards();
      const firstLeadingClone = orgGalleryGrid.querySelector('.is-org-leading-clone');
      const firstTrailingClone = orgGalleryGrid.querySelector('.is-org-trailing-clone');
      const refEl = document.querySelector('#organizations .section-rule') || document.querySelector('#organizations .org-container');
      const gutterPx = refEl && orgViewport
        ? Math.max(0, refEl.getBoundingClientRect().left - orgViewport.getBoundingClientRect().left)
        : 0;
      const cardWidth = originals[0] ? originals[0].getBoundingClientRect().width : 0;
      const vpWidth = orgViewport ? orgViewport.getBoundingClientRect().width : 0;
      const desiredLeftPx = (isSingleCardMode() && vpWidth > 0 && cardWidth > 0)
        ? Math.max(0, (vpWidth - cardWidth) / 2)
        : gutterPx;

      let measured = false;
      if (originals.length > 0 && firstTrailingClone) {
        const span = firstTrailingClone.getBoundingClientRect().left - originals[0].getBoundingClientRect().left;
        if (span > 0) {
          loopSpanPx = span;
          stepPx = loopSpanPx / TOTAL_ORG_CARDS;
          measured = true;
        }
      }
      if (!measured) {
        const gap = parseFloat(getComputedStyle(orgGalleryGrid).columnGap || getComputedStyle(orgGalleryGrid).gap) || 26;
        stepPx = cardWidth > 0 ? cardWidth + gap : 0;
        loopSpanPx = stepPx * TOTAL_ORG_CARDS;
      }

      if (originals.length > 0 && firstLeadingClone) {
        const leadSpan = originals[0].getBoundingClientRect().left - firstLeadingClone.getBoundingClientRect().left;
        baseRestShiftPx = leadSpan > 0 ? leadSpan - desiredLeftPx : Math.max(0, stepPx - desiredLeftPx);
      } else {
        baseRestShiftPx = 0;
      }
    }

    function normalizeOffset(px) {
      if (!loopSpanPx || loopSpanPx <= 0) return 0;
      return ((px % loopSpanPx) + loopSpanPx) % loopSpanPx;
    }

    function snapOffsetToNearestSlot(px) {
      if (!stepPx || stepPx <= 0 || !loopSpanPx || loopSpanPx <= 0) return 0;
      const norm = normalizeOffset(px);
      const slot = Math.round(norm / stepPx) % TOTAL_ORG_CARDS;
      return normalizeOffset(slot * stepPx);
    }

    function applyTrackTransform(rawPx) {
      const shiftPx = baseRestShiftPx + rawPx;
      orgGalleryGrid.style.transform = shiftPx === 0 ? 'translate3d(0, 0, 0)' : `translate3d(${-shiftPx.toFixed(3)}px, 0, 0)`;
    }

    function updateControlsUI() {
      if (orgPrevBtn) orgPrevBtn.setAttribute('aria-label', t('organizations.prevAria', 'Previous experience'));
      if (orgNextBtn) orgNextBtn.setAttribute('aria-label', t('organizations.nextAria', 'Next experience'));
      if (orgCarouselNav) {
        orgCarouselNav.setAttribute(
          'aria-label',
          t('organizations.carouselNavAria', 'Organizational experience carousel navigation')
        );
      }
      if (orgLiveRegion) {
        if (isAllOrgActive()) {
          orgLiveRegion.textContent = t('organizations.liveAll', 'Showing all 6 organizational experiences.');
        } else {
          const visibleCount = getOriginalCards().filter(card => !card.classList.contains('is-hidden')).length;
          orgLiveRegion.textContent = tFmt(
            visibleCount === 1 ? 'organizations.liveCountSingle' : 'organizations.liveCountPlural',
            { count: visibleCount },
            `Showing ${visibleCount} ${visibleCount === 1 ? 'organizational experience' : 'organizational experiences'}.`
          );
        }
      }
    }

    function isModalBlockingScroll() {
      const lightbox = document.getElementById('image-lightbox');
      return Boolean((orgModal && orgModal.open) || (lightbox && lightbox.open));
    }

    function shouldScrollContinuously() {
      return (
        isAllOrgActive() &&
        TOTAL_ORG_CARDS > 1 &&
        loopSpanPx > 0 &&
        !isViewportHovered &&
        !isNavHovered &&
        !isFocusWithinCarousel &&
        !isTouchActive &&
        !document.hidden &&
        !isReducedMotion() &&
        !isModalBlockingScroll()
      );
    }

    function stopAnimationLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function tickScroll(now) {
      rafId = null;
      if (!isAllOrgActive()) return;

      const singleCard = isSingleCardMode();

      if (glideState) {
        const elapsed = now - glideState.startTime;
        const progress = Math.min(1, elapsed / glideState.durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = glideState.fromPx + (glideState.toPx - glideState.fromPx) * eased;
        glideState.currentRawPx = current;
        offsetPx = normalizeOffset(current);
        applyTrackTransform(progress < 1 ? current : (singleCard ? snapOffsetToNearestSlot(glideState.toPx) : offsetPx));

        if (progress < 1) {
          rafId = requestAnimationFrame(tickScroll);
          return;
        }

        offsetPx = singleCard ? snapOffsetToNearestSlot(glideState.toPx) : normalizeOffset(glideState.toPx);
        glideState = null;
        applyTrackTransform(offsetPx);
        lastFrameTime = now;
        if (singleCard) {
          mobileDwellStart = now;
        } else {
          resumeAfterTime = now + MANUAL_RESUME_SETTLE_MS;
          speedRampStart = resumeAfterTime;
        }
        if (shouldScrollContinuously()) {
          rafId = requestAnimationFrame(tickScroll);
        }
        return;
      }

      if (!shouldScrollContinuously()) {
        return;
      }

      if (singleCard) {
        if (!mobileDwellStart) {
          mobileDwellStart = now;
        }
        if (now - mobileDwellStart >= AUTOPLAY_MOBILE_DWELL_MS && stepPx > 0) {
          const slot = Math.round(normalizeOffset(offsetPx) / stepPx) % TOTAL_ORG_CARDS;
          const fromPx = normalizeOffset(slot * stepPx);
          offsetPx = fromPx;
          glideState = {
            fromPx,
            toPx: fromPx + stepPx,
            currentRawPx: fromPx,
            startTime: now,
            durationMs: MANUAL_GLIDE_MS
          };
          mobileDwellStart = 0;
        }
        rafId = requestAnimationFrame(tickScroll);
        return;
      }

      if (now < resumeAfterTime) {
        lastFrameTime = now;
        rafId = requestAnimationFrame(tickScroll);
        return;
      }

      if (!lastFrameTime) lastFrameTime = now;
      const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;

      let speed = getTargetSpeed();
      if (speedRampStart > 0) {
        const rampProgress = Math.min(1, Math.max(0, (now - speedRampStart) / SPEED_RAMP_MS));
        speed *= rampProgress;
        if (rampProgress >= 1) speedRampStart = 0;
      }

      offsetPx = normalizeOffset(offsetPx + speed * dt);
      applyTrackTransform(offsetPx);

      rafId = requestAnimationFrame(tickScroll);
    }

    function syncScrollState(useRamp = true) {
      if (glideState) {
        if (rafId === null) {
          rafId = requestAnimationFrame(tickScroll);
        }
        return;
      }
      if (!shouldScrollContinuously()) {
        mobileDwellStart = 0;
        stopAnimationLoop();
        return;
      }
      const now = performance.now();
      lastFrameTime = now;
      if (isSingleCardMode()) {
        mobileDwellStart = now;
      } else if (useRamp && resumeAfterTime <= now) {
        speedRampStart = now;
      } else if (!useRamp) {
        speedRampStart = 0;
      }
      if (rafId === null) {
        rafId = requestAnimationFrame(tickScroll);
      }
    }

    function restoreCanonicalOrder() {
      stopAnimationLoop();
      glideState = null;
      mobileDwellStart = 0;
      removeOrgClones();
      orgGalleryGrid.style.transition = 'none';
      orgGalleryGrid.style.transform = '';

      const cardsById = new Map();
      getOriginalCards().forEach(node => {
        const id = node.getAttribute('data-org');
        if (id) cardsById.set(id, node);
      });
      CANONICAL_ORG_IDS.forEach(id => {
        const node = cardsById.get(id);
        if (node) orgGalleryGrid.appendChild(node);
      });
      offsetPx = 0;
      baseRestShiftPx = 0;
      if (orgViewport) orgViewport.scrollLeft = 0;
    }

    function slideBy(delta) {
      if (!isAllOrgActive() || TOTAL_ORG_CARDS <= 1) return;
      measureTrackMetrics();
      if (!stepPx || !loopSpanPx) return;

      const dir = delta >= 0 ? 1 : -1;
      const singleCard = isSingleCardMode();
      const basePx = glideState ? normalizeOffset(glideState.toPx) : normalizeOffset(offsetPx);
      let currentDisplayPx = normalizeOffset(glideState ? glideState.currentRawPx : offsetPx);

      let targetPx;
      if (singleCard) {
        const currentSlot = Math.round(basePx / stepPx) % TOTAL_ORG_CARDS;
        targetPx = (currentSlot + dir) * stepPx;
      } else if (dir > 0) {
        const nextSlot = Math.floor(basePx / stepPx) + 1;
        targetPx = nextSlot * stepPx;
        if (targetPx - basePx < stepPx * 0.35) {
          targetPx += stepPx;
        }
      } else {
        const prevSlot = Math.floor(basePx / stepPx);
        targetPx = prevSlot * stepPx;
        if (basePx - targetPx < stepPx * 0.35) {
          targetPx -= stepPx;
        }
      }

      if (isReducedMotion()) {
        stopAnimationLoop();
        glideState = null;
        offsetPx = singleCard ? snapOffsetToNearestSlot(targetPx) : normalizeOffset(targetPx);
        applyTrackTransform(offsetPx);
        return;
      }

      let fromPx = currentDisplayPx;
      if (targetPx < 0) {
        fromPx += loopSpanPx;
        targetPx += loopSpanPx;
      } else if (dir > 0 && targetPx < fromPx) {
        targetPx += loopSpanPx;
      }

      mobileDwellStart = 0;
      glideState = {
        fromPx,
        toPx: targetPx,
        currentRawPx: fromPx,
        startTime: performance.now(),
        durationMs: MANUAL_GLIDE_MS
      };
      if (rafId === null) {
        rafId = requestAnimationFrame(tickScroll);
      }
    }

    function syncOrgCarouselMode(resetToFirst = false, rebuildClones = false) {
      if (isAllOrgActive()) {
        if (resetToFirst) {
          restoreCanonicalOrder();
        }
        getOriginalCards().forEach(card => {
          card.classList.remove('is-hidden');
        });
        orgGalleryGrid.classList.add('is-carousel');
        ensureOrgClones(rebuildClones);
        if (orgCarouselNav) orgCarouselNav.hidden = false;
        if (orgViewport) orgViewport.scrollLeft = 0;
        measureTrackMetrics();
        if (resetToFirst) {
          offsetPx = 0;
        } else {
          offsetPx = isSingleCardMode() ? snapOffsetToNearestSlot(offsetPx) : normalizeOffset(offsetPx);
        }
        mobileDwellStart = performance.now();
        applyTrackTransform(offsetPx);
        updateControlsUI();
        syncScrollState(false);
      } else {
        stopAnimationLoop();
        restoreCanonicalOrder();
        orgGalleryGrid.classList.remove('is-carousel');
        orgGalleryGrid.style.transform = '';
        if (orgCarouselNav) orgCarouselNav.hidden = true;
        getOriginalCards().forEach(card => {
          const cardCat = card.getAttribute('data-org-cat');
          card.classList.toggle('is-hidden', cardCat !== activeOrgCategory);
        });
        updateControlsUI();
      }
    }

    function applyOrgFilter(targetCat) {
      activeOrgCategory = targetCat || 'all';
      isFocusWithinCarousel = false;

      orgFilterBtns.forEach(btn => {
        const isMatch = btn.getAttribute('data-org-filter') === activeOrgCategory;
        btn.classList.toggle('is-active', isMatch);
        btn.setAttribute('aria-pressed', String(isMatch));
      });

      orgGalleryGrid.setAttribute('data-active-filter', activeOrgCategory);
      syncOrgCarouselMode(true, false);

      if (orgLiveRegion) {
        if (isAllOrgActive()) {
          orgLiveRegion.textContent = t('organizations.liveAll', 'Showing all 6 organizational experiences.');
        } else {
          const visibleCount = getOriginalCards().filter(card => !card.classList.contains('is-hidden')).length;
          orgLiveRegion.textContent = tFmt(
            visibleCount === 1 ? 'organizations.liveCountSingle' : 'organizations.liveCountPlural',
            { count: visibleCount },
            `Showing ${visibleCount} ${visibleCount === 1 ? 'organizational experience' : 'organizational experiences'}.`
          );
        }
      }
    }

    orgFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filterCat = btn.getAttribute('data-org-filter');
        applyOrgFilter(filterCat);
      });
    });

    if (orgPrevBtn) {
      orgPrevBtn.addEventListener('click', e => {
        e.preventDefault();
        slideBy(-1);
      });
    }
    if (orgNextBtn) {
      orgNextBtn.addEventListener('click', e => {
        e.preventDefault();
        slideBy(1);
      });
    }
    if (orgCarouselNav) {
      orgCarouselNav.addEventListener('mouseenter', e => {
        if (isSyntheticTouchHover(e)) return;
        isNavHovered = true;
        if (!glideState) stopAnimationLoop();
      });
      orgCarouselNav.addEventListener('mouseleave', () => {
        isNavHovered = false;
        syncScrollState(true);
      });
      orgCarouselNav.addEventListener('touchstart', () => {
        lastTouchInteractionAt = Date.now();
      }, { passive: true });
      orgCarouselNav.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          slideBy(-1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          slideBy(1);
        }
      });
    }

    if (orgViewport) {
      orgViewport.addEventListener('mouseenter', e => {
        if (isSyntheticTouchHover(e)) return;
        isViewportHovered = true;
        if (!glideState) stopAnimationLoop();
      });
      orgViewport.addEventListener('mouseleave', () => {
        isViewportHovered = false;
        syncScrollState(true);
      });

      orgViewport.addEventListener('scroll', () => {
        if (orgViewport.scrollLeft !== 0) orgViewport.scrollLeft = 0;
      }, { passive: true });

      let touchStartX = 0;
      let touchStartY = 0;
      orgViewport.addEventListener('touchstart', e => {
        lastTouchInteractionAt = Date.now();
        if (e.changedTouches && e.changedTouches[0]) {
          touchStartX = e.changedTouches[0].clientX;
          touchStartY = e.changedTouches[0].clientY;
          isTouchActive = true;
          if (!glideState) stopAnimationLoop();
        }
      }, { passive: true });

      orgViewport.addEventListener('touchend', e => {
        lastTouchInteractionAt = Date.now();
        isTouchActive = false;
        if (!isAllOrgActive() || !e.changedTouches || !e.changedTouches[0]) {
          syncScrollState(true);
          return;
        }
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          suppressOrgCardClickUntil = Date.now() + 350;
          slideBy(dx < 0 ? 1 : -1);
        } else {
          syncScrollState(true);
        }
      }, { passive: true });

      orgViewport.addEventListener('touchcancel', () => {
        lastTouchInteractionAt = Date.now();
        isTouchActive = false;
        syncScrollState(true);
      }, { passive: true });

      orgViewport.addEventListener('focusin', e => {
        if (orgViewport.scrollLeft !== 0) orgViewport.scrollLeft = 0;
        const targetEl = e.target;
        const isPointerFocus = (Date.now() - lastPointerDownAt < 350) && !(targetEl && targetEl.matches && targetEl.matches(':focus-visible'));
        if (!isPointerFocus || lastInputWasKeyboard) {
          isFocusWithinCarousel = true;
          if (!glideState) stopAnimationLoop();
        }
        const card = targetEl && targetEl.closest ? targetEl.closest('.org-gallery-card') : null;
        if (!card || card.classList.contains('is-org-clone') || !isAllOrgActive()) return;
        const cRect = card.getBoundingClientRect();
        const vRect = orgViewport.getBoundingClientRect();
        if (cRect.left < vRect.left + 4 || cRect.right > vRect.right - 4) {
          orgViewport.scrollLeft = 0;
          const originals = getOriginalCards();
          const idx = originals.indexOf(card);
          if (idx >= 0 && stepPx > 0) {
            glideState = null;
            offsetPx = normalizeOffset(idx * stepPx);
            mobileDwellStart = performance.now();
            applyTrackTransform(offsetPx);
          }
        }
      });

      orgViewport.addEventListener('focusout', () => {
        queueMicrotask(() => {
          const active = document.activeElement;
          const stillInside = Boolean(active && orgViewport.contains(active));
          if (!stillInside) {
            isFocusWithinCarousel = false;
          }
          syncScrollState(true);
        });
      });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopAnimationLoop();
      } else {
        syncScrollState(true);
      }
    });

    if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', () => {
        glideState = null;
        syncScrollState(true);
      });
    }

    let resizeRafPending = false;
    window.addEventListener('resize', () => {
      if (orgViewport) orgViewport.scrollLeft = 0;
      if (!isAllOrgActive() || resizeRafPending) return;
      resizeRafPending = true;
      requestAnimationFrame(() => {
        resizeRafPending = false;
        if (!isAllOrgActive()) return;
        const prevSpan = loopSpanPx;
        const prevFraction = prevSpan > 0 ? normalizeOffset(offsetPx) / prevSpan : 0;
        glideState = null;
        const needed = Math.min(TOTAL_ORG_CARDS, getVisibleCols() + 1) + (TOTAL_ORG_CARDS > 1 ? 1 : 0);
        if (needed !== cloneCountBuilt) {
          ensureOrgClones(false);
        }
        measureTrackMetrics();
        const scaledPx = normalizeOffset(prevFraction * loopSpanPx);
        offsetPx = isSingleCardMode() ? snapOffsetToNearestSlot(scaledPx) : scaledPx;
        mobileDwellStart = performance.now();
        applyTrackTransform(offsetPx);
        updateControlsUI();
        syncScrollState(false);
      });
    }, { passive: true });

    window.addEventListener('pagehide', stopAnimationLoop);

    window.__syncOrgCarousel = syncOrgCarouselMode;
    window.__syncOrgAutoplay = () => syncScrollState(true);

    syncOrgCarouselMode(true, false);
  }
})();


// ==========================================================================
// PHASE 8G: PREMIUM INTERACTIVE SKILLS & TECHNOLOGY SHOWCASE
// Dynamic Grid, Category Filters, Detail Drawer & Project Navigation
// ==========================================================================
(function initSkillsShowcase() {
  function getLocalizedSkill(s) {
    const loc = tVal(`skills.items.${s.id}`) || {};
    const catMap = tVal('skills.categories') || {};
    return {
      ...s,
      name: loc.name || s.name,
      categoryLabel: catMap[s.category] || s.categoryLabel,
      applicationContext: loc.applicationContext || s.applicationContext,
      shortContext: loc.shortContext || s.shortContext,
      description: loc.description || s.description,
      usageContext: loc.usageContext || s.usageContext,
      relatedTitle: loc.relatedTitle || (s.relatedProject ? s.relatedProject.title : (s.relatedExperience ? s.relatedExperience.title : '')),
      transparencyNote: (typeof loc.transparencyNote === 'string' && loc.transparencyNote.length > 0) ? loc.transparencyNote : s.transparencyNote
    };
  }

  const skillsData = [
  {
    "id": "requirements-analysis",
    "name": "Requirements Analysis",
    "category": "business-analysis",
    "categoryLabel": "Business Analysis",
    "icon": "📋",
    "logo": null,
    "applicationContext": "Specification & Elicitation",
    "shortContext": "Functional & Non-Functional Specs",
    "description": "Translating stakeholder business needs into structured functional and non-functional requirements, system diagrams, and specifications for engineering execution.",
    "usageContext": "iStock Procurement & Inventory System (Integrated Course Project)",
    "relatedProject": {
      "id": "istock",
      "title": "iStock System"
    },
    "transparencyNote": null
  },
  {
    "id": "bpmn-modeling",
    "name": "BPMN Process Modeling",
    "category": "business-analysis",
    "categoryLabel": "Business Analysis",
    "icon": "🔄",
    "logo": null,
    "applicationContext": "Workflow & Notation Standards",
    "shortContext": "BPMN 2.0 Swimlanes & Gateways",
    "description": "Standardized business process modeling using BPMN 2.0, mapping swimlanes, sequential tasks, decision gateways, and automated vs manual operational handoffs.",
    "usageContext": "iStock Course Project & SAG Laboratory Study Group",
    "relatedProject": {
      "id": "istock",
      "title": "iStock System"
    },
    "transparencyNote": null
  },
  {
    "id": "gap-analysis",
    "name": "Gap Analysis",
    "category": "business-analysis",
    "categoryLabel": "Business Analysis",
    "icon": "🔍",
    "logo": null,
    "applicationContext": "Process & Capability Assessment",
    "shortContext": "As-Is vs To-Be Workflows",
    "description": "Evaluating operational gaps between existing As-Is procedures and target To-Be states to identify inefficiencies, redundant steps, and governance compliance hurdles.",
    "usageContext": "Transtrack IT Governance Analysis & iStock Course Project",
    "relatedProject": {
      "id": "transtrack",
      "title": "Transtrack Case"
    },
    "transparencyNote": null
  },
  {
    "id": "process-improvement",
    "name": "Process Improvement",
    "category": "business-analysis",
    "categoryLabel": "Business Analysis",
    "icon": "⚙️",
    "logo": null,
    "applicationContext": "Workflow Optimization",
    "shortContext": "Cost-Quality-Time Analysis",
    "description": "Redesigning business processes using cost, quality, time, and flexibility analysis; simulating operational scenarios to eliminate bottlenecks and optimize throughput.",
    "usageContext": "iStock Procurement & Inventory Course Project",
    "relatedProject": {
      "id": "istock",
      "title": "iStock System"
    },
    "transparencyNote": null
  },
  {
    "id": "use-cases",
    "name": "Use Case Modeling",
    "category": "business-analysis",
    "categoryLabel": "Business Analysis",
    "icon": "🧩",
    "logo": null,
    "applicationContext": "System Behavioral Modeling",
    "shortContext": "Actor Interaction & Flows",
    "description": "Defining system boundaries, user actor roles, preconditions, happy paths, and alternative exception flows through structured use case diagrams and specifications.",
    "usageContext": "iStock Procurement & Inventory System Course Project",
    "relatedProject": {
      "id": "istock",
      "title": "iStock System"
    },
    "transparencyNote": null
  },
  {
    "id": "user-stories",
    "name": "User Stories",
    "category": "business-analysis",
    "categoryLabel": "Business Analysis",
    "icon": "📝",
    "logo": null,
    "applicationContext": "Agile Functional Scenarios",
    "shortContext": "Acceptance Criteria",
    "description": "Formulating user-centered functional stories accompanied by measurable acceptance criteria to align development teams with user persona requirements.",
    "usageContext": "iStock Procurement & Inventory Course Project",
    "relatedProject": {
      "id": "istock",
      "title": "iStock System"
    },
    "transparencyNote": null
  },
  {
    "id": "stakeholder-communication",
    "name": "Stakeholder Communication",
    "category": "business-analysis",
    "categoryLabel": "Business Analysis",
    "icon": "🤝",
    "logo": null,
    "applicationContext": "Cross-Functional Alignment",
    "shortContext": "User Alignment & Reviews",
    "description": "Conducting stakeholder interviews, facilitating requirements walkthroughs, and bridging operational expectations between business divisions and technical developers.",
    "usageContext": "PT Pertamina Hulu Rokan (IT Business Solutions Internship)",
    "relatedExperience": {
      "id": "experience",
      "title": "PT Pertamina Hulu Rokan"
    },
    "transparencyNote": null
  },
  {
    "id": "uat-testing",
    "name": "UAT & Functional Testing",
    "category": "business-analysis",
    "categoryLabel": "Business Analysis",
    "icon": "🧪",
    "logo": null,
    "applicationContext": "Verification & Manuals",
    "shortContext": "Test Scenarios & TKPA",
    "description": "Formulating test scenarios, validating application features against specifications, conducting functional testing, and authoring user manual documentation (TKPA).",
    "usageContext": "PT Pertamina Hulu Rokan Internship & SkillHub Course Project",
    "relatedExperience": {
      "id": "experience",
      "title": "PT Pertamina Hulu Rokan"
    },
    "transparencyNote": null
  },
  {
    "id": "power-bi",
    "name": "Microsoft Power BI",
    "category": "data-bi",
    "categoryLabel": "Data & BI",
    "icon": null,
    "logo": "assets/images/logos/power-bi.png",
    "applicationContext": "Enterprise Dashboard Visualization",
    "shortContext": "Operational Dashboard Development",
    "description": "Developed interactive Power BI operational dashboards visualizing material availability and employee attendance tracking with function, team, and date filtering.",
    "usageContext": "PT Pertamina Hulu Rokan (IT Business Solutions Intern)",
    "relatedExperience": {
      "id": "experience",
      "title": "PT Pertamina Hulu Rokan"
    },
    "transparencyNote": null
  },
  {
    "id": "looker-studio",
    "name": "Google Looker Studio",
    "category": "data-bi",
    "categoryLabel": "Data & BI",
    "icon": null,
    "logo": "assets/images/logos/looker-studio.png",
    "applicationContext": "Cloud BI Analytics",
    "shortContext": "Sales Performance Dashboard",
    "description": "Designed an interactive sales performance dashboard connected to cloud MySQL data warehouse, monitoring annual sales growth, discounts, and order volume.",
    "usageContext": "Business Intelligence & Process Optimization Project",
    "relatedProject": {
      "id": "bi",
      "title": "BI & Process Optimization"
    },
    "transparencyNote": null
  },
  {
    "id": "mysql-bi",
    "name": "MySQL",
    "category": "data-bi",
    "categoryLabel": "Data & BI",
    "icon": null,
    "logo": "assets/images/logos/mysql.png",
    "applicationContext": "Relational Data Warehousing",
    "shortContext": "Aiven Cloud Database",
    "description": "Configured cloud-hosted relational database on Aiven Cloud, managing relational tables and structured analytical queries connected to Looker Studio.",
    "usageContext": "Business Intelligence Project & SkillHub Web Platform",
    "relatedProject": {
      "id": "bi",
      "title": "BI & Process Optimization"
    },
    "transparencyNote": null
  },
  {
    "id": "excel",
    "name": "Microsoft Excel",
    "category": "data-bi",
    "categoryLabel": "Data & BI",
    "icon": null,
    "logo": "assets/images/logos/excel.png",
    "applicationContext": "Advanced Spreadsheet Modeling",
    "shortContext": "Assessment Matrices & Data Analysis",
    "description": "Advanced formulas, lookup structures, statistical aggregations, and tabular IT governance scoring calculations developed for academic assessment frameworks.",
    "usageContext": "ADIGOV Strategic Governance Assessment Tool",
    "relatedProject": {
      "id": "adigov",
      "title": "ADIGOV Assessment Tool"
    },
    "transparencyNote": null
  },
  {
    "id": "sql-querying",
    "name": "SQL (Intermediate)",
    "category": "data-bi",
    "categoryLabel": "Data & BI",
    "icon": "💻",
    "logo": null,
    "applicationContext": "Querying & Data Aggregation",
    "shortContext": "Relational Joins & Transformations",
    "description": "Intermediate relational query drafting, multi-table joins, grouped aggregations, and dataset filtering supporting reporting dashboards.",
    "usageContext": "Business Intelligence Project & PT Pertamina Hulu Rokan Internship",
    "relatedProject": {
      "id": "bi",
      "title": "BI & Process Optimization"
    },
    "transparencyNote": null
  },
  {
    "id": "data-visualization",
    "name": "Data Visualization",
    "category": "data-bi",
    "categoryLabel": "Data & BI",
    "icon": "📊",
    "logo": null,
    "applicationContext": "KPI Design & Reporting",
    "shortContext": "Business Intelligence Charts",
    "description": "Transforming multidimensional data into clear executive charts, trendlines, comparative heatmaps, and actionable decision-support dashboards.",
    "usageContext": "Business Intelligence Course Project & Corporate Internship",
    "relatedProject": {
      "id": "bi",
      "title": "BI & Process Optimization"
    },
    "transparencyNote": null
  },
  {
    "id": "laravel",
    "name": "Laravel",
    "category": "software-engineering",
    "categoryLabel": "Software Engineering",
    "icon": null,
    "logo": "assets/images/logos/laravel.png",
    "applicationContext": "Full-Stack MVC Framework",
    "shortContext": "Web Learning Platform Development",
    "description": "Developed web-based platform modules utilizing Laravel MVC architecture, routing, controllers, Blade templates, and Eloquent ORM relations.",
    "usageContext": "SkillHub \u2014 Web-Based Coding Learning Platform",
    "relatedProject": {
      "id": "skillhub",
      "title": "SkillHub Platform"
    },
    "transparencyNote": null
  },
  {
    "id": "php",
    "name": "PHP",
    "category": "software-engineering",
    "categoryLabel": "Software Engineering",
    "icon": null,
    "logo": "assets/images/logos/php.png",
    "applicationContext": "Backend Web Engineering",
    "shortContext": "Object-Oriented Programming",
    "description": "Backend logic implementation, server-side data processing, user authentication, and business rules integrated within the Laravel ecosystem.",
    "usageContext": "SkillHub \u2014 Web-Based Coding Learning Platform",
    "relatedProject": {
      "id": "skillhub",
      "title": "SkillHub Platform"
    },
    "transparencyNote": null
  },
  {
    "id": "mysql-dev",
    "name": "MySQL (Database Design)",
    "category": "software-engineering",
    "categoryLabel": "Software Engineering",
    "icon": null,
    "logo": "assets/images/logos/mysql.png",
    "applicationContext": "Relational Database Engineering",
    "shortContext": "Schema Migrations & Relations",
    "description": "Engineered database schemas, migrations, primary/foreign key constraints, and seeders supporting user learning, quiz, and course data.",
    "usageContext": "SkillHub \u2014 Web-Based Coding Learning Platform",
    "relatedProject": {
      "id": "skillhub",
      "title": "SkillHub Platform"
    },
    "transparencyNote": null
  },
  {
    "id": "laravel-dusk",
    "name": "Laravel Dusk",
    "category": "software-engineering",
    "categoryLabel": "Software Engineering",
    "icon": null,
    "logo": "assets/images/logos/laravel-dusk.png",
    "applicationContext": "Automated Browser & UI Testing",
    "shortContext": "End-to-End Test Automation",
    "description": "Authored automated browser testing scripts to validate user journeys, dashboard interactions, and quiz module functionality programmatically.",
    "usageContext": "SkillHub \u2014 Web-Based Coding Learning Platform",
    "relatedProject": {
      "id": "skillhub",
      "title": "SkillHub Platform"
    },
    "transparencyNote": null
  },
  {
    "id": "github",
    "name": "GitHub",
    "category": "software-engineering",
    "categoryLabel": "Software Engineering",
    "icon": null,
    "logo": "assets/images/logos/github.png",
    "applicationContext": "Version Control & Collaboration",
    "shortContext": "Git Repository Management",
    "description": "Collaborative version control, pull requests, branch management, merge conflict resolution, and technical code documentation.",
    "usageContext": "SkillHub Collaborative Engineering Repository",
    "relatedProject": {
      "id": "skillhub",
      "title": "SkillHub Platform"
    },
    "transparencyNote": null
  },
  {
    "id": "figma",
    "name": "Figma",
    "category": "ui-ux",
    "categoryLabel": "UI/UX Design",
    "icon": null,
    "logo": "assets/images/logos/figma.png",
    "applicationContext": "High-Fidelity UI Prototyping",
    "shortContext": "Design Systems & Wireframes",
    "description": "Created interactive high-fidelity user interface prototypes, responsive component sets, color palettes, and structured user navigation flows.",
    "usageContext": "iStock Course Project & ESD Laboratory Study Group",
    "relatedProject": {
      "id": "istock",
      "title": "iStock System"
    },
    "transparencyNote": null
  },
  {
    "id": "miro",
    "name": "Miro",
    "category": "ui-ux",
    "categoryLabel": "UI/UX Design",
    "icon": null,
    "logo": "assets/images/logos/miro.png",
    "applicationContext": "User Research & Flowcharts",
    "shortContext": "Journey Mapping & Architecture",
    "description": "Architected low-fidelity wireframes, information architecture diagrams, customer journey maps, and empathy diagrams to eliminate user friction.",
    "usageContext": "iStock Course Project & ESD Laboratory Study Group",
    "relatedProject": {
      "id": "istock",
      "title": "iStock System"
    },
    "transparencyNote": null
  },
  {
    "id": "bizagi",
    "name": "Bizagi Modeler",
    "category": "ui-ux",
    "categoryLabel": "UI/UX Design",
    "icon": null,
    "logo": "assets/images/logos/bizagi.png",
    "applicationContext": "BPMN 2.0 Process Simulation",
    "shortContext": "Workflow Modeling & Simulation",
    "description": "Modeled enterprise workflows and performed discrete simulation runs to measure cycle times, resource allocation, and operational handoff latency.",
    "usageContext": "iStock Course Project & SAG Laboratory Study Group",
    "relatedProject": {
      "id": "istock",
      "title": "iStock System"
    },
    "transparencyNote": null
  },
  {
    "id": "wireframing",
    "name": "Wireframing & Prototyping",
    "category": "ui-ux",
    "categoryLabel": "UI/UX Design",
    "icon": "✏️",
    "logo": null,
    "applicationContext": "Interaction & Usability Design",
    "shortContext": "Low-to-High Fidelity Prototypes",
    "description": "Translating user requirements into low-fidelity conceptual layouts and interactive clickable prototypes simulating real-world digital interactions.",
    "usageContext": "iStock Integrated Course Project & ESD Laboratory",
    "relatedProject": {
      "id": "istock",
      "title": "iStock System"
    },
    "transparencyNote": null
  },
  {
    "id": "user-journey",
    "name": "User Journey Mapping",
    "category": "ui-ux",
    "categoryLabel": "UI/UX Design",
    "icon": "🗺️",
    "logo": null,
    "applicationContext": "Human-Centered Design Research",
    "shortContext": "Touchpoint & Empathy Mapping",
    "description": "Mapping user emotional touchpoints, expectations, and operational roadblocks across multi-step procurement and inventory workflows.",
    "usageContext": "iStock Integrated Course Project & ESD Laboratory",
    "relatedProject": {
      "id": "istock",
      "title": "iStock System"
    },
    "transparencyNote": null
  },
  {
    "id": "cobit",
    "name": "COBIT 2019",
    "category": "it-governance",
    "categoryLabel": "IT Governance",
    "icon": null,
    "logo": "assets/images/logos/cobit.png",
    "applicationContext": "Academic Evaluation & PAM Assessment",
    "shortContext": "Process Capability Analysis",
    "description": "Applied the Process Assessment Model (PAM) to evaluate Transtrack's BAI11 (Manage Project) process capability and mapped design factors in ADIGOV.",
    "usageContext": "ADIGOV Final-Year Project & Transtrack Course Project",
    "relatedProject": {
      "id": "transtrack",
      "title": "Transtrack Case"
    },
    "transparencyNote": "Framework knowledge applied in academic projects; does not denote formal professional certification."
  },
  {
    "id": "itil",
    "name": "ITIL 4",
    "category": "it-governance",
    "categoryLabel": "IT Governance",
    "icon": null,
    "logo": "assets/images/logos/itil.png",
    "applicationContext": "Academic Framework Mapping",
    "shortContext": "Service Value System Alignment",
    "description": "Mapped IT service management principles, continual improvement, and service value chain concepts into the ADIGOV governance assessment indicators.",
    "usageContext": "ADIGOV Final-Year Project (GOVERN Domain)",
    "relatedProject": {
      "id": "adigov",
      "title": "ADIGOV Assessment Tool"
    },
    "transparencyNote": "Framework knowledge applied in academic projects; does not denote formal professional certification."
  },
  {
    "id": "togaf",
    "name": "TOGAF (TOGAF 10 Standard)",
    "category": "it-governance",
    "categoryLabel": "IT Governance",
    "icon": null,
    "logo": "assets/images/logos/togaf.png",
    "applicationContext": "Architecture Governance & Foundation Training",
    "shortContext": "Enterprise Architecture Concepts",
    "description": "Studied enterprise architecture principles, Architecture Development Method (ADM) phases, and governance strategy through coursework and Udemy foundation training.",
    "usageContext": "ADIGOV Final-Year Project & Enterprise Architecture Training",
    "relatedProject": {
      "id": "adigov",
      "title": "ADIGOV Assessment Tool"
    },
    "transparencyNote": "Enterprise Architecture Foundation training completed via Udemy; framework applied in academic project."
  },
  {
    "id": "iso-iec-38500",
    "name": "ISO/IEC 38500",
    "category": "it-governance",
    "categoryLabel": "IT Governance",
    "icon": null,
    "logo": "assets/images/logos/iso-iec-38500.png",
    "applicationContext": "Corporate Governance of IT Standards",
    "shortContext": "Evaluate, Direct & Monitor",
    "description": "Mapped corporate governance principles (Evaluate, Direct, Monitor) into assessment indicators for Strategic Alignment and Risk & Compliance oversight.",
    "usageContext": "ADIGOV Final-Year Project (GOVERN Domain)",
    "relatedProject": {
      "id": "adigov",
      "title": "ADIGOV Assessment Tool"
    },
    "transparencyNote": "International standard studied and applied in academic evaluation tool; does not denote formal certification."
  }
];

  const showcaseEl = document.getElementById('skills-showcase');
  if (!showcaseEl) return;

  const skillsViewport = showcaseEl.querySelector('.skills-carousel-viewport');
  const filterBtns = showcaseEl.querySelectorAll('.skills-filter-btn');
  const skillsGrid = document.getElementById('skills-grid');
  const detailDrawer = document.getElementById('skill-detail-drawer');
  const countBadge = document.getElementById('skills-count-badge');
  const prevBtn = document.getElementById('skills-prev-btn');
  const nextBtn = document.getElementById('skills-next-btn');
  const counterEl = document.getElementById('skills-carousel-counter');
  const carouselNav = document.getElementById('skills-carousel-nav');

  const CANONICAL_IDS = skillsData.map(s => s.id);
  const TOTAL_SKILLS = skillsData.length;
  const MARQUEE_SPEED_PX_PER_SEC = 30;
  const MANUAL_GLIDE_MS = 420;
  const MANUAL_RESUME_SETTLE_MS = 220;
  const SPEED_RAMP_MS = 180;
  const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  let activeFilter = 'all';
  let selectedSkillId = null;
  let lastFocusedCard = null;
  let drawerOpenedByKeyboard = false;
  let staticScrollRafId = null;

  let marqueeRafId = null;
  let lastFrameTime = 0;
  let offsetPx = 0;
  let stepPx = 0;
  let loopSpanPx = 0;
  let baseRestShiftPx = 0;
  let cloneCountBuilt = 0;
  let glideState = null;
  let resumeAfterTime = 0;
  let speedRampStart = 0;
  let lastDisplayedIndex = -1;

  let isViewportHovered = false;
  let isNavHovered = false;
  let isFocusWithin = false;
  let isTouchActive = false;
  let lastTouchAt = 0;
  let lastPointerDownAt = 0;
  let lastInputWasKeyboard = false;
  let suppressSkillClickUntil = 0;
  let pendingNavTargetLeft = 0;
  let pendingNavUntil = 0;

  const isAllSkillsActive = () => activeFilter === 'all';

  function isReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  function isSyntheticTouchHover(e) {
    if (e && e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents) return true;
    return Date.now() - lastTouchAt < 800;
  }

  function isModalBlockingCarousel() {
    const ids = ['project-modal', 'org-modal', 'research-modal', 'image-lightbox'];
    return ids.some(id => {
      const dlg = document.getElementById(id);
      return Boolean(dlg && dlg.open);
    });
  }

  function getOriginalCards() {
    if (!skillsGrid) return [];
    return Array.from(skillsGrid.children).filter(
      el => el.classList && el.classList.contains('skill-card') && !el.classList.contains('is-skill-clone')
    );
  }

  function getVisibleOriginalCards() {
    return getOriginalCards().filter(card => !card.classList.contains('is-hidden'));
  }

  function removeSkillClones() {
    if (!skillsGrid) return;
    Array.from(skillsGrid.children).forEach(el => {
      if (el.classList && el.classList.contains('is-skill-clone')) {
        el.remove();
      }
    });
    cloneCountBuilt = 0;
  }

  function getApproxVisibleCols() {
    if (skillsGrid) {
      const declared = parseInt(getComputedStyle(skillsGrid).getPropertyValue('--skill-cols'), 10);
      const vpW = skillsViewport ? skillsViewport.getBoundingClientRect().width : 0;
      const firstCard = getOriginalCards()[0];
      const cardW = firstCard ? firstCard.getBoundingClientRect().width : 0;
      if (vpW > 0 && cardW > 0) {
        return Math.max(declared || 0, Math.ceil(vpW / cardW) + 1);
      }
      if (!Number.isNaN(declared) && declared > 0) return declared;
    }
    return 9;
  }

  function createSkillClone(sourceNode, roleClass) {
    const clone = sourceNode.cloneNode(true);
    clone.classList.add('is-skill-clone', roleClass);
    clone.classList.remove('is-hidden');
    clone.setAttribute('aria-hidden', 'true');
    clone.setAttribute('tabindex', '-1');
    clone.dataset.skillClone = 'true';
    clone.dataset.skillSource = sourceNode.getAttribute('data-skill-id') || '';
    clone.removeAttribute('data-skill-id');
    clone.removeAttribute('data-category');
    clone.removeAttribute('id');
    clone.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
    clone.hidden = false;
    return clone;
  }

  function ensureSkillClones(forceRebuild = false) {
    if (!skillsGrid || TOTAL_SKILLS <= 1) return;
    const originals = getOriginalCards();
    if (originals.length <= 1) return;

    const neededLeading = Math.min(3, originals.length - 1);
    const neededTrailing = Math.min(originals.length, getApproxVisibleCols() + 4);
    const currentLeading = skillsGrid.querySelectorAll('.is-skill-leading-clone').length;
    const currentTrailing = skillsGrid.querySelectorAll('.is-skill-trailing-clone').length;

    if (!forceRebuild && currentLeading === neededLeading && currentTrailing === neededTrailing) {
      cloneCountBuilt = neededLeading + neededTrailing;
      return;
    }

    removeSkillClones();

    const firstOriginal = originals[0];
    for (let i = originals.length - neededLeading; i < originals.length; i++) {
      skillsGrid.insertBefore(createSkillClone(originals[i], 'is-skill-leading-clone'), firstOriginal);
    }
    for (let i = 0; i < neededTrailing; i++) {
      skillsGrid.appendChild(createSkillClone(originals[i], 'is-skill-trailing-clone'));
    }

    cloneCountBuilt = neededLeading + neededTrailing;
  }

  function measureTrackMetrics() {
    if (!skillsGrid) return;
    const originals = getOriginalCards();
    const firstTrailingClone = skillsGrid.querySelector('.is-skill-trailing-clone');
    const firstChild = skillsGrid.firstElementChild;

    let measuredSpan = false;
    if (originals.length > 0 && firstTrailingClone) {
      const span = firstTrailingClone.getBoundingClientRect().left - originals[0].getBoundingClientRect().left;
      if (span > 0) {
        loopSpanPx = span;
        stepPx = loopSpanPx / TOTAL_SKILLS;
        measuredSpan = true;
      }
    }

    if (!measuredSpan) {
      const cardWidth = originals[0] ? originals[0].getBoundingClientRect().width : 132;
      const gap = parseFloat(getComputedStyle(skillsGrid).columnGap || getComputedStyle(skillsGrid).gap) || 13;
      stepPx = cardWidth > 0 ? cardWidth + gap : 145;
      loopSpanPx = stepPx * TOTAL_SKILLS;
    }

    if (originals.length > 0 && firstChild) {
      const shift = originals[0].getBoundingClientRect().left - firstChild.getBoundingClientRect().left;
      baseRestShiftPx = shift > 0 ? shift : 0;
    } else {
      baseRestShiftPx = 0;
    }
  }

  function normalizeOffset(px) {
    if (!loopSpanPx || loopSpanPx <= 0) return 0;
    return ((px % loopSpanPx) + loopSpanPx) % loopSpanPx;
  }

  function applyTrackTransform(rawPx) {
    if (!skillsGrid) return;
    const shiftPx = baseRestShiftPx + rawPx;
    skillsGrid.style.transform = shiftPx === 0 ? 'translate3d(0, 0, 0)' : `translate3d(${-shiftPx.toFixed(3)}px, 0, 0)`;
  }

  function getMarqueeLeadIndex(px = offsetPx) {
    if (!stepPx || stepPx <= 0 || TOTAL_SKILLS <= 0) return 0;
    const norm = normalizeOffset(px);
    return Math.floor((norm + stepPx * 0.5) / stepPx) % TOTAL_SKILLS;
  }

  function getMaxScrollLeft() {
    if (!skillsGrid) return 0;
    return Math.max(0, skillsGrid.scrollWidth - skillsGrid.clientWidth);
  }

  function getStaticLeadingIndex(visibleCards, scrollLeftPx) {
    if (!visibleCards.length) return 0;
    const currentScroll = typeof scrollLeftPx === 'number' ? scrollLeftPx : (skillsGrid ? skillsGrid.scrollLeft : 0);
    if (currentScroll <= 4) return 0;
    const firstCardOffset = visibleCards[0].offsetLeft;
    const cardW = visibleCards[0].offsetWidth || 132;
    const threshold = currentScroll + Math.min(cardW * 0.45, 56);
    for (let i = 0; i < visibleCards.length; i++) {
      const card = visibleCards[i];
      const cardLeft = card.offsetLeft - firstCardOffset;
      const cardRight = cardLeft + card.offsetWidth;
      if (cardRight > threshold) {
        return i;
      }
    }
    return visibleCards.length - 1;
  }

  // Render Compact Square Skill Card HTML (Phase 8I / 8G.1)
  function renderCard(rawS) {
    const s = getLocalizedSkill(rawS);
    const ariaLabel = tFmt('skills.cardAriaTemplate', { name: s.name, category: s.categoryLabel }, `View details for ${s.name} (${s.categoryLabel})`);

    let mediaHtml = '';
    if (s.logo) {
      const fallbackText = rawS.name.substring(0, 3).toUpperCase();
      mediaHtml = `
        <div class="skill-logo-box skill-square-media">
          <img src="${s.logo}" alt="${esc(rawS.name)} Logo" class="skill-logo-img" width="26" height="26" loading="eager" decoding="async" onerror="this.style.display='none'; if (this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
          <span class="skill-logo-fallback" style="display:none;" aria-hidden="true">${fallbackText}</span>
        </div>
      `;
    } else {
      mediaHtml = `
        <div class="skill-icon-box skill-square-media" aria-hidden="true">
          <span class="skill-emoji">${s.icon || 'SKL'}</span>
        </div>
      `;
    }

    return `
      <article class="skill-card skill-card-square" data-skill-id="${s.id}" data-category="${s.category}" role="button" tabindex="0" aria-expanded="false" aria-controls="skill-detail-drawer" aria-label="${esc(ariaLabel)}">
        <span class="skill-card-corner-arrow" aria-hidden="true">↗</span>
        <div class="skill-square-inner">
          ${mediaHtml}
          <h3 class="skill-card-name">${esc(s.name)}</h3>
          <span class="skill-cat-pill">${esc(s.categoryLabel)}</span>
        </div>
      </article>
    `;
  }

  // Populate Canonical 28 Skill Cards in Track
  function renderGrid() {
    if (!skillsGrid) return;
    skillsGrid.innerHTML = skillsData.map(renderCard).join('');
  }

  // Synchronize Counter (‹ 01 / 28 ›) & Button Disabled States Across Marquee / Static Modes
  function updateCarouselState(force = false) {
    if (!skillsGrid) return;
    const pad = n => String(n).padStart(2, '0');

    if (isAllSkillsActive()) {
      const idx = getMarqueeLeadIndex(glideState ? glideState.currentRawPx : offsetPx);
      if (counterEl && (force || idx !== lastDisplayedIndex)) {
        lastDisplayedIndex = idx;
        counterEl.textContent = `${pad(idx + 1)} / ${pad(TOTAL_SKILLS)}`;
      }
      if (force) {
        const canLoop = TOTAL_SKILLS > 1;
        if (prevBtn) prevBtn.disabled = !canLoop;
        if (nextBtn) nextBtn.disabled = !canLoop;
      }
      return;
    }

    const visibleCards = getVisibleOriginalCards();
    const total = visibleCards.length;

    if (total === 0) {
      if (counterEl) counterEl.textContent = '00 / 00';
      if (prevBtn) prevBtn.disabled = true;
      if (nextBtn) nextBtn.disabled = true;
      return;
    }

    const maxScroll = getMaxScrollLeft();
    const canScroll = maxScroll > 6;
    const atStart = skillsGrid.scrollLeft <= 6;
    const atEnd = skillsGrid.scrollLeft >= maxScroll - 6;
    const leadingIdx = canScroll ? (getStaticLeadingIndex(visibleCards, skillsGrid.scrollLeft) + 1) : 1;

    lastDisplayedIndex = leadingIdx - 1;
    if (counterEl) counterEl.textContent = `${pad(leadingIdx)} / ${pad(total)}`;
    if (prevBtn) prevBtn.disabled = !canScroll || atStart;
    if (nextBtn) nextBtn.disabled = !canScroll || atEnd;
  }

  // Continuous Marquee Controller (Strictly Active Only for "All Skills")
  function shouldRunMarquee() {
    return (
      Boolean(skillsGrid) &&
      isAllSkillsActive() &&
      TOTAL_SKILLS > 1 &&
      loopSpanPx > 0 &&
      !isViewportHovered &&
      !isNavHovered &&
      !isFocusWithin &&
      !isTouchActive &&
      !document.hidden &&
      !isReducedMotion() &&
      !isModalBlockingCarousel()
    );
  }

  function stopMarqueeLoop() {
    if (marqueeRafId !== null) {
      cancelAnimationFrame(marqueeRafId);
      marqueeRafId = null;
    }
    lastFrameTime = 0;
  }

  function tickMarquee(now) {
    marqueeRafId = null;
    if (!isAllSkillsActive()) return;

    if (glideState) {
      const elapsed = now - glideState.startTime;
      const progress = Math.min(1, elapsed / glideState.durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = glideState.fromPx + (glideState.toPx - glideState.fromPx) * eased;
      glideState.currentRawPx = current;
      offsetPx = normalizeOffset(current);
      applyTrackTransform(progress < 1 ? current : normalizeOffset(glideState.toPx));
      updateCarouselState();

      if (progress < 1) {
        marqueeRafId = requestAnimationFrame(tickMarquee);
        return;
      }

      offsetPx = normalizeOffset(glideState.toPx);
      glideState = null;
      applyTrackTransform(offsetPx);
      updateCarouselState(true);
      lastFrameTime = now;
      resumeAfterTime = now + MANUAL_RESUME_SETTLE_MS;
      speedRampStart = resumeAfterTime;
      if (shouldRunMarquee()) {
        marqueeRafId = requestAnimationFrame(tickMarquee);
      }
      return;
    }

    if (!shouldRunMarquee()) {
      return;
    }

    if (now < resumeAfterTime) {
      lastFrameTime = now;
      marqueeRafId = requestAnimationFrame(tickMarquee);
      return;
    }

    if (!lastFrameTime) lastFrameTime = now;
    const dt = Math.min(Math.max(0, (now - lastFrameTime) / 1000), 0.05);
    lastFrameTime = now;

    let speed = MARQUEE_SPEED_PX_PER_SEC;
    if (speedRampStart > 0) {
      const rampProgress = Math.min(1, Math.max(0, (now - speedRampStart) / SPEED_RAMP_MS));
      speed *= rampProgress;
      if (rampProgress >= 1) speedRampStart = 0;
    }

    offsetPx = normalizeOffset(offsetPx + speed * dt);
    applyTrackTransform(offsetPx);
    updateCarouselState();

    marqueeRafId = requestAnimationFrame(tickMarquee);
  }

  function syncMarqueeState(useRamp = true) {
    if (!isAllSkillsActive()) {
      glideState = null;
      stopMarqueeLoop();
      return;
    }
    if (glideState) {
      if (marqueeRafId === null) {
        marqueeRafId = requestAnimationFrame(tickMarquee);
      }
      return;
    }
    if (!shouldRunMarquee()) {
      stopMarqueeLoop();
      return;
    }
    const now = performance.now();
    lastFrameTime = now;
    if (useRamp && resumeAfterTime <= now) {
      speedRampStart = now;
    } else if (!useRamp) {
      speedRampStart = 0;
    }
    if (marqueeRafId === null) {
      marqueeRafId = requestAnimationFrame(tickMarquee);
    }
  }

  function restoreCanonicalOrder() {
    stopMarqueeLoop();
    glideState = null;
    resumeAfterTime = 0;
    speedRampStart = 0;
    removeSkillClones();

    if (skillsGrid) {
      skillsGrid.style.transition = 'none';
      skillsGrid.style.transform = '';

      const cardsById = new Map();
      getOriginalCards().forEach(node => {
        const id = node.getAttribute('data-skill-id');
        if (id) cardsById.set(id, node);
      });
      CANONICAL_IDS.forEach(id => {
        const node = cardsById.get(id);
        if (node) skillsGrid.appendChild(node);
      });
    }

    offsetPx = 0;
    baseRestShiftPx = 0;
    lastDisplayedIndex = -1;
    if (skillsViewport) skillsViewport.scrollLeft = 0;
  }

  // Manual Navigation: Marquee Glide (All Skills) vs Bounded Native Step (Filtered)
  function stepMarqueeBy(direction) {
    if (!isAllSkillsActive() || TOTAL_SKILLS <= 1) return;
    measureTrackMetrics();
    if (!stepPx || !loopSpanPx) return;

    const dir = direction >= 0 ? 1 : -1;
    const basePx = glideState ? normalizeOffset(glideState.toPx) : normalizeOffset(offsetPx);
    const currentDisplayPx = normalizeOffset(glideState ? glideState.currentRawPx : offsetPx);
    const displaySlot = Math.floor((basePx + stepPx * 0.5) / stepPx);
    let targetPx = (displaySlot + dir) * stepPx;

    if (isReducedMotion()) {
      stopMarqueeLoop();
      glideState = null;
      offsetPx = normalizeOffset(targetPx);
      applyTrackTransform(offsetPx);
      updateCarouselState(true);
      return;
    }

    let fromPx = currentDisplayPx;
    if (targetPx < 0) {
      fromPx += loopSpanPx;
      targetPx += loopSpanPx;
    } else if (dir > 0 && targetPx < fromPx) {
      targetPx += loopSpanPx;
    }

    glideState = {
      fromPx,
      toPx: targetPx,
      currentRawPx: fromPx,
      startTime: performance.now(),
      durationMs: MANUAL_GLIDE_MS
    };
    updateCarouselState(true);
    if (marqueeRafId === null) {
      marqueeRafId = requestAnimationFrame(tickMarquee);
    }
  }

  function stepStaticCard(direction) {
    if (!skillsGrid || isAllSkillsActive()) return false;
    const visibleCards = getVisibleOriginalCards();
    if (visibleCards.length <= 1) return false;
    const maxScroll = getMaxScrollLeft();
    if (maxScroll <= 6) return false;

    const activeBaseScroll = Date.now() < pendingNavUntil
      ? pendingNavTargetLeft
      : skillsGrid.scrollLeft;

    if (direction > 0 && activeBaseScroll >= maxScroll - 6) return false;
    if (direction < 0 && activeBaseScroll <= 6) return false;

    const firstOffset = visibleCards[0].offsetLeft;
    const baseIdx = getStaticLeadingIndex(visibleCards, activeBaseScroll);
    let targetIdx = Math.max(0, Math.min(visibleCards.length - 1, baseIdx + direction));
    let targetLeft = Math.min(maxScroll, Math.max(0, visibleCards[targetIdx].offsetLeft - firstOffset));

    if (direction > 0 && targetLeft <= activeBaseScroll + 8) {
      while (targetIdx < visibleCards.length - 1) {
        targetIdx++;
        targetLeft = Math.min(maxScroll, visibleCards[targetIdx].offsetLeft - firstOffset);
        if (targetLeft > activeBaseScroll + 8) break;
      }
      if (targetLeft <= activeBaseScroll + 8 && maxScroll > activeBaseScroll + 6) {
        targetLeft = maxScroll;
      }
    } else if (direction < 0 && targetLeft >= activeBaseScroll - 8) {
      while (targetIdx > 0) {
        targetIdx--;
        targetLeft = Math.max(0, visibleCards[targetIdx].offsetLeft - firstOffset);
        if (targetLeft < activeBaseScroll - 8) break;
      }
      if (targetLeft >= activeBaseScroll - 8) {
        targetLeft = 0;
      }
    }

    const clamped = Math.max(0, Math.min(maxScroll, Math.round(targetLeft)));
    const behavior = isReducedMotion() ? 'auto' : 'smooth';
    pendingNavTargetLeft = clamped;
    pendingNavUntil = Date.now() + (behavior === 'smooth' ? 600 : 80);
    skillsGrid.scrollTo({
      left: clamped,
      behavior
    });
    return true;
  }

  function scrollCarousel(direction) {
    if (isAllSkillsActive()) {
      stepMarqueeBy(direction);
    } else {
      stepStaticCard(direction);
    }
  }

  // Category Filter & Mode Switching ("All Skills" = Continuous Marquee | Specific Category = Static Track)
  function applyCategoryFilter(resetScroll = false, options = {}) {
    if (!skillsGrid) return;
    const {
      rebuildClones = false,
      preservedFraction = 0,
      preservedScrollLeft = 0
    } = options;

    pendingNavUntil = 0;

    let visibleCount = 0;
    const originals = getOriginalCards();
    originals.forEach(card => {
      const skillId = card.getAttribute('data-skill-id');
      const s = skillsData.find(item => item.id === skillId);
      if (!s) return;
      const isVisible = isAllSkillsActive() || s.category === activeFilter;
      card.classList.toggle('is-hidden', !isVisible);
      if (isVisible) visibleCount++;
    });

    // Update Category Button ARIA States
    filterBtns.forEach(btn => {
      const match = btn.getAttribute('data-filter') === activeFilter;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', String(match));
    });

    // Update Badge Count (counts canonical unique skills, never DOM clones)
    if (countBadge) {
      countBadge.textContent = tFmt(
        visibleCount === 1 ? 'skills.countSingle' : 'skills.countPlural',
        { count: visibleCount },
        `${visibleCount} ${visibleCount === 1 ? 'Competency' : 'Competencies'}`
      );
    }

    if (isAllSkillsActive()) {
      if (resetScroll) {
        restoreCanonicalOrder();
      } else {
        stopMarqueeLoop();
        glideState = null;
      }

      originals.forEach(card => card.classList.remove('is-hidden'));
      skillsGrid.classList.add('is-marquee');
      if (skillsViewport) {
        skillsViewport.classList.add('is-marquee-viewport');
        skillsViewport.scrollLeft = 0;
      }
      if (skillsGrid.scrollLeft !== 0) {
        if (typeof skillsGrid.scrollTo === 'function') {
          skillsGrid.scrollTo({ left: 0, behavior: 'instant' });
        } else {
          skillsGrid.scrollLeft = 0;
        }
      }

      ensureSkillClones(rebuildClones);
      measureTrackMetrics();

      if (resetScroll) {
        offsetPx = 0;
      } else if (preservedFraction > 0 && loopSpanPx > 0) {
        offsetPx = normalizeOffset(preservedFraction * loopSpanPx);
      } else {
        offsetPx = normalizeOffset(offsetPx);
      }

      applyTrackTransform(offsetPx);
      updateCarouselState(true);
      syncMarqueeState(false);
    } else {
      stopMarqueeLoop();
      restoreCanonicalOrder();
      skillsGrid.classList.remove('is-marquee');
      if (skillsViewport) skillsViewport.classList.remove('is-marquee-viewport');
      skillsGrid.style.transform = '';
      skillsGrid.style.transition = '';

      originals.forEach(card => {
        const skillId = card.getAttribute('data-skill-id');
        const s = skillsData.find(item => item.id === skillId);
        if (!s) return;
        card.classList.toggle('is-hidden', s.category !== activeFilter);
      });

      const targetLeft = resetScroll ? 0 : Math.max(0, preservedScrollLeft);
      if (typeof skillsGrid.scrollTo === 'function') {
        skillsGrid.scrollTo({ left: targetLeft, behavior: 'instant' });
      } else {
        skillsGrid.scrollLeft = targetLeft;
      }
      if (skillsViewport) skillsViewport.scrollLeft = 0;

      requestAnimationFrame(() => {
        if (!isAllSkillsActive()) {
          updateCarouselState(true);
        }
      });
    }

    // If currently selected skill is now hidden by filter, close drawer
    if (selectedSkillId) {
      const selectedCard = skillsGrid.querySelector(`.skill-card[data-skill-id="${selectedSkillId}"]`);
      if (selectedCard && selectedCard.classList.contains('is-hidden')) {
        closeDetailDrawer();
      }
    }
  }

  // Render Skill Detail Drawer Content
  function renderDetailContent(rawS) {
    const s = getLocalizedSkill(rawS);
    const appliedLabel = t('skills.drawer.appliedIn', 'APPLIED IN:');
    const viewProjText = t('skills.drawer.viewProject', 'View Related Project:');
    const viewExpText = t('skills.drawer.viewExperience', 'View Experience:');
    const closeAria = t('skills.drawer.closeAria', 'Close skill details');

    let mediaHtml = '';
    if (s.logo) {
      const fallbackText = rawS.name.substring(0, 3).toUpperCase();
      mediaHtml = `
        <div class="skill-detail-logo-box">
          <img src="${s.logo}" alt="${esc(rawS.name)} Logo" width="34" height="34" loading="lazy" onerror="this.style.display='none'; if (this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
          <span class="skill-logo-fallback" style="display:none;" aria-hidden="true">${fallbackText}</span>
        </div>
      `;
    } else {
      mediaHtml = `
        <div class="skill-detail-icon-box" aria-hidden="true">
          <span>${s.icon || 'SKL'}</span>
        </div>
      `;
    }

    let actionBtnHtml = '';
    if (s.relatedProject) {
      const openProjAria = tFmt('skills.drawer.openProjectAriaTemplate', { name: s.name }, `Open related project case study for ${s.name}`);
      actionBtnHtml = `
        <button type="button" class="skill-action-btn" data-project-id="${s.relatedProject.id}" aria-label="${esc(openProjAria)}">
          <span>${esc(viewProjText)} ${esc(s.relatedTitle || s.relatedProject.title)}</span>
          <span class="skill-action-arrow" aria-hidden="true">↗</span>
        </button>
      `;
    } else if (s.relatedExperience) {
      const navExpAria = t('skills.drawer.navExpAria', 'Navigate to work experience section');
      actionBtnHtml = `
        <button type="button" class="skill-action-btn" data-experience-nav="${s.relatedExperience.id}" aria-label="${esc(navExpAria)}">
          <span>${esc(viewExpText)} ${esc(s.relatedTitle || s.relatedExperience.title)}</span>
          <span class="skill-action-arrow" aria-hidden="true">↓</span>
        </button>
      `;
    }

    let noticeHtml = '';
    if (s.transparencyNote) {
      noticeHtml = `
        <div class="skill-meta-notice">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <span>${esc(s.transparencyNote)}</span>
        </div>
      `;
    }

    return `
      <div class="skill-detail-card">
        <div class="skill-detail-head">
          <div class="skill-detail-title-group">
            <div class="skill-detail-badge-row">
              <span class="skill-detail-cat-pill">${esc(s.categoryLabel)}</span>
              <span class="skill-detail-type-badge">${esc(s.applicationContext)}</span>
            </div>
            <div class="skill-detail-brand-row">
              ${mediaHtml}
              <h3 class="skill-detail-name">${esc(s.name)}</h3>
            </div>
          </div>
          <button type="button" class="skill-detail-close" id="skill-detail-close" aria-label="${esc(closeAria)}">×</button>
        </div>

        <div class="skill-detail-body">
          <p class="skill-detail-desc">${esc(s.description)}</p>
          
          <div class="skill-detail-meta-box">
            <div class="skill-meta-item">
              <span class="skill-meta-label">${esc(appliedLabel)}</span>
              <span class="skill-meta-val">${esc(s.usageContext)}</span>
            </div>
            ${noticeHtml}
          </div>

          <div class="skill-detail-actions">
            ${actionBtnHtml}
          </div>
        </div>
      </div>
    `;
  }

  function isCardVisibleInViewport(cardEl) {
    if (!cardEl || !skillsViewport) return false;
    const cRect = cardEl.getBoundingClientRect();
    const vRect = skillsViewport.getBoundingClientRect();
    return cRect.right > vRect.left + 8 && cRect.left < vRect.right - 8;
  }

  // Open Detail Drawer (supports clicking either canonical or cloned marquee card)
  function openDetailDrawer(skillId, options = {}) {
    const s = skillsData.find(item => item.id === skillId);
    if (!s || !detailDrawer) return;

    selectedSkillId = skillId;
    drawerOpenedByKeyboard = Boolean(options.fromKeyboard);

    // Highlight selected card and any matching marquee clones
    const cards = skillsGrid.querySelectorAll('.skill-card');
    cards.forEach(c => {
      const cid = c.getAttribute('data-skill-id') || c.getAttribute('data-skill-source');
      const isSel = cid === skillId;
      c.classList.toggle('is-selected', isSel);
      if (!c.classList.contains('is-skill-clone')) {
        c.setAttribute('aria-expanded', String(isSel));
      }
    });

    // Populate and show drawer
    detailDrawer.innerHTML = renderDetailContent(s);
    detailDrawer.removeAttribute('hidden');
    detailDrawer.classList.add('is-open');

    // Wire up close button (restore card focus only when closed via keyboard interaction)
    const closeBtn = detailDrawer.querySelector('#skill-detail-close');
    if (closeBtn) {
      let closeTriggeredByKeyboard = false;
      closeBtn.addEventListener('keydown', ev => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          closeTriggeredByKeyboard = true;
        }
      });
      closeBtn.addEventListener('click', () => {
        const restore = closeTriggeredByKeyboard || drawerOpenedByKeyboard;
        closeTriggeredByKeyboard = false;
        closeDetailDrawer({ restoreFocus: restore });
      });
    }

    // Wire up related project/experience button
    const projectBtn = detailDrawer.querySelector('[data-project-id]');
    if (projectBtn) {
      projectBtn.addEventListener('click', e => {
        e.preventDefault();
        const pid = projectBtn.getAttribute('data-project-id');
        if (typeof openProjectById === 'function') {
          openProjectById(pid);
        }
      });
    }

    const expBtn = detailDrawer.querySelector('[data-experience-nav]');
    if (expBtn) {
      expBtn.addEventListener('click', e => {
        e.preventDefault();
        const targetId = expBtn.getAttribute('data-experience-nav');
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    // Focus close button for accessible drawer entry unless preserving scroll/language state
    if (closeBtn && !options.skipFocus) {
      closeBtn.focus();
    }
  }

  // Close Detail Drawer
  function closeDetailDrawer(options = {}) {
    if (!detailDrawer) return;
    const restoreFocus = Boolean(options && options.restoreFocus);

    detailDrawer.classList.remove('is-open');
    detailDrawer.setAttribute('hidden', '');
    detailDrawer.innerHTML = '';

    const prevCard = selectedSkillId
      ? skillsGrid.querySelector(`.skill-card[data-skill-id="${selectedSkillId}"]:not(.is-skill-clone)`)
      : null;

    selectedSkillId = null;
    drawerOpenedByKeyboard = false;

    const cards = skillsGrid.querySelectorAll('.skill-card');
    cards.forEach(c => {
      c.classList.remove('is-selected');
      if (!c.classList.contains('is-skill-clone')) {
        c.setAttribute('aria-expanded', 'false');
      }
    });

    const targetFocus = (lastFocusedCard && !lastFocusedCard.classList.contains('is-skill-clone'))
      ? lastFocusedCard
      : prevCard;

    if (restoreFocus && targetFocus && typeof targetFocus.focus === 'function') {
      if (!isAllSkillsActive() || isCardVisibleInViewport(targetFocus)) {
        targetFocus.focus({ preventScroll: true });
      }
    } else {
      isFocusWithin = false;
      syncMarqueeState(true);
    }
  }

  // Track latest pointer vs keyboard input to prevent focus-trap pauses after pointer clicks
  document.addEventListener('pointerdown', () => {
    lastPointerDownAt = Date.now();
    lastInputWasKeyboard = false;
  }, { capture: true, passive: true });

  document.addEventListener('keydown', e => {
    if (['Tab', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' ', 'Escape'].includes(e.key)) {
      lastInputWasKeyboard = true;
    }
  }, { capture: true });

  // Event Listeners for Category Filters
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter');
      applyCategoryFilter(true);
    });
  });

  // Carousel Previous / Next Buttons
  if (prevBtn) {
    prevBtn.addEventListener('click', () => scrollCarousel(-1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => scrollCarousel(1));
  }

  // Carousel Navigation Container Hover, Touch & Keyboard Arrows
  if (carouselNav) {
    carouselNav.addEventListener('mouseenter', e => {
      if (isSyntheticTouchHover(e)) return;
      isNavHovered = true;
      if (isAllSkillsActive() && !glideState) stopMarqueeLoop();
    });
    carouselNav.addEventListener('mouseleave', () => {
      isNavHovered = false;
      syncMarqueeState(true);
    });
    carouselNav.addEventListener('touchstart', () => {
      lastTouchAt = Date.now();
      isTouchActive = true;
      if (isAllSkillsActive() && !glideState) stopMarqueeLoop();
    }, { passive: true });
    carouselNav.addEventListener('touchend', () => {
      lastTouchAt = Date.now();
      isTouchActive = false;
      syncMarqueeState(true);
    }, { passive: true });
    carouselNav.addEventListener('touchcancel', () => {
      lastTouchAt = Date.now();
      isTouchActive = false;
      syncMarqueeState(true);
    }, { passive: true });
    carouselNav.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (prevBtn && !prevBtn.disabled) scrollCarousel(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (nextBtn && !nextBtn.disabled) scrollCarousel(1);
      }
    });
  }

  // Viewport Hover, Live Touch Drag/Swipe (All Skills) & Scroll Guard
  if (skillsViewport) {
    skillsViewport.addEventListener('mouseenter', e => {
      if (isSyntheticTouchHover(e)) return;
      isViewportHovered = true;
      if (isAllSkillsActive() && !glideState) stopMarqueeLoop();
    });
    skillsViewport.addEventListener('mouseleave', () => {
      isViewportHovered = false;
      syncMarqueeState(true);
    });

    skillsViewport.addEventListener('scroll', () => {
      if (skillsViewport.scrollLeft !== 0) {
        skillsViewport.scrollLeft = 0;
      }
    }, { passive: true });

    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartOffset = 0;
    let isHorizontalDrag = false;

    skillsViewport.addEventListener('touchstart', e => {
      lastTouchAt = Date.now();
      if (!e.touches || !e.touches[0]) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchStartOffset = normalizeOffset(glideState ? glideState.currentRawPx : offsetPx);
      isHorizontalDrag = false;
      isTouchActive = true;
      if (isAllSkillsActive()) {
        glideState = null;
        stopMarqueeLoop();
      }
    }, { passive: true });

    skillsViewport.addEventListener('touchmove', e => {
      lastTouchAt = Date.now();
      isTouchActive = true;
      if (!isAllSkillsActive() || !e.touches || !e.touches[0]) return;

      const dx = e.touches[0].clientX - touchStartX;
      const dy = e.touches[0].clientY - touchStartY;

      if (!isHorizontalDrag && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
        isHorizontalDrag = true;
      }

      if (isHorizontalDrag) {
        offsetPx = normalizeOffset(touchStartOffset - dx);
        applyTrackTransform(offsetPx);
        updateCarouselState();
      }
    }, { passive: true });

    function finishViewportTouch() {
      lastTouchAt = Date.now();
      isTouchActive = false;
      if (isHorizontalDrag) {
        suppressSkillClickUntil = Date.now() + 350;
      }
      isHorizontalDrag = false;
      syncMarqueeState(true);
    }

    skillsViewport.addEventListener('touchend', finishViewportTouch, { passive: true });
    skillsViewport.addEventListener('touchcancel', finishViewportTouch, { passive: true });
  }

  // Focus Pause/Resume & Keyboard Framing across Canonical Cards & Controls
  function handleCarouselFocusIn(e) {
    if (skillsViewport && skillsViewport.scrollLeft !== 0) {
      skillsViewport.scrollLeft = 0;
    }
    const targetEl = e.target;
    const isPointerFocus = (Date.now() - lastPointerDownAt < 450) && !(targetEl && targetEl.matches && targetEl.matches(':focus-visible'));
    if (!isPointerFocus || lastInputWasKeyboard) {
      isFocusWithin = true;
      if (isAllSkillsActive()) {
        glideState = null;
        stopMarqueeLoop();
        const card = targetEl && targetEl.closest ? targetEl.closest('.skill-card') : null;
        if (card && !card.classList.contains('is-skill-clone') && skillsViewport && stepPx > 0) {
          const cRect = card.getBoundingClientRect();
          const vRect = skillsViewport.getBoundingClientRect();
          const edgeGuard = window.innerWidth <= 767 ? 16 : 26;
          if (cRect.left < vRect.left + edgeGuard || cRect.right > vRect.right - edgeGuard) {
            const idx = getOriginalCards().indexOf(card);
            if (idx >= 0) {
              offsetPx = normalizeOffset(idx * stepPx);
              applyTrackTransform(offsetPx);
              updateCarouselState(true);
            }
          }
        }
      }
    }
  }

  function handleCarouselFocusOut() {
    queueMicrotask(() => {
      const active = document.activeElement;
      const stillInside = Boolean(
        (skillsGrid && skillsGrid.contains(active)) ||
        (carouselNav && carouselNav.contains(active))
      );
      if (!stillInside) {
        isFocusWithin = false;
        syncMarqueeState(true);
      }
    });
  }

  if (skillsGrid) {
    skillsGrid.addEventListener('focusin', handleCarouselFocusIn);
    skillsGrid.addEventListener('focusout', handleCarouselFocusOut);
  }
  if (carouselNav) {
    carouselNav.addEventListener('focusin', handleCarouselFocusIn);
    carouselNav.addEventListener('focusout', handleCarouselFocusOut);
  }

  // Track Native Horizontal Scrolling When Filtered Category Is Active
  if (skillsGrid) {
    skillsGrid.addEventListener('scroll', () => {
      if (isAllSkillsActive()) {
        if (skillsGrid.scrollLeft !== 0) {
          skillsGrid.scrollLeft = 0;
        }
        return;
      }
      if (staticScrollRafId) return;
      staticScrollRafId = requestAnimationFrame(() => {
        staticScrollRafId = null;
        updateCarouselState();
      });
    }, { passive: true });

    skillsGrid.addEventListener('scrollend', () => {
      if (!isAllSkillsActive()) {
        updateCarouselState();
      }
    }, { passive: true });

    skillsGrid.addEventListener('keydown', e => {
      if (e.target === skillsGrid) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          scrollCarousel(-1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          scrollCarousel(1);
        }
      }
    });
  }

  // Page Visibility, Reduced Motion & Dialog Modals Pause/Resume Synchronization
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopMarqueeLoop();
    } else {
      syncMarqueeState(true);
    }
  });

  if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', () => {
      glideState = null;
      syncMarqueeState(true);
    });
  }

  ['project-modal', 'org-modal', 'research-modal', 'image-lightbox'].forEach(id => {
    const dlg = document.getElementById(id);
    if (!dlg) return;
    dlg.addEventListener('close', () => syncMarqueeState(true));
    if (typeof MutationObserver === 'function') {
      const mo = new MutationObserver(() => syncMarqueeState(!dlg.open));
      mo.observe(dlg, { attributes: true, attributeFilter: ['open'] });
    }
  });

  window.addEventListener('pagehide', stopMarqueeLoop);

  // Recalculate Loop Metrics & Clone Count Cleanly on Resize (Never Starts Autoplay Outside "All Skills")
  if (typeof ResizeObserver === 'function' && skillsViewport) {
    let lastObservedWidth = 0;
    const ro = new ResizeObserver(() => {
      const w = skillsViewport ? skillsViewport.getBoundingClientRect().width : 0;
      if (Math.abs(w - lastObservedWidth) <= 1) return;
      lastObservedWidth = w;

      if (isAllSkillsActive()) {
        const prevSpan = loopSpanPx;
        const prevFraction = prevSpan > 0 ? normalizeOffset(offsetPx) / prevSpan : 0;
        glideState = null;
        ensureSkillClones(false);
        measureTrackMetrics();
        offsetPx = normalizeOffset(prevFraction * loopSpanPx);
        applyTrackTransform(offsetPx);
        updateCarouselState(true);
        syncMarqueeState(false);
      } else {
        updateCarouselState(true);
      }
    });
    ro.observe(skillsViewport);
  } else {
    window.addEventListener('resize', () => {
      if (isAllSkillsActive()) {
        const prevSpan = loopSpanPx;
        const prevFraction = prevSpan > 0 ? normalizeOffset(offsetPx) / prevSpan : 0;
        glideState = null;
        ensureSkillClones(false);
        measureTrackMetrics();
        offsetPx = normalizeOffset(prevFraction * loopSpanPx);
        applyTrackTransform(offsetPx);
        updateCarouselState(true);
        syncMarqueeState(false);
      } else {
        updateCarouselState(true);
      }
    }, { passive: true });
  }

  // Event Listeners for Card Click (Canonical & Cloned) & Keyboard Selection
  skillsGrid.addEventListener('click', e => {
    if (Date.now() < suppressSkillClickUntil) return;
    const card = e.target.closest('.skill-card');
    if (!card) return;
    const skillId = card.getAttribute('data-skill-id') || card.getAttribute('data-skill-source');
    if (!skillId) return;

    lastPointerDownAt = Date.now();
    lastInputWasKeyboard = false;

    const canonicalCard = skillsGrid.querySelector(`.skill-card[data-skill-id="${skillId}"]:not(.is-skill-clone)`);
    lastFocusedCard = canonicalCard || card;

    if (selectedSkillId === skillId) {
      closeDetailDrawer({ restoreFocus: false });
    } else {
      openDetailDrawer(skillId, { fromKeyboard: false });
    }
  });

  skillsGrid.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.skill-card');
      if (card && !card.classList.contains('is-skill-clone') && e.target === card) {
        e.preventDefault();
        const skillId = card.getAttribute('data-skill-id');
        lastFocusedCard = card;

        if (selectedSkillId === skillId) {
          closeDetailDrawer({ restoreFocus: true });
        } else {
          openDetailDrawer(skillId, { fromKeyboard: true });
        }
      }
    }
  });

  // Close drawer on Escape key when focused inside showcase/drawer
  showcaseEl.addEventListener('keydown', e => {
    if (e.key === 'Escape' && selectedSkillId) {
      e.preventDefault();
      closeDetailDrawer({ restoreFocus: true });
    }
  });

  // Expose autoplay sync hook cleanly & initialize carousel in All Skills continuous marquee mode
  window.__syncSkillsAutoplay = () => syncMarqueeState(true);

  renderGrid();
  applyCategoryFilter(true);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!isAllSkillsActive()) return;
      const prevSpan = loopSpanPx;
      const prevFraction = prevSpan > 0 ? normalizeOffset(offsetPx) / prevSpan : 0;
      measureTrackMetrics();
      if (prevFraction > 0 && loopSpanPx > 0) {
        offsetPx = normalizeOffset(prevFraction * loopSpanPx);
      }
      applyTrackTransform(offsetPx);
      updateCarouselState(true);
    });
  }

  window.refreshSkillsLang = function() {
    const preservedFilter = activeFilter;
    const preservedFraction = (isAllSkillsActive() && loopSpanPx > 0)
      ? normalizeOffset(offsetPx) / loopSpanPx
      : 0;
    const preservedScrollLeft = skillsGrid ? skillsGrid.scrollLeft : 0;

    stopMarqueeLoop();
    glideState = null;
    removeSkillClones();
    renderGrid();

    activeFilter = preservedFilter;
    applyCategoryFilter(false, {
      rebuildClones: true,
      preservedFraction,
      preservedScrollLeft
    });

    if (selectedSkillId) {
      openDetailDrawer(selectedSkillId, { skipFocus: true });
    }
  };
})();

// ==========================================================================
// PHASE 9H.1: RESEARCH DETAILS MODAL & BILINGUAL RESEARCH/LANGUAGES RENDERER
// Opens detailed modal for INSIGHT 2026 conference publication; synchronizes
// tags, chips, and publication metadata across EN/ID switcher.
// ==========================================================================
(function initResearchModalAndCapabilities() {
  const detailsBtn = document.getElementById('research-details-btn');
  const researchModal = document.getElementById('research-modal');
  const researchModalBody = document.getElementById('research-modal-body');
  const researchModalCloseBtn = document.getElementById('research-modal-close');
  const OFFICIAL_CITATION = 'Effendi, A. R. (2026). Design and Development of a Strategic Governance Assessment Tool for an Integrated IT Governance. In Proceedings of the INSIGHT 2026 Conference (Manuscript ID: INSIGHT 2026-182). Accepted for publication.';

  let lastFocusedResearchEl = null;

  function getResearchDict() {
    return (typeof LOCALES !== 'undefined' && LOCALES[currentLang] && LOCALES[currentLang].research)
      ? LOCALES[currentLang].research
      : LOCALES.en.research;
  }

  function getLanguagesDict() {
    return (typeof LOCALES !== 'undefined' && LOCALES[currentLang] && LOCALES[currentLang].languages)
      ? LOCALES[currentLang].languages
      : LOCALES.en.languages;
  }

  function renderResearchModalContent() {
    const r = getResearchDict();
    const pillarsHtml = (r.pillars || []).map(p => `
      <div class="research-pillar-card">
        <span class="research-pillar-num">${p.num}</span>
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
      </div>
    `).join('');

    const tagsHtml = (r.tags || []).map(tag => `<span class="research-tag">${tag}</span>`).join('');

    return `
      <div class="org-modal-header">
        <div class="org-modal-category-row">
          <span class="org-modal-category">${r.badgePub || 'Conference Research Publication'}</span>
          <span class="org-modal-verified-pill">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
            ${r.badgeStatus || 'Accepted — Publication in Process'}
          </span>
        </div>
        <h2 id="research-modal-title" class="org-modal-title">${r.paperTitle}</h2>
        <p class="org-modal-entity">${r.authorName || 'Azhara Rahma Effendi'} — ${r.conferenceName || 'INSIGHT 2026'}</p>
      </div>

      <div class="org-highlights-box">
        <div class="org-highlights-header">
          <span class="org-highlights-eyebrow">${(LOCALES[currentLang] && LOCALES[currentLang].capabilities && LOCALES[currentLang].capabilities.subsections && LOCALES[currentLang].capabilities.subsections.research) || r.ruleNo || '02 / RESEARCH & PUBLICATION'}</span>
          <span class="org-highlights-role">${r.verifiedRecord || 'Accepted Conference Paper'}</span>
        </div>
        <p class="research-modal-summary">${r.context}</p>
        <div class="research-clarification-note research-modal-clarification">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <span>${r.clarificationNote}</span>
        </div>
      </div>

      <div class="research-modal-section">
        <h3 class="research-modal-section-heading">${r.sidebarHeading || 'PUBLICATION METADATA'}</h3>
        <dl class="research-modal-meta-grid">
          <div class="research-meta-item">
            <dt class="research-meta-label">${r.metaConference || 'CONFERENCE'}</dt>
            <dd class="research-meta-val">${r.conferenceName || 'INSIGHT 2026'}</dd>
          </div>
          <div class="research-meta-item">
            <dt class="research-meta-label">${r.metaManuscript || 'MANUSCRIPT IDENTIFIER'}</dt>
            <dd class="research-meta-val highlight">${r.manuscriptId || 'INSIGHT 2026-182'}</dd>
          </div>
          <div class="research-meta-item">
            <dt class="research-meta-label">${r.metaAuthor || 'AUTHOR'}</dt>
            <dd class="research-meta-val">${r.authorName || 'Azhara Rahma Effendi'}</dd>
          </div>
          <div class="research-meta-item">
            <dt class="research-meta-label">${r.metaStatus || 'STATUS'}</dt>
            <dd class="research-meta-val status-val">${r.statusVal || 'Accepted — In Process'}</dd>
          </div>
          <div class="research-meta-item">
            <dt class="research-meta-label">${r.metaPeerReview || 'PEER REVIEW'}</dt>
            <dd class="research-meta-val">${r.peerReviewVal || 'Independent Academic Review'}</dd>
          </div>
        </dl>
      </div>

      <div class="research-modal-section">
        <h3 class="research-modal-section-heading">${r.scopeHeading || 'RESEARCH SCOPE & CORE PILLARS'}</h3>
        <div class="research-pillars-grid">
          ${pillarsHtml}
        </div>
        <div class="research-tags-row research-modal-tags">
          ${tagsHtml}
        </div>
      </div>

      <div class="research-citation-box research-modal-citation-box">
        <span class="research-citation-label">${r.citationLabel || 'OFFICIAL CITATION (PRE-PUB):'}</span>
        <p class="research-citation-text" id="research-modal-citation-text">${OFFICIAL_CITATION}</p>
        <button type="button" class="research-copy-btn" id="research-modal-copy-btn" aria-label="${esc(r.copyAria || 'Copy citation to clipboard')}">
          <svg class="copy-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          <span id="research-modal-copy-label">${r.copyBtn || 'Copy Citation'}</span>
        </button>
      </div>

      <div class="org-modal-footer">
        <p class="org-modal-footer-note">${r.sourceNote || r.clarificationNote}</p>
        <button type="button" class="org-modal-close-bottom-btn" id="research-modal-close-bottom">${r.closeBtn || 'Close Details'}</button>
      </div>
    `;
  }

  function wireResearchModalInteractions() {
    if (!researchModalBody) return;
    const copyBtn = researchModalBody.querySelector('#research-modal-copy-btn');
    const copyLabel = researchModalBody.querySelector('#research-modal-copy-label');
    const citationEl = researchModalBody.querySelector('#research-modal-citation-text');
    const bottomCloseBtn = researchModalBody.querySelector('#research-modal-close-bottom');

    if (copyBtn && citationEl && copyLabel) {
      let copyTimeout = null;
      copyBtn.addEventListener('click', async () => {
        const r = getResearchDict();
        const textToCopy = citationEl.textContent.trim();
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(textToCopy);
          } else {
            const hostEl = (researchModal && researchModal.open) ? researchModal : document.body;
            const textArea = document.createElement('textarea');
            textArea.value = textToCopy;
            textArea.setAttribute('readonly', '');
            textArea.style.position = 'fixed';
            textArea.style.opacity = '0';
            hostEl.appendChild(textArea);
            textArea.focus();
            textArea.select();
            const ok = document.execCommand('copy');
            hostEl.removeChild(textArea);
            if (!ok) throw new Error('execCommand copy failed');
          }
          copyBtn.classList.add('is-copied');
          copyLabel.textContent = r.copiedBtn || '✓ Citation Copied!';
          if (copyTimeout) clearTimeout(copyTimeout);
          copyTimeout = setTimeout(() => {
            copyBtn.classList.remove('is-copied');
            copyLabel.textContent = getResearchDict().copyBtn || 'Copy Citation';
          }, 2500);
        } catch (err) {
          console.warn('Could not copy citation automatically', err);
          copyLabel.textContent = r.copyFallback || 'Press Ctrl+C to copy';
          setTimeout(() => {
            copyLabel.textContent = getResearchDict().copyBtn || 'Copy Citation';
          }, 2000);
        }
      });
    }

    if (bottomCloseBtn) {
      bottomCloseBtn.addEventListener('click', closeResearchModal);
    }
  }

  function openResearchModal() {
    if (!researchModal || !researchModalBody) return;
    lastFocusedResearchEl = document.activeElement;
    researchModalBody.innerHTML = renderResearchModalContent();
    wireResearchModalInteractions();

    document.body.classList.add('org-modal-open');
    researchModal.showModal();
    researchModal.scrollTop = 0;

    if (researchModalCloseBtn) {
      researchModalCloseBtn.focus();
    }
  }

  function closeResearchModal() {
    if (!researchModal || !researchModal.open) return;
    researchModal.close();
    document.body.classList.remove('org-modal-open');
    if (lastFocusedResearchEl && typeof lastFocusedResearchEl.focus === 'function') {
      lastFocusedResearchEl.focus();
    }
  }

  if (detailsBtn) {
    detailsBtn.addEventListener('click', openResearchModal);
  }

  if (researchModalCloseBtn) {
    researchModalCloseBtn.addEventListener('click', closeResearchModal);
  }

  if (researchModal) {
    researchModal.addEventListener('click', e => {
      if (e.target === researchModal) {
        closeResearchModal();
      }
    });

    researchModal.addEventListener('cancel', () => {
      document.body.classList.remove('org-modal-open');
      if (lastFocusedResearchEl && typeof lastFocusedResearchEl.focus === 'function') {
        lastFocusedResearchEl.focus();
      }
    });
  }

  window.refreshResearchAndLanguagesLang = function() {
    const l = getLanguagesDict();

    const idChipsEl = document.getElementById('lang-id-chips');
    if (idChipsEl && l.indonesian && Array.isArray(l.indonesian.chips)) {
      idChipsEl.innerHTML = l.indonesian.chips.map(c => `<span class="lang-chip">${c}</span>`).join('');
    }

    const enChipsEl = document.getElementById('lang-en-chips');
    if (enChipsEl && l.english && Array.isArray(l.english.chips)) {
      enChipsEl.innerHTML = l.english.chips.map(c => `<span class="lang-chip">${c}</span>`).join('');
    }

    if (researchModal && researchModal.open && researchModalBody) {
      researchModalBody.innerHTML = renderResearchModalContent();
      wireResearchModalInteractions();
    }
  };
})();


// ==========================================================================
// PHASE 8H: LANGUAGE SWITCHER & GLOBAL TRANSLATION ENGINE
// Accessible Dropdown, LocalStorage Persistence & Real-Time DOM Updates
// ==========================================================================
(function initLanguageManager() {
  // Read saved preference from localStorage or default to 'en'
  try {
    const saved = localStorage.getItem('portfolio_lang');
    if (saved === 'id' || saved === 'en') {
      currentLang = saved;
    }
  } catch (e) {}

  const switcher = document.getElementById('lang-switcher');
  const btn = document.getElementById('lang-switcher-btn');
  const dropdown = document.getElementById('lang-dropdown');
  const flagCurrent = document.getElementById('lang-flag-current');
  const codeCurrent = document.getElementById('lang-code-current');
  const options = document.querySelectorAll('.lang-option');

  function openDropdown() {
    if (!dropdown || !btn) return;
    dropdown.removeAttribute('hidden');
    if (switcher) switcher.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    const selectedOpt = dropdown.querySelector('.lang-option.is-selected');
    if (selectedOpt) selectedOpt.focus();
  }

  function closeDropdown() {
    if (!dropdown || !btn) return;
    dropdown.setAttribute('hidden', '');
    if (switcher) switcher.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
  }

  if (btn) {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      if (isOpen) closeDropdown();
      else openDropdown();
    });

    btn.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDropdown();
      }
    });
  }

  options.forEach(opt => {
    opt.addEventListener('click', e => {
      e.stopPropagation();
      const targetLang = opt.getAttribute('data-lang');
      setLanguage(targetLang);
      closeDropdown();
      if (btn) btn.focus();
    });

    opt.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const targetLang = opt.getAttribute('data-lang');
        setLanguage(targetLang);
        closeDropdown();
        if (btn) btn.focus();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeDropdown();
        if (btn) btn.focus();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = opt.nextElementSibling;
        if (next && next.classList.contains('lang-option')) next.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = opt.previousElementSibling;
        if (prev && prev.classList.contains('lang-option')) prev.focus();
      }
    });
  });

  // Close dropdown on click outside
  document.addEventListener('click', e => {
    if (switcher && !switcher.contains(e.target)) {
      closeDropdown();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && btn && btn.getAttribute('aria-expanded') === 'true') {
      closeDropdown();
      btn.focus();
    }
  });

  window.setLanguage = function(lang) {
    if (lang !== 'id' && lang !== 'en') lang = 'en';
    currentLang = lang;
    try {
      localStorage.setItem('portfolio_lang', lang);
    } catch (e) {}

    document.documentElement.lang = lang;

    // 1. Update Switcher UI
    if (flagCurrent) {
      flagCurrent.src = lang === 'id' ? 'assets/images/flags/ind-flag.png' : 'assets/images/flags/eng-flag.png';
    }
    if (codeCurrent) {
      codeCurrent.textContent = lang.toUpperCase();
    }
    if (btn) {
      btn.setAttribute('aria-label', lang === 'id' ? 'Pilih bahasa (Saat ini: Bahasa Indonesia)' : 'Select language (Current: English)');
    }
    const optEn = document.getElementById('lang-opt-en');
    const optId = document.getElementById('lang-opt-id');
    if (optEn) {
      const isEn = lang === 'en';
      optEn.classList.toggle('is-selected', isEn);
      optEn.setAttribute('aria-selected', String(isEn));
    }
    if (optId) {
      const isId = lang === 'id';
      optId.classList.toggle('is-selected', isId);
      optId.setAttribute('aria-selected', String(isId));
    }

    // 2. Translate Document Metadata & Static Elements
    function lookup(path) {
      const val = tVal(path, lang);
      return typeof val === 'string' ? val : null;
    }

    const pageTitle = lookup('meta.siteTitle');
    if (pageTitle) {
      document.title = pageTitle;
    }
    const metaDescEl = document.querySelector('meta[name="description"]');
    const pageDesc = lookup('meta.siteDescription');
    if (metaDescEl && pageDesc) {
      metaDescEl.setAttribute('content', pageDesc);
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = lookup(key);
      if (val !== null) {
        if (val.includes('<') && val.includes('>')) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = lookup(key);
      if (val !== null) {
        el.placeholder = val;
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      const val = lookup(key);
      if (val !== null) {
        el.setAttribute('aria-label', val);
      }
    });

    document.querySelectorAll('[data-i18n-caption]').forEach(el => {
      const key = el.getAttribute('data-i18n-caption');
      const val = lookup(key);
      if (val !== null) {
        el.setAttribute('data-caption', val);
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const key = el.getAttribute('data-i18n-alt');
      const val = lookup(key);
      if (val !== null) {
        el.setAttribute('alt', val);
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      const val = lookup(key);
      if (val !== null) {
        el.setAttribute('title', val);
      }
    });

    // 3. Re-render Dynamic Projects Grid (preserves activeCategory & carousel position)
    if (typeof renderProjectsGrid === 'function') {
      renderProjectsGrid({ resetToFirst: false });
    }

    // 3b. Refresh Organizational Experience Carousel Clones & Metrics (preserves active filter & position)
    if (typeof window.__syncOrgCarousel === 'function') {
      window.__syncOrgCarousel(false, true);
    }

    // 4. Re-render Skills Grid & Drawer (preserves activeFilter, position & open drawer)
    if (typeof window.refreshSkillsLang === 'function') {
      window.refreshSkillsLang();
    }

    // 4b. Re-render Research & Languages tags/chips/open modal (Phase 9H.1)
    if (typeof window.refreshResearchAndLanguagesLang === 'function') {
      window.refreshResearchAndLanguagesLang();
    }

    // 4b2. Refresh Education Academic Milestones & Certifications Galleries (preserve active slide indices)
    if (typeof window.refreshEducationMilestonesLang === 'function') {
      window.refreshEducationMilestonesLang();
    }
    if (typeof window.refreshEducationCertsLang === 'function') {
      window.refreshEducationCertsLang();
    }

    // 4c. Refresh Work Experience Gallery, Dashboard Toggle & Open Lightbox
    if (typeof window.refreshExperienceAndLightboxLang === 'function') {
      window.refreshExperienceAndLightboxLang();
    }

    // 5. Re-render Open Org Modal (if currently open, preserves active tab & gallery slide)
    if (typeof window.refreshOpenOrgModal === 'function') {
      window.refreshOpenOrgModal();
    }

    // 6. Re-render Open Project Modal (if currently open, preserves active tab)
    if (typeof window.refreshOpenProjectModal === 'function') {
      window.refreshOpenProjectModal();
    }

    // 7. Restart About Typing Animation (Phase 9B)
    if (typeof window.initAboutTyping === 'function') {
      window.initAboutTyping(true);
    }

    // 8. Refresh dynamic copyright year inside newly injected HTML (Phase 9I.2)
    const yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  };

  // Initialize with active language
  window.setLanguage(currentLang);
})();


// ==========================================================================
// PHASE 9I.3 / 9K: UNIFIED INTERACTIVE PARTICLE & CURSOR GLOW ENGINE
// Shared 3-Layer Canvas Engine (Ambient Orbs + Cursor Radial Glow + Network)
// Supports Full-Red Section (#home) & Two-Tone Split Section (#contact)
// ==========================================================================
window.__createAtelierParticleEngine = function(config) {
  if (!config || !config.sectionSelector || !config.canvasSelector) return;

  if (config.destroyKey && typeof window[config.destroyKey] === 'function') {
    window[config.destroyKey]();
  }

  const section = document.querySelector(config.sectionSelector);
  const canvas = document.querySelector(config.canvasSelector);
  if (!section || !canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isSplitMode = config.splitMode === 'two-tone';
  const introCol = isSplitMode ? section.querySelector('.contact-intro-col') : null;
  const docsCol = isSplitMode ? section.querySelector('.contact-docs-col') : null;
  const linksList = config.cardListSelector ? section.querySelector(config.cardListSelector) : null;

  const motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const finePointerQuery = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;

  let width = 0;
  let height = 0;
  let isDesktopSplit = true;
  let splitX = 500;
  let splitY = 400;
  let particles = [];
  let ambientOrbs = [];
  let animationFrameId = null;
  let isSectionVisible = true;
  let isPausedForPerformance = false;
  let slowFrameStreak = 0;
  let lastFrameTime = 0;

  const mouse = {
    x: -9999,
    y: -9999,
    targetX: -9999,
    targetY: -9999,
    active: false,
    glowAlpha: 0
  };

  function isLowPowerDevice() {
    const cores = typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : 4;
    const mem = typeof navigator.deviceMemory === 'number' ? navigator.deviceMemory : 4;
    return cores <= 2 || mem <= 2;
  }

  function isDesktopPointer() {
    return Boolean(finePointerQuery && finePointerQuery.matches && width >= 768);
  }

  function measureSplitLayout() {
    if (!isSplitMode) return;
    isDesktopSplit = width > 960;
    if (isDesktopSplit) {
      splitX = width * 0.52;
      section.style.removeProperty('--contact-mobile-split');
    } else if (introCol && docsCol) {
      const sectionRect = section.getBoundingClientRect();
      const introRect = introCol.getBoundingClientRect();
      const docsRect = docsCol.getBoundingClientRect();
      const gapOffset = Math.max(20, (docsRect.top - introRect.bottom) * 0.58);
      const midY = (introRect.bottom - sectionRect.top) + gapOffset;
      splitY = Math.max(240, Math.min(height - 140, Math.round(midY)));
      section.style.setProperty('--contact-mobile-split', splitY + 'px');
    } else {
      splitY = Math.round(height * 0.64);
    }
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = section.clientWidth || window.innerWidth;
    height = section.clientHeight || (isSplitMode ? 640 : window.innerHeight);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    measureSplitLayout();
    createParticles();
  }

  function isInRedZone(x, y) {
    if (!isSplitMode) return true;
    return isDesktopSplit ? (x <= splitX) : (y <= splitY);
  }

  function createParticles() {
    const lowPower = isLowPowerDevice();
    const count = config.getParticleCount(width, lowPower);
    const orbCount = config.getOrbCount(width, lowPower);
    const redPalette = config.redPalette;
    const ivoryPalette = config.ivoryPalette || redPalette;
    const orbPalette = config.orbPalette;

    particles = [];
    ambientOrbs = [];

    // Type C: Ambient blurred light orbs
    for (let k = 0; k < orbCount; k++) {
      const orbColor = orbPalette[k % orbPalette.length];
      let ox = 0;
      let oy = 0;
      const inRed = !isSplitMode || k < Math.max(2, Math.ceil(orbCount * 0.8));

      if (!isSplitMode) {
        ox = Math.random() * width;
        oy = Math.random() * height;
      } else {
        ox = inRed
          ? (isDesktopSplit ? Math.random() * (splitX * 0.88) : Math.random() * width)
          : (isDesktopSplit ? splitX + 40 + Math.random() * Math.max(20, width - splitX - 80) : Math.random() * width);
        oy = inRed
          ? (isDesktopSplit ? Math.random() * height : Math.random() * (splitY * 0.86))
          : (isDesktopSplit ? Math.random() * height : splitY + 30 + Math.random() * Math.max(20, height - splitY - 60));
      }

      ambientOrbs.push({
        x: ox,
        y: oy,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
        radius: isDesktopSplit || !isSplitMode ? (46 + Math.random() * 44) : (34 + Math.random() * 26),
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.008 + Math.random() * 0.008,
        color: orbColor
      });
    }

    // Type A (Floating Light) & Type B (Connected Network Nodes)
    for (let i = 0; i < count; i++) {
      const inRed = !isSplitMode || (i % 4 !== 0);
      const depth = 0.6 + Math.random() * 0.65;
      const angle = Math.random() * Math.PI * 2;
      const speed = (inRed ? 0.17 : 0.12) + Math.random() * 0.21 * depth;
      const paletteList = inRed ? redPalette : ivoryPalette;
      const cObj = paletteList[Math.floor(Math.random() * paletteList.length)];
      const alpha = cObj.minA + Math.random() * (cObj.maxA - cObj.minA);
      const isNode = inRed ? (i % 5 !== 1) : (i % 2 === 0);
      const isHub = inRed && isNode && (i % 6 === 0);

      let px = 0;
      let py = 0;
      if (!isSplitMode) {
        px = 14 + Math.random() * Math.max(40, width - 28);
        py = 14 + Math.random() * Math.max(40, height - 28);
      } else if (isDesktopSplit) {
        px = inRed
          ? 14 + Math.random() * Math.max(40, splitX - 28)
          : splitX + 20 + Math.random() * Math.max(40, width - splitX - 34);
        py = 12 + Math.random() * Math.max(40, height - 24);
      } else {
        px = 12 + Math.random() * Math.max(40, width - 24);
        py = inRed
          ? 14 + Math.random() * Math.max(40, splitY - 28)
          : splitY + 20 + Math.random() * Math.max(40, height - splitY - 34);
      }

      particles.push({
        x: px,
        y: py,
        baseVx: Math.cos(angle) * speed,
        baseVy: Math.sin(angle) * speed,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.012 + Math.random() * 0.014,
        depth: depth,
        radius: (isHub ? 2.3 : (isNode ? 1.5 : 1.3)) + Math.random() * 1.1 * depth,
        baseAlpha: alpha,
        r: cObj.r,
        g: cObj.g,
        b: cObj.b,
        zone: inRed ? 'red' : 'ivory',
        isNode: isNode,
        isHub: isHub
      });
    }

    if (motionQuery && motionQuery.matches) {
      ctx.clearRect(0, 0, width, height);
    }
  }

  function animate(now) {
    if (!isSectionVisible || document.hidden || isPausedForPerformance || (motionQuery && motionQuery.matches)) {
      animationFrameId = null;
      lastFrameTime = 0;
      return;
    }

    if (lastFrameTime > 0 && (now - lastFrameTime) > 80) {
      slowFrameStreak++;
      if (slowFrameStreak >= 14) {
        isPausedForPerformance = true;
        animationFrameId = null;
        return;
      }
    } else {
      slowFrameStreak = 0;
    }
    lastFrameTime = now;

    ctx.clearRect(0, 0, width, height);

    const allowCursor = isDesktopPointer();
    if (allowCursor && mouse.active) {
      mouse.x += (mouse.targetX - mouse.x) * 0.14;
      mouse.y += (mouse.targetY - mouse.y) * 0.14;
      mouse.glowAlpha += (1 - mouse.glowAlpha) * 0.09;
    } else {
      mouse.glowAlpha *= 0.92;
    }

    // 1. Render Type C Ambient Light Points
    for (let k = 0; k < ambientOrbs.length; k++) {
      const orb = ambientOrbs[k];
      orb.phase += orb.phaseSpeed;
      orb.x += orb.vx + Math.cos(orb.phase * 0.6) * 0.06;
      orb.y += orb.vy + Math.sin(orb.phase * 0.5) * 0.06;

      if (orb.x < -orb.radius) orb.x = width + orb.radius * 0.5;
      else if (orb.x > width + orb.radius) orb.x = -orb.radius * 0.5;
      if (orb.y < -orb.radius) orb.y = height + orb.radius * 0.5;
      else if (orb.y > height + orb.radius) orb.y = -orb.radius * 0.5;

      const pulseA = orb.color.a * (0.78 + 0.22 * Math.sin(orb.phase));
      const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
      grad.addColorStop(0, `rgba(${orb.color.r}, ${orb.color.g}, ${orb.color.b}, ${pulseA.toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(${orb.color.r}, ${orb.color.g}, ${orb.color.b}, ${(pulseA * 0.35).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${orb.color.r}, ${orb.color.g}, ${orb.color.b}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Render Subtle Cursor-Following Radial Glow (Desktop, Behind Content)
    if (allowCursor && mouse.glowAlpha > 0.02) {
      const inRed = isInRedZone(mouse.x, mouse.y);
      const glowCfg = inRed ? config.glowRed : (config.glowIvory || config.glowRed);
      const glowRadius = glowCfg.radius;
      const gGrad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, glowRadius);

      const coreA = (glowCfg.coreAlpha * mouse.glowAlpha).toFixed(3);
      gGrad.addColorStop(0, `rgba(${glowCfg.coreRgba}, ${coreA})`);
      if (glowCfg.midRgba) {
        const midA = (glowCfg.midAlpha * mouse.glowAlpha).toFixed(3);
        gGrad.addColorStop(0.45, `rgba(${glowCfg.midRgba}, ${midA})`);
      }
      gGrad.addColorStop(1, `rgba(${glowCfg.outerRgba}, 0)`);

      ctx.fillStyle = gGrad;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, glowRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Update & Render Floating Light + Connected Network Particles
    const pLen = particles.length;
    const drawLines = !isLowPowerDevice();
    const maxDistRed = width >= 961 ? config.maxDistRedDesktop : config.maxDistRedMobile;
    const maxDistIvory = width >= 961 ? 92 : 70;
    const mouseRadius = 148;

    for (let i = 0; i < pLen; i++) {
      const p = particles[i];
      const inRed = p.zone === 'red';
      p.phase += p.phaseSpeed;

      const organicX = Math.cos(p.phase) * 0.055 * p.depth;
      const organicY = Math.sin(p.phase * 0.88) * 0.055 * p.depth;
      p.vx = p.vx * 0.93 + (p.baseVx + organicX) * 0.07;
      p.vy = p.vy * 0.93 + (p.baseVy + organicY) * 0.07;

      let cursorProximity = 0;
      if (allowCursor && mouse.active) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < mouseRadius * mouseRadius && distSq > 1) {
          const dist = Math.sqrt(distSq);
          cursorProximity = 1 - dist / mouseRadius;
          const force = cursorProximity * 0.28 * p.depth;
          p.vx += ((dx / dist) * force) + ((-dy / dist) * force * 0.16);
          p.vy += ((dy / dist) * force) + ((dx / dist) * force * 0.16);

          if (p.isNode && (inRed || dist < 96)) {
            const lineAlpha = inRed
              ? cursorProximity * (config.cursorLineAlphaRed || 0.28)
              : cursorProximity * 0.11;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = inRed
              ? `rgba(255, 240, 224, ${lineAlpha.toFixed(3)})`
              : `rgba(143, 0, 8, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      p.x += p.vx;
      p.y += p.vy;

      // Zone-faithful boundary wrapping
      if (!isSplitMode) {
        if (p.x < -8) p.x = width + 6;
        else if (p.x > width + 8) p.x = -6;
        if (p.y < -8) p.y = height + 6;
        else if (p.y > height + 8) p.y = -6;
      } else if (isDesktopSplit) {
        if (inRed) {
          if (p.x < -8) p.x = splitX - 10;
          else if (p.x > splitX - 6) p.x = 6;
        } else {
          if (p.x < splitX + 10) p.x = width - 8;
          else if (p.x > width + 8) p.x = splitX + 12;
        }
        if (p.y < -8) p.y = height + 6;
        else if (p.y > height + 8) p.y = -6;
      } else {
        if (p.x < -8) p.x = width + 6;
        else if (p.x > width + 8) p.x = -6;
        if (inRed) {
          if (p.y < -8) p.y = splitY - 10;
          else if (p.y > splitY - 6) p.y = 6;
        } else {
          if (p.y < splitY + 10) p.y = height - 8;
          else if (p.y > height + 8) p.y = splitY + 12;
        }
      }

      const shimmer = 0.84 + 0.16 * Math.sin(p.phase);
      const drawAlpha = Math.min(0.88, p.baseAlpha * shimmer + cursorProximity * (inRed ? 0.24 : 0.12));

      if (inRed) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * (p.isHub ? 2.8 : 2.1), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${(drawAlpha * 0.18).toFixed(3)})`;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${drawAlpha.toFixed(3)})`;
      ctx.fill();

      if (p.isHub) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius + 2.8, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 248, 240, ${(drawAlpha * 0.34).toFixed(3)})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      if (drawLines && p.isNode) {
        for (let j = i + 1; j < pLen; j++) {
          const p2 = particles[j];
          if (!p2.isNode || p2.zone !== p.zone) continue;

          const ldx = p.x - p2.x;
          const ldy = p.y - p2.y;
          const maxD = inRed ? maxDistRed : maxDistIvory;
          const distSq = ldx * ldx + ldy * ldy;
          if (distSq < maxD * maxD) {
            const dist = Math.sqrt(distSq);
            const distFactor = 1 - dist / maxD;
            const lineAlpha = inRed
              ? distFactor * ((config.lineAlphaRed || 0.26) + cursorProximity * 0.20)
              : distFactor * 0.11;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = inRed
              ? `rgba(255, 232, 214, ${lineAlpha.toFixed(3)})`
              : `rgba(143, 0, 8, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = inRed ? (0.72 + distFactor * 0.5) : 0.6;
            ctx.stroke();
          }
        }
      }
    }

    animationFrameId = requestAnimationFrame(animate);
  }

  function startAnimation() {
    if (isPausedForPerformance || document.hidden || !isSectionVisible) return;
    if (motionQuery && motionQuery.matches) {
      ctx.clearRect(0, 0, width, height);
      return;
    }
    if (!animationFrameId) {
      lastFrameTime = 0;
      animationFrameId = requestAnimationFrame(animate);
    }
  }

  function stopAnimation() {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
    lastFrameTime = 0;
  }

  function onPointerMove(e) {
    if (!isDesktopPointer() || (motionQuery && motionQuery.matches)) return;
    const rect = section.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    if (!mouse.active) {
      mouse.x = nx;
      mouse.y = ny;
    }
    mouse.targetX = nx;
    mouse.targetY = ny;
    mouse.active = true;
  }

  function onPointerLeave() {
    mouse.active = false;
  }

  function onCardPointerMove(e) {
    if (!isDesktopPointer() || !config.cardSelector) return;
    const card = e.target && e.target.closest ? e.target.closest(config.cardSelector) : null;
    if (!card) return;
    const cRect = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - cRect.left) + 'px');
    card.style.setProperty('--my', (e.clientY - cRect.top) + 'px');
  }

  function onVisibilityChange() {
    if (document.hidden) {
      stopAnimation();
    } else if (isSectionVisible) {
      startAnimation();
    }
  }

  let resizeTimeout = null;
  function onResize() {
    if (resizeTimeout) clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function() {
      resize();
      startAnimation();
    }, 140);
  }

  function onMotionPreferenceChange() {
    if (motionQuery && motionQuery.matches) {
      stopAnimation();
      mouse.active = false;
      mouse.glowAlpha = 0;
      ctx.clearRect(0, 0, width, height);
    } else {
      startAnimation();
    }
  }

  section.addEventListener('pointermove', onPointerMove, { passive: true });
  section.addEventListener('pointerleave', onPointerLeave, { passive: true });
  if (linksList && config.cardSelector) {
    linksList.addEventListener('pointermove', onCardPointerMove, { passive: true });
  }
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('resize', onResize, { passive: true });

  if (motionQuery && typeof motionQuery.addEventListener === 'function') {
    motionQuery.addEventListener('change', onMotionPreferenceChange);
  }

  let observer = null;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        isSectionVisible = entry.isIntersecting;
        if (isSectionVisible) {
          startAnimation();
        } else {
          stopAnimation();
        }
      });
    }, { threshold: 0.03 });
    observer.observe(section);
  }

  let resizeObserver = null;
  if ('ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(function() {
      const cw = section.clientWidth || window.innerWidth;
      const ch = section.clientHeight || (isSplitMode ? 640 : window.innerHeight);
      if (Math.abs(cw - width) > 3 || Math.abs(ch - height) > 3) {
        onResize();
      } else if (isSplitMode && !isDesktopSplit) {
        measureSplitLayout();
      }
    });
    resizeObserver.observe(section);
    if (introCol) resizeObserver.observe(introCol);
  }

  if (config.destroyKey) {
    window[config.destroyKey] = function() {
      stopAnimation();
      if (resizeTimeout) clearTimeout(resizeTimeout);
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
      if (linksList && config.cardSelector) {
        linksList.removeEventListener('pointermove', onCardPointerMove);
      }
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', onResize);
      if (motionQuery && typeof motionQuery.removeEventListener === 'function') {
        motionQuery.removeEventListener('change', onMotionPreferenceChange);
      }
      if (observer) observer.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
    };
  }

  resize();
  startAnimation();
};

// Initialize Home Particle Network + Cursor Glow (Phase 9A / 9K)
window.initHomeParticles = function() {
  window.__createAtelierParticleEngine({
    destroyKey: '__destroyHomeParticles',
    sectionSelector: '#home',
    canvasSelector: '#home-particles',
    splitMode: 'none',
    redPalette: [
      { r: 255, g: 248, b: 240, minA: 0.34, maxA: 0.62 },
      { r: 245, g: 218, b: 176, minA: 0.32, maxA: 0.56 },
      { r: 255, g: 214, b: 222, minA: 0.28, maxA: 0.50 },
      { r: 255, g: 236, b: 224, minA: 0.30, maxA: 0.54 }
    ],
    orbPalette: [
      { r: 255, g: 130, b: 145, a: 0.10 },
      { r: 255, g: 236, b: 214, a: 0.085 },
      { r: 105, g: 0,   b: 22,  a: 0.12 }
    ],
    getParticleCount: function(w, lowPower) {
      if (lowPower) return w >= 960 ? 16 : 10;
      if (w >= 1200) return 38;
      if (w >= 961) return 30;
      if (w >= 640) return 22;
      return 14;
    },
    getOrbCount: function(w, lowPower) {
      if (lowPower) return 2;
      return w >= 961 ? 3 : 2;
    },
    maxDistRedDesktop: 124,
    maxDistRedMobile: 90,
    lineAlphaRed: 0.20,
    cursorLineAlphaRed: 0.24,
    glowRed: {
      radius: 235,
      coreRgba: '255, 246, 234',
      coreAlpha: 0.16,
      midRgba: '255, 184, 184',
      midAlpha: 0.09,
      outerRgba: '182, 0, 0'
    }
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    window.initHomeParticles();
  });
} else {
  window.initHomeParticles();
}


// ==========================================================================
// PHASE 9B: ABOUT ME ROTATING TYPING ANIMATION
// ==========================================================================
let aboutTypingTimeoutId = null;
let currentAboutPhraseIndex = 0;
let currentAboutCharIndex = 0;
let isAboutDeleting = false;

window.initAboutTyping = function(restart) {
  if (aboutTypingTimeoutId) {
    clearTimeout(aboutTypingTimeoutId);
    aboutTypingTimeoutId = null;
  }

  const textEl = document.getElementById('about-typing-text');
  const srEl = document.getElementById('about-typing-sr');
  if (!textEl) return;

  const currentDict = (typeof LOCALES !== 'undefined' && LOCALES[currentLang]) ? LOCALES[currentLang] : null;
  const phrases = (currentDict && currentDict.about && Array.isArray(currentDict.about.typingPhrases) && currentDict.about.typingPhrases.length > 0)
    ? currentDict.about.typingPhrases
    : [
        "I'm an Aspiring IT Business Analyst",
        "I'm an Information Systems Graduate",
        "I'm an IT Governance Enthusiast",
        "I'm Interested in IT Risk & Compliance",
        "I'm Passionate About Digital Transformation"
      ];

  if (restart) {
    currentAboutPhraseIndex = 0;
    currentAboutCharIndex = 0;
    isAboutDeleting = false;
  }

  if (srEl) {
    srEl.textContent = phrases.join(' · ');
  }

  // Respect prefers-reduced-motion
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    textEl.textContent = phrases[0] || '';
    return;
  }

  function typeStep() {
    const targetPhrase = phrases[currentAboutPhraseIndex % phrases.length];

    if (isAboutDeleting) {
      currentAboutCharIndex--;
      textEl.textContent = targetPhrase.substring(0, currentAboutCharIndex);

      if (currentAboutCharIndex <= 0) {
        isAboutDeleting = false;
        currentAboutPhraseIndex = (currentAboutPhraseIndex + 1) % phrases.length;
        aboutTypingTimeoutId = setTimeout(typeStep, 450); // Pause before typing next phrase
        return;
      }
      aboutTypingTimeoutId = setTimeout(typeStep, 35); // Delete speed: 30–40ms
    } else {
      currentAboutCharIndex++;
      textEl.textContent = targetPhrase.substring(0, currentAboutCharIndex);

      if (currentAboutCharIndex >= targetPhrase.length) {
        isAboutDeleting = true;
        aboutTypingTimeoutId = setTimeout(typeStep, 2000); // Pause on complete phrase: 1800–2200ms
        return;
      }
      aboutTypingTimeoutId = setTimeout(typeStep, 60); // Typing speed: 55–70ms
    }
  }

  typeStep();
};

// Pause typing when tab is hidden, resume when active
document.addEventListener('visibilitychange', function() {
  if (document.hidden) {
    if (aboutTypingTimeoutId) {
      clearTimeout(aboutTypingTimeoutId);
      aboutTypingTimeoutId = null;
    }
  } else {
    if (!aboutTypingTimeoutId && typeof window.initAboutTyping === 'function') {
      window.initAboutTyping(false);
    }
  }
});

// Initialize on DOM load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    window.initAboutTyping();
  });
} else {
  window.initAboutTyping();
}


// ==========================================================================
// PHASE 9I.3 / 9K: CONTACT INTERACTIVE DIGITAL PARTICLE NETWORK
// Reuses Unified Atelier Engine with Two-Tone Red/Ivory Zone Mapping
// ==========================================================================
window.initContactParticles = function() {
  window.__createAtelierParticleEngine({
    destroyKey: '__destroyContactParticles',
    sectionSelector: '#contact',
    canvasSelector: '#contact-particles',
    splitMode: 'two-tone',
    cardListSelector: '.contact-links-list',
    cardSelector: '.contact-item',
    redPalette: [
      { r: 245, g: 218, b: 176, minA: 0.42, maxA: 0.74 },
      { r: 255, g: 248, b: 240, minA: 0.40, maxA: 0.72 },
      { r: 255, g: 204, b: 214, minA: 0.36, maxA: 0.62 },
      { r: 255, g: 232, b: 218, minA: 0.38, maxA: 0.66 }
    ],
    ivoryPalette: [
      { r: 143, g: 0,   b: 8,   minA: 0.16, maxA: 0.32 },
      { r: 184, g: 149, b: 116, minA: 0.18, maxA: 0.34 },
      { r: 198, g: 76,  b: 88,  minA: 0.16, maxA: 0.28 }
    ],
    orbPalette: [
      { r: 255, g: 130, b: 145, a: 0.12 },
      { r: 255, g: 236, b: 214, a: 0.10 },
      { r: 105, g: 0,   b: 22,  a: 0.15 }
    ],
    getParticleCount: function(w, lowPower) {
      if (lowPower) return w >= 960 ? 18 : 10;
      if (w >= 1200) return 52;
      if (w >= 961) return 42;
      if (w >= 640) return 26;
      return 16;
    },
    getOrbCount: function(w, lowPower) {
      if (lowPower) return 2;
      return w >= 961 ? 5 : 3;
    },
    maxDistRedDesktop: 132,
    maxDistRedMobile: 98,
    lineAlphaRed: 0.28,
    cursorLineAlphaRed: 0.30,
    glowRed: {
      radius: 230,
      coreRgba: '255, 246, 234',
      coreAlpha: 0.19,
      midRgba: '255, 184, 184',
      midAlpha: 0.10,
      outerRgba: '182, 0, 0'
    },
    glowIvory: {
      radius: 155,
      coreRgba: '143, 0, 8',
      coreAlpha: 0.05,
      outerRgba: '247, 241, 233'
    }
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    window.initContactParticles();
  });
} else {
  window.initContactParticles();
}
