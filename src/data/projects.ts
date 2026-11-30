// Daftar project Farisa. Isi tiap project sesingkat mungkin.
// Screenshot disimpan di src/content/projects/<slug>/, lalu di-import di bawah.
// Bagian yang tidak diisi (process, features, result, screenshots) otomatis tidak tampil.
// Urutan di daftar ini = urutan tampil: project yang paling baru dibuat di paling atas.
import type { Project } from './types';
import portalHero from '../content/projects/portal-management-agency/1 Hero portal management.jpeg';
import portalTalentApply from '../content/projects/portal-management-agency/2 Talent Apply portal management.jpeg';
import portalAdmin from '../content/projects/portal-management-agency/3 Admin site portal management.jpeg';
import sonoHome from '../content/projects/compro-desa-sono/1 landing page web sono.jpeg';
import sonoAbout from '../content/projects/compro-desa-sono/2 about sono web sono.jpeg';
import sonoStructure from '../content/projects/compro-desa-sono/3 struktur organisasi web sono.jpeg';
import sonoNews from '../content/projects/compro-desa-sono/4 informasi reportase web sono.jpeg';
import sonoTransparency from '../content/projects/compro-desa-sono/5 transparansi web sono.jpeg';
import pgnLogin from '../content/projects/pgn-ams-vms/1 Login AMS VMS PGN.jpeg';
import pgnDashboard from '../content/projects/pgn-ams-vms/2 Dashboard AMS VMS PGN.jpeg';
import pgnDcafForm from '../content/projects/pgn-ams-vms/3 Form DCAF.jpeg';

export const projects: Project[] = [
  {
    slug: 'portal-management-agency',
    title: 'Portal Management Agency',
    year: 2026,
    category: 'Undergraduate Thesis',
    summary: 'A web portal for a modeling agency in Semarang to manage talents, classes, clients, and its company profile in one place.',
    description: [
      'Portal Management is a modeling and talent agency in Semarang that recruits talents, runs modelling classes, and handles client collaborations.',
      'Before this project, all of that was done by hand and spread across chats, spreadsheets, and social media DMs. Nothing was in one place, so the team had a hard time tracking talents, class registrations, and client requests, and the agency looked less professional without a proper website.',
      'For my thesis, I designed and built one portal that combines a public company profile, a talent area for applications and classes, and an admin dashboard for the team.',
    ],
    role: 'System Analyst & Full-stack Developer',
    work: 'Solo, end to end',
    myPart: 'I handled the full cycle, from requirements and system modeling to UI, development, database, and testing.',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'MySQL', 'ICONIX Process', 'UML'],
    techUse: {
      'Next.js': 'Pages, routing, and server logic.',
      React: 'Interactive interface components.',
      TypeScript: 'Typed code across the app.',
      'Tailwind CSS': 'Styling and responsive layouts.',
      Prisma: 'Database access and migrations.',
      MySQL: 'Talent, class, and client data.',
      'ICONIX Process': 'From use cases to class design.',
      UML: 'Use case, sequence, and class diagrams.',
    },
    process: [
      { title: 'Requirements', text: 'Observed the agency and interviewed its team.' },
      { title: 'System modeling', text: 'Mapped the system with the ICONIX Process.' },
      { title: 'Development', text: 'Built the UI, frontend, backend, and database.' },
      { title: 'Testing', text: 'Verified the features with black-box testing.' },
    ],
    features: [
      { title: 'Public site', text: 'Company profile, talent catalog, project gallery, and client inquiries.' },
      { title: 'Talent area', text: 'Applications, class registration, status history, and certificates.' },
      { title: 'Admin dashboard', text: 'Applications, classes, inquiries, talents, accounts, and site content.' },
      { title: 'Secure accounts', text: 'Role-based access, hashed passwords, and email password reset.' },
    ],
    result: "A working web app that centralizes the agency's talent, class, and client processes, with all 60 black-box test cases passed.",
    thumbnail: portalHero,
    screenshots: [
      { image: portalHero, caption: "Public landing page with the agency's profile and main services" },
      { image: portalTalentApply, caption: 'Modelling class registration form in the talent area' },
      { image: portalAdmin, caption: 'Admin overview with registrations, inquiries, and notifications' },
    ],
    links: {
      github: 'https://github.com/FarisahGhassani/TUGAS-AKHIR---Portal-Management',
    },
    demoNote: 'Not deployed yet. It still runs on localhost.',
    featured: true,
  },
  {
    slug: 'compro-desa-sono',
    title: 'Website Profile Desa Sono',
    year: 2026,
    category: 'KKN',
    summary: 'The official website of Desa Sono, where residents find village information, news and public documents.',
    description: [
      'Desa Sono is a village in Mondokan, Sragen Regency, with several hamlets and almost 3,000 residents.',
      'Residents need one trusted place to find information about their village and how it spends its budget. Without a website, people had to visit the village office to get it, and village news and activities were hard to follow.',
      'During my KKN program, I built the official village website. It puts the village profile, news, gallery and APBDes budget documents online, and comes with an admin panel so village staff can keep it up to date themselves.',
    ],
    role: 'Full-stack Developer',
    work: 'Website and admin panel',
    myPart: 'I built the public pages, the admin panel the village staff use to update content, and a user manual for visitors.',
    techStack: ['Laravel', 'PHP', 'Blade', 'SQLite'],
    techUse: {
      Laravel: "The site's routing, pages, admin login and content management.",
      PHP: 'Server-side logic behind the public pages and the admin panel.',
      Blade: 'Templates for the public pages and the admin dashboard.',
      SQLite: 'A single-file database for the gallery, documents and village staff data.',
    },
    process: [
      { title: 'Public pages', text: 'Built the home, map, gallery and transparency pages with Laravel and Blade.' },
      { title: 'Admin panel', text: 'Added a login-protected dashboard where village staff manage the gallery, budget documents, regulations and staff list.' },
      { title: 'Mobile layout', text: 'Adjusted the layouts so every page reads well on a phone.' },
      { title: 'User manual', text: 'Wrote a manual that explains each page and menu for residents.' },
    ],
    features: [
      { title: 'Village profile', text: 'History, vision and mission, and the village government structure on the home page.' },
      { title: 'Budget transparency', text: 'APBDes budget documents and village regulations that residents can view and download.' },
      { title: 'Village gallery', text: 'Photos grouped into village activities, local businesses (UMKM) and oral traditions.' },
      { title: 'Interactive map', text: "An embedded Google Map with the village's administrative information." },
      { title: 'Admin panel', text: 'Village staff update the content themselves, without touching the code.' },
    ],
    thumbnail: sonoHome,
    screenshots: [
      { image: sonoHome, caption: 'Home page with the village welcome and map' },
      { image: sonoAbout, caption: 'Village history and population data' },
      { image: sonoStructure, caption: 'Village government structure' },
      { image: sonoNews, caption: 'Village news and activity reports' },
      { image: sonoTransparency, caption: 'Transparency page for APBDes budget and village regulations' },
    ],
    links: {
      github: 'https://github.com/FarisahGhassani/Web-DesaSono',
    },
    featured: true,
  },
  {
    slug: 'pgn-ams-vms',
    title: 'Asset & Visitor Management System',
    year: 2025,
    category: 'Internship at PGNCOM',
    summary: "A web system for PGNCOM's IT infrastructure assets (AMS) and data center visits (VMS) in one place.",
    description: [
      'PGNCOM manages IT infrastructure, including thousands of network assets across multiple branches and a data center that staff and partners need to visit.',
      'Asset records and visit requests were handled with Excel files and paper forms. Data was easy to lose or enter wrongly, hard to share between teams, and difficult to trace when someone needed to know where a device was or who had visited the data center.',
      'During my internship, our team of three built two connected web systems: AMS for asset records, and VMS for data center visit requests with DCAF and NDA documents.',
    ],
    role: 'Web Developer Intern',
    work: 'Team of three, three months',
    myPart: 'I helped build the web app, planned the timeline, and divided tasks across the team.',
    techStack: ['Laravel', 'Bootstrap', 'MySQL', 'SDLC (Waterfall)'],
    techUse: {
      Laravel: 'MVC structure, routing, and role-based access.',
      Bootstrap: 'Responsive dashboard and forms.',
      MySQL: 'Asset, rack, site, and visit records.',
      'SDLC (Waterfall)': 'Clear requirements, built step by step within a fixed timeline.',
    },
    process: [
      { title: 'Requirements', text: 'Gathered needs with users from the related division.' },
      { title: 'Design', text: 'Designed the database, flows, and screens.' },
      { title: 'Build', text: 'Developed the AMS and VMS modules in Laravel.' },
      { title: 'Testing', text: 'Checked every feature with black-box testing.' },
      { title: 'Handover', text: 'Documented the system and presented it to stakeholders.' },
    ],
    features: [
      { title: 'Asset dashboard', text: 'Counts and quick access for regions, POP, POC, devices, facilities, measuring tools, and networks.' },
      { title: 'Rack view', text: '42U rack layout per site, showing where each device sits.' },
      { title: 'Asset history', text: 'Placements, moves, maintenance, and status changes are all logged.' },
      { title: 'Visit requests', text: 'Internal and external users request data center visits with DCAF and NDA documents.' },
      { title: 'Role-based access', text: 'Admins, asset operators, and internal and external users each see only their own tasks.' },
    ],
    result: 'Asset and visit records moved from Excel and paper into one web system, with every feature checked through black-box testing.',
    thumbnail: pgnLogin,
    screenshots: [
      { image: pgnLogin, caption: 'Login page for AMS and VMS users' },
      { image: pgnDashboard, caption: 'AMS dashboard with asset counts per category' },
      { image: pgnDcafForm, caption: 'DCAF form for requesting a data center visit' },
    ],
    links: {},
    demoNote: 'Not deployed yet. This internal system still runs on localhost.',
    featured: true,
  },
];
