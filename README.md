# Calicut Intern Connect

Build the frontend for "Calicut Intern", an internship discovery and application platform for FYUGP (Four Year Undergraduate Programme) students in Calicut, Kerala. Tagline: "Find your first internship in Calicut".

## TECH
- Next.js 14+ (App Router) + TypeScript
- Tailwind CSS + shadcn/ui + Lucide icons
- Frontend only, with local mock data in /src/data and a service layer in /src/services/api.ts (async functions returning mock data) so a real backend can replace it later
- State: React Context for mock auth, saved internships and applications, persisted in localStorage
- Forms: react-hook-form + zod
- Charts (admin): recharts
- Use Server Components for static pages and Client Components only where interactivity is needed
- Use next/image, next/font (Inter), and per-page metadata for SEO

## DESIGN
- LinkedIn-inspired: primary blue #0A66C2, white rounded cards on light grey (#F3F2EF), sticky top navbar with search
- Mobile-first and fully responsive. Desktop layout: left profile card, center feed, right suggestions
- Loading skeletons (loading.tsx), empty states, toast notifications, error boundaries (error.tsx), custom not-found.tsx

## CORE FEATURE: DEPARTMENT-BASED INTERNSHIPS
- Student selects a department at signup and can change it in profile
- Departments: Computer Science, Commerce, Economics, English, Malayalam, Mathematics, Physics, Chemistry, Botany, Zoology, Psychology, Sociology, History, Political Science, Journalism, Business Administration, Statistics, Electronics, Other
- Each internship has one or more eligible departments
- Home feed and search results default to the student's department
- Department dropdown on the search page switches department or "All"
- Search (navbar + search page) covers title, company, skills, location, always respecting the selected department
- Sync filters to URL search params (?q=&department=&location=&mode=&paid=&duration=&page=) so results are shareable and SSR-friendly

## ROUTES (App Router)
- / : landing page (hero with search + department dropdown, featured internships, how it works, department chips, footer)
- /login, /signup : role toggle (Student / Company). Student: name, email, password, college, department, semester, phone. Company: name, email, password, industry, website, location
- /feed : student home (left profile card with completion bar, center internship feed, right "Recommended for your department" + "Closing soon")
- /internships : search results with filters sidebar (location, mode, paid/unpaid, duration), sort, count, pagination
- /internships/[id] : detail page (company, stipend, duration, mode, openings, deadline, department badges, description, skills, responsibilities, Apply, Save, similar internships) with generateMetadata
- Apply modal: resume upload (UI only) + cover note
- /profile : photo, headline, about, education, skills tag input, projects, resume, edit mode
- /applications : status filters + progress tracker (Applied, Shortlisted, Interview, Selected, Rejected)
- /saved : saved internships
- Notifications dropdown in navbar with unread badge
- /company/dashboard : stats cards, postings list with edit/close/delete
- /company/post : post internship form (title, description, eligible departments multi-select, skills, stipend, duration, location, mode, openings, deadline)
- /company/internships/[id]/applicants : applicants table, profile preview drawer, status change dropdown
- /admin : tabs for pending companies, pending internships, users, analytics cards + chart

## ROLE-BASED ACCESS
Use middleware.ts with a mock auth cookie to protect /feed, /profile, /applications, /saved (student), /company/* (company), /admin (admin). Redirect to /login when unauthorized.

## INTERNSHIP CARD
Company logo, title, company, location, mode badge, stipend, duration, department tags, posted date ("2 days ago"), Save icon, Apply button.

## MOCK DATA
25 realistic internships across departments with Calicut-based companies (IT firms, banks, media houses, hospitals, NGOs, colleges, startups), plus mock students, companies and applications.

## STRUCTURE
src/app, src/components (ui, layout, internship, profile, company, admin), src/data, src/services, src/context, src/lib, src/types.

## DELIVERABLES
Complete, runnable code with no placeholders or "coming soon" sections. Include README with setup steps (npm install, npm run dev) and a .env.example.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/6fb340ca-024a-454a-8aaf-88a5bb8b842e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
