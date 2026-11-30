// Bidang keahlian Farisa. Ditulis dengan sudut pandang "I" supaya terdengar natural.
//   tools   = aplikasi yang dipakai (tampil dengan logo, daftar logo di tool-logos.ts)
//   methods = metode / framework kerja (bukan aplikasi, tampil tanpa logo)
import type { Language, SoftSkill, Specialization } from './types';

export const specializations: Specialization[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    description:
      "I've built web apps with Laravel and Bootstrap, and with Next.js and MySQL. Most of the time I handle the database, backend, and interface myself.",
    tools: ['Laravel', 'Next.js', 'MySQL', 'Bootstrap'],
    methods: [],
  },
  {
    id: 'system-analysis',
    title: 'System Analysis & Design',
    description:
      'Before coding, I usually map out the process in Bizagi Modeler and draw UML diagrams in draw.io. For one project I followed the ICONIX Process, and I design the screens in Figma first.',
    tools: ['Bizagi Modeler', 'draw.io', 'Figma'],
    methods: ['UML', 'ICONIX Process'],
  },
  {
    id: 'testing',
    title: 'Testing',
    description:
      "I've used black box testing to check features from the user's side. I've also tried Katalon for automated testing and Postman for testing APIs at a basic level, and explored white box testing in a course project.",
    tools: ['Katalon', 'Postman'],
    methods: ['Black Box Testing', 'White Box Testing'],
  },
  {
    id: 'project-management',
    title: 'Project Management',
    description:
      "In team projects, I've helped plan the timeline and split tasks following the Waterfall model. In another project, we used Trello to keep track of who was doing what.",
    tools: ['Trello'],
    methods: ['SDLC (Waterfall)', 'Agile'],
  },
  {
    id: 'it-governance',
    title: 'IT Governance',
    description: 'In a course project, I used COBIT 2019 to assess how well IT processes were running and suggest improvements.',
    tools: [],
    methods: ['COBIT 2019'],
  },
];

/** Soft skills, masing-masing dengan bukti nyata singkat. */
export const softSkills: SoftSkill[] = [
  {
    title: 'Teamwork',
    proof: 'Built an asset and visitor management system at PGNCOM in a three-person team, from design to the final presentation to stakeholders.',
  },
  {
    title: 'Time Management',
    proof: 'Helped plan the timeline and split tasks so the team could finish the project in three months.',
  },
  {
    title: 'Adaptability',
    proof: 'Worked across different stacks and methods, from Laravel at PGNCOM to Next.js and the ICONIX Process in my thesis.',
  },
  {
    title: 'Analytical Thinking',
    proof: 'Analyzed user needs and mapped business processes before designing a system, as in my thesis and the PGNCOM project.',
  },
  {
    title: 'Problem Solving',
    proof: 'Turned 2,000+ asset records scattered in Excel into a centralized system.',
  },
  {
    title: 'Attention to Detail',
    proof: 'Reviewed how HMIF events were planned, run, and what they achieved to find what needed improvement.',
  },
];

export const languages: Language[] = [
  { name: 'Indonesian', level: 'Native' },
  { name: 'English', level: 'Intermediate (EPT score 78, TOEFL equivalent 617)' },
];
