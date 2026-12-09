import type { Application, AppUser, Department, Internship } from "@/types";

const allDepartments: Department[] = [
  "Computer Science", "Commerce", "Economics", "English", "Malayalam", "Mathematics", "Physics", "Chemistry", "Botany", "Zoology", "Psychology", "Sociology", "History", "Political Science", "Journalism", "Business Administration", "Statistics", "Electronics", "Other",
];

export const MOCK_INTERNSHIPS: Internship[] = [
  {
    id: "ci-001", title: "Frontend Development Intern", company: "Coastline Labs", companyInitials: "CL", companyCategory: "Technology", location: "Kozhikode, Kerala", mode: "Hybrid", stipend: "₹8,000 / month", duration: "3 months", eligibleDepartments: ["Computer Science", "Electronics", "Mathematics"], postedDaysAgo: 2, closingDays: 12, openings: 2, paid: true, ownerId: "company-demo",
    description: "Work with a small product team building simple, useful tools for local businesses. You will pair with a mentor, ship interface improvements, and learn how a real product moves from an idea to a release.",
    skills: ["HTML", "CSS", "JavaScript", "React"], responsibilities: ["Build and refine responsive product screens", "Turn design notes into accessible interfaces", "Join weekly code reviews and share progress"],
  },
  {
    id: "ci-002", title: "Accounts & Audit Intern", company: "Malabar Community Bank", companyInitials: "MB", companyCategory: "Banking", location: "Mavoor Road, Kozhikode", mode: "On-site", stipend: "₹5,000 / month", duration: "8 weeks", eligibleDepartments: ["Commerce", "Business Administration", "Economics"], postedDaysAgo: 1, closingDays: 9, openings: 3, paid: true,
    description: "Get a guided introduction to branch accounting and audit preparation at a fictional community banking group serving the Malabar region.",
    skills: ["Excel", "Bookkeeping", "Attention to detail"], responsibilities: ["Organise non-sensitive sample vouchers", "Assist with reconciliation worksheets", "Prepare a short end-of-week learning note"],
  },
  {
    id: "ci-003", title: "Campus & City Reporter", company: "North Coast Chronicle", companyInitials: "NC", companyCategory: "Media", location: "Mananchira, Kozhikode", mode: "Hybrid", stipend: "₹6,000 / month", duration: "3 months", eligibleDepartments: ["Journalism", "English", "Malayalam", "Political Science"], postedDaysAgo: 3, closingDays: 18, openings: 2, paid: true,
    description: "Pitch and report student-life and neighbourhood stories with an editor's support. This sample newsroom values careful sourcing, clear writing, and local curiosity.",
    skills: ["Interviewing", "Writing", "Fact-checking", "Mobile photography"], responsibilities: ["Suggest story ideas rooted in Kozhikode", "Interview sources with consent", "Draft short digital stories and captions"],
  },
  {
    id: "ci-004", title: "Community Mental Health Research", company: "Nila Wellbeing Collective", companyInitials: "NW", companyCategory: "Health & NGO", location: "Kallai, Kozhikode", mode: "On-site", stipend: "Unpaid · travel covered", duration: "10 weeks", eligibleDepartments: ["Psychology", "Sociology"], postedDaysAgo: 4, closingDays: 22, openings: 2, paid: false,
    description: "Support a supervised, fictional community wellbeing project. Students will learn ethical research basics and will not provide clinical care or counselling.",
    skills: ["Listening", "Research ethics", "Note-taking"], responsibilities: ["Prepare consent-led session materials", "Help organise anonymised survey responses", "Attend weekly supervision and reflection"],
  },
  {
    id: "ci-005", title: "Local Markets Data Assistant", company: "Malabar Insight Studio", companyInitials: "MI", companyCategory: "Research", location: "Cyberpark, Kozhikode", mode: "Remote", stipend: "₹7,500 / month", duration: "12 weeks", eligibleDepartments: ["Economics", "Statistics", "Mathematics", "Commerce"], postedDaysAgo: 2, closingDays: 15, openings: 1, paid: true,
    description: "Help a small research team turn public market information into a clear, useful monthly brief for local founders.",
    skills: ["Excel", "Data cleaning", "Charts", "Research"], responsibilities: ["Collect and label public datasets", "Check spreadsheet formulas", "Summarise patterns in plain language"],
  },
  {
    id: "ci-006", title: "Malayalam Publishing Assistant", company: "Kadal Books", companyInitials: "KB", companyCategory: "Publishing", location: "Kozhikode Beach", mode: "Hybrid", stipend: "₹4,000 / month", duration: "6 weeks", eligibleDepartments: ["Malayalam", "English", "History"], postedDaysAgo: 5, closingDays: 7, openings: 1, paid: true,
    description: "See how a small independent publisher prepares manuscripts, event notes, and catalogue copy for readers across Kerala.",
    skills: ["Malayalam writing", "Proofreading", "Google Docs"], responsibilities: ["Proofread short Malayalam copy", "Help prepare author-event notes", "Maintain a simple publication checklist"],
  },
  {
    id: "ci-007", title: "Electronics Lab Intern", company: "Blue Lantern Instruments", companyInitials: "BL", companyCategory: "Electronics", location: "Nadakkavu, Kozhikode", mode: "On-site", stipend: "₹6,500 / month", duration: "3 months", eligibleDepartments: ["Electronics", "Physics", "Mathematics"], postedDaysAgo: 1, closingDays: 20, openings: 2, paid: true,
    description: "Learn safe bench practices and assist a fictional instrumentation team with prototype testing and documentation.",
    skills: ["Circuit basics", "Soldering", "Lab safety"], responsibilities: ["Set up supervised component tests", "Record readings in a shared log", "Help label and store lab materials"],
  },
  {
    id: "ci-008", title: "Biodiversity Field Assistant", company: "Kadalundi Learning Centre", companyInitials: "KL", companyCategory: "Education & NGO", location: "Kadalundi, Kozhikode", mode: "On-site", stipend: "Unpaid · meals provided", duration: "4 weeks", eligibleDepartments: ["Botany", "Zoology", "Other"], postedDaysAgo: 7, closingDays: 5, openings: 4, paid: false,
    description: "Join supervised learning walks and help create simple biodiversity materials for school groups. Field activities are planned around safety and local permissions.",
    skills: ["Observation", "Nature journaling", "Teamwork"], responsibilities: ["Prepare field kits", "Record observations with a supervisor", "Create one-page learning materials"],
  },
  {
    id: "ci-009", title: "Business Operations Intern", company: "Pepper Route Foods", companyInitials: "PR", companyCategory: "Food startup", location: "West Hill, Kozhikode", mode: "Hybrid", stipend: "₹7,000 / month", duration: "3 months", eligibleDepartments: ["Business Administration", "Commerce", "Economics"], postedDaysAgo: 3, closingDays: 14, openings: 2, paid: true,
    description: "Help a fictional local food brand improve day-to-day planning, customer feedback tracking, and vendor documentation.",
    skills: ["Spreadsheets", "Communication", "Planning"], responsibilities: ["Organise weekly operations trackers", "Summarise customer feedback themes", "Support vendor follow-ups with a mentor"],
  },
  {
    id: "ci-010", title: "Oral History Archive Intern", company: "Malabar Heritage Circle", companyInitials: "MH", companyCategory: "Culture & Education", location: "SM Street, Kozhikode", mode: "Hybrid", stipend: "₹3,500 / month", duration: "8 weeks", eligibleDepartments: ["History", "English", "Malayalam", "Sociology"], postedDaysAgo: 6, closingDays: 11, openings: 2, paid: true,
    description: "Support a community archive by organising interview notes and creating contextual descriptions for a learning collection.",
    skills: ["Archival research", "Writing", "Consent practices"], responsibilities: ["Catalogue approved interview records", "Draft short context notes", "Follow privacy and consent guidance"],
  },
  {
    id: "ci-011", title: "Junior QA & Testing Intern", company: "Coastline Labs", companyInitials: "CL", companyCategory: "Technology", location: "Cyberpark, Kozhikode", mode: "Hybrid", stipend: "₹6,000 / month", duration: "10 weeks", eligibleDepartments: ["Computer Science", "Mathematics", "Statistics"], postedDaysAgo: 4, closingDays: 16, openings: 1, paid: true, ownerId: "company-demo",
    description: "Learn practical software quality habits by testing a sample web product, writing clear bug reports, and working alongside developers.",
    skills: ["Testing", "Problem solving", "Clear writing"], responsibilities: ["Follow test scenarios", "Report reproducible issues", "Retest fixes and update notes"],
  },
  {
    id: "ci-012", title: "Public Policy Research Trainee", company: "Civic Lens Kerala", companyInitials: "CK", companyCategory: "Policy & Research", location: "Eranhipalam, Kozhikode", mode: "Remote", stipend: "₹5,500 / month", duration: "12 weeks", eligibleDepartments: ["Political Science", "Economics", "Sociology", "Statistics"], postedDaysAgo: 2, closingDays: 24, openings: 2, paid: true,
    description: "Assist a fictional policy-learning group with public-source research and accessible summaries of local civic topics.",
    skills: ["Desk research", "Citations", "Writing"], responsibilities: ["Find and cite public reports", "Compare policy summaries", "Prepare a short weekly brief"],
  },
  {
    id: "ci-013", title: "Chemistry Lab Documentation Intern", company: "Malabar BioWorks", companyInitials: "MB", companyCategory: "Life sciences", location: "Kozhikode Medical College", mode: "On-site", stipend: "₹8,500 / month", duration: "3 months", eligibleDepartments: ["Chemistry", "Botany", "Zoology"], postedDaysAgo: 5, closingDays: 19, openings: 1, paid: true,
    description: "Work under a lab supervisor to improve equipment records, inventory sheets, and safe-work documentation. No unsupervised lab activity is expected.",
    skills: ["Lab safety", "Documentation", "Excel"], responsibilities: ["Update equipment logs", "Organise safety sheets", "Help check inventory labels"],
  },
  {
    id: "ci-014", title: "Student Counselling Research Support", company: "Sahya Learning Foundation", companyInitials: "SL", companyCategory: "Education & NGO", location: "Kozhikode city", mode: "On-site", stipend: "Unpaid · certificate", duration: "6 weeks", eligibleDepartments: ["Psychology", "Sociology"], postedDaysAgo: 8, closingDays: 10, openings: 2, paid: false,
    description: "A supervised student-support research placement focused on resource mapping and wellbeing awareness, not counselling or diagnosis.",
    skills: ["Research", "Empathy", "Organisation"], responsibilities: ["Map publicly available student resources", "Help prepare awareness material", "Attend reflective supervision"],
  },
  {
    id: "ci-015", title: "Retail Banking Service Intern", company: "Malabar Community Bank", companyInitials: "MB", companyCategory: "Banking", location: "Thondayad, Kozhikode", mode: "On-site", stipend: "₹4,500 / month", duration: "8 weeks", eligibleDepartments: ["Commerce", "Economics", "Business Administration"], postedDaysAgo: 1, closingDays: 8, openings: 3, paid: true,
    description: "Observe customer-service operations and assist with non-confidential branch learning materials at a fictional regional bank.",
    skills: ["Communication", "Excel", "Customer service"], responsibilities: ["Prepare queue and service summaries", "Organise sample forms", "Learn basic banking workflows with staff"],
  },
  {
    id: "ci-016", title: "English Copywriting Intern", company: "North Coast Chronicle", companyInitials: "NC", companyCategory: "Media", location: "Mananchira, Kozhikode", mode: "Remote", stipend: "₹5,000 / month", duration: "6 weeks", eligibleDepartments: ["English", "Journalism", "Business Administration"], postedDaysAgo: 3, closingDays: 13, openings: 1, paid: true,
    description: "Write and edit short web copy with an editor, learning how to keep useful information clear, accurate, and easy to scan.",
    skills: ["Copywriting", "Editing", "SEO basics"], responsibilities: ["Draft short explainers", "Proofread listings and event notes", "Apply editorial feedback"],
  },
  {
    id: "ci-017", title: "Mathematics Learning Content Intern", company: "Sahya Learning Foundation", companyInitials: "SL", companyCategory: "Education & NGO", location: "Nadakkavu, Kozhikode", mode: "Hybrid", stipend: "₹4,000 / month", duration: "8 weeks", eligibleDepartments: ["Mathematics", "Physics", "Statistics", "Computer Science"], postedDaysAgo: 6, closingDays: 17, openings: 2, paid: true,
    description: "Create and review friendly practice materials for first-year learners with a subject mentor and educator feedback.",
    skills: ["Mathematics", "Explaining", "LaTeX basics"], responsibilities: ["Draft worked examples", "Check solutions carefully", "Revise content from learner feedback"],
  },
  {
    id: "ci-018", title: "Zoology Conservation Volunteer Intern", company: "Kadalundi Learning Centre", companyInitials: "KL", companyCategory: "Education & NGO", location: "Beypore, Kozhikode", mode: "On-site", stipend: "Unpaid · local travel covered", duration: "4 weeks", eligibleDepartments: ["Zoology", "Botany", "Other"], postedDaysAgo: 9, closingDays: 6, openings: 3, paid: false,
    description: "Assist with supervised conservation education and species-awareness activities. This is a learning placement and does not involve animal handling.",
    skills: ["Observation", "Public speaking", "Teamwork"], responsibilities: ["Help prepare visitor materials", "Support supervised awareness sessions", "Record attendance and feedback"],
  },
  {
    id: "ci-019", title: "People Operations Intern", company: "Pepper Route Foods", companyInitials: "PR", companyCategory: "Food startup", location: "West Hill, Kozhikode", mode: "Hybrid", stipend: "₹6,500 / month", duration: "3 months", eligibleDepartments: ["Business Administration", "Psychology", "Commerce"], postedDaysAgo: 2, closingDays: 21, openings: 1, paid: true,
    description: "Learn the basics of people operations by helping organise onboarding resources, team learning sessions, and anonymous pulse-check summaries.",
    skills: ["Communication", "Organisation", "Spreadsheets"], responsibilities: ["Update onboarding checklists", "Coordinate learning-session notes", "Handle shared information respectfully"],
  },
  {
    id: "ci-020", title: "Statistics & Survey Intern", company: "Malabar Insight Studio", companyInitials: "MI", companyCategory: "Research", location: "Cyberpark, Kozhikode", mode: "Hybrid", stipend: "₹7,000 / month", duration: "12 weeks", eligibleDepartments: ["Statistics", "Economics", "Mathematics", "Sociology"], postedDaysAgo: 4, closingDays: 25, openings: 2, paid: true,
    description: "Contribute to a supervised survey project by preparing clean datasets and simple summaries for a local learning report.",
    skills: ["Statistics", "Spreadsheets", "Survey design"], responsibilities: ["Check survey entries for completeness", "Create basic charts", "Document methods and limitations"],
  },
  {
    id: "ci-021", title: "Malayalam Audio Story Intern", company: "Kadal Books", companyInitials: "KB", companyCategory: "Publishing", location: "Kozhikode Beach", mode: "Hybrid", stipend: "₹4,500 / month", duration: "6 weeks", eligibleDepartments: ["Malayalam", "Journalism", "English"], postedDaysAgo: 3, closingDays: 16, openings: 1, paid: true,
    description: "Help plan short audio stories about books and local culture, from research notes through a supervised recording checklist.",
    skills: ["Malayalam", "Storytelling", "Audio editing"], responsibilities: ["Research episode subjects", "Prepare interview questions", "Edit short clips with guidance"],
  },
  {
    id: "ci-022", title: "Sustainable Tourism Research Intern", company: "Civic Lens Kerala", companyInitials: "CK", companyCategory: "Policy & Research", location: "Beypore, Kozhikode", mode: "On-site", stipend: "₹5,000 / month", duration: "10 weeks", eligibleDepartments: ["Economics", "History", "Sociology", "Business Administration"], postedDaysAgo: 6, closingDays: 12, openings: 2, paid: true,
    description: "Explore how visitor services and local livelihoods connect through public-source research and consent-led conversations.",
    skills: ["Research", "Interviewing", "Writing"], responsibilities: ["Review public tourism information", "Help plan respectful interviews", "Summarise findings for a learning brief"],
  },
  {
    id: "ci-023", title: "Computer Science Teaching Assistant", company: "Sahya Learning Foundation", companyInitials: "SL", companyCategory: "Education & NGO", location: "Kozhikode city", mode: "On-site", stipend: "₹5,500 / month", duration: "8 weeks", eligibleDepartments: ["Computer Science", "Electronics", "Mathematics"], postedDaysAgo: 1, closingDays: 14, openings: 2, paid: true,
    description: "Assist a mentor during beginner coding sessions and help students practise safe, thoughtful computing fundamentals.",
    skills: ["Python", "Communication", "Debugging"], responsibilities: ["Prepare beginner exercises", "Support small-group practice", "Share recurring learner questions with the mentor"],
  },
  {
    id: "ci-024", title: "Chemistry Learning Lab Assistant", company: "Blue Lantern Instruments", companyInitials: "BL", companyCategory: "Electronics", location: "Nadakkavu, Kozhikode", mode: "On-site", stipend: "₹6,000 / month", duration: "6 weeks", eligibleDepartments: ["Chemistry", "Physics", "Other"], postedDaysAgo: 5, closingDays: 9, openings: 1, paid: true,
    description: "Help a supervised science-learning team organise experiment cards and prepare safe, demonstration-ready classroom kits.",
    skills: ["Chemistry", "Lab safety", "Documentation"], responsibilities: ["Review experiment instructions", "Organise approved materials", "Help prepare classroom kits"],
  },
  {
    id: "ci-025", title: "Community Enterprise Researcher", company: "Pepper Route Foods", companyInitials: "PR", companyCategory: "Food startup", location: "Kozhikode city", mode: "Remote", stipend: "₹5,000 / month", duration: "10 weeks", eligibleDepartments: allDepartments.filter((item) => ["Commerce", "Economics", "Business Administration", "Journalism", "English", "Sociology", "Political Science"].includes(item)), postedDaysAgo: 2, closingDays: 18, openings: 2, paid: true,
    description: "Help document the small enterprises and ideas that make local neighbourhoods work, using public information and clearly attributed interviews.",
    skills: ["Research", "Writing", "Community engagement"], responsibilities: ["Build a simple enterprise directory", "Conduct consent-based short interviews", "Write a concise findings summary"],
  },
];

export const MOCK_USERS: AppUser[] = [
  {
    id: "student-demo", role: "student", name: "Amina Rahman", email: "amina@student.demo", department: "Computer Science", college: "Government Arts & Science College, Kozhikode", semester: "Semester 2", phone: "", headline: "FYUGP Computer Science student · curious builder", about: "Learning by making small things that solve real problems. Interested in accessible web products and local technology teams.", skills: ["HTML", "CSS", "Python"], projects: ["Campus Club Finder"],
  },
  {
    id: "company-demo", role: "company", name: "Coastline Labs", email: "team@coastlinelabs.demo", industry: "Technology", website: "https://coastlinelabs.example", location: "Cyberpark, Kozhikode", skills: [], projects: [],
  },
  {
    id: "admin-demo", role: "admin", name: "Platform Admin", email: "admin@calicutintern.demo", skills: [], projects: [],
  },
];

export const MOCK_APPLICATIONS: Application[] = [
  { id: "app-001", internshipId: "ci-001", userId: "student-demo", status: "Shortlisted", appliedDaysAgo: 4, coverNote: "I enjoy building clear interfaces and would love to learn from your product team." },
  { id: "app-002", internshipId: "ci-005", userId: "student-demo", status: "Applied", appliedDaysAgo: 2, coverNote: "I am interested in how local businesses use data to make decisions." },
  { id: "app-003", internshipId: "ci-011", userId: "student-demo", status: "Interview", appliedDaysAgo: 7, coverNote: "I like testing how products feel for first-time users." },
];

export const DEPARTMENT_OPTIONS: readonly Department[] = allDepartments;