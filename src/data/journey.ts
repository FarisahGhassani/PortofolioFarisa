// Perjalanan Farisa: pengalaman, organisasi, pendidikan, sertifikat.
// Di jendela Journey, item dikelompokkan per type. Dalam satu type, urutkan dari yang terbaru.
import type { JourneyItem } from './types';

export const journey: JourneyItem[] = [
  // ---------- Experience ----------
  {
    id: 'pgncom',
    type: 'experience',
    title: 'Web Developer Intern',
    place: 'PGNCOM, Operation and Service Management Division, West Jakarta',
    period: 'Jan 2025 - Mar 2025',
    points: [
      'Built a centralized system to replace Excel-based tracking of 2,000+ network assets and visitor data across regional offices.',
      'Developed the app in a three-person team using Laravel, Bootstrap, and Blade templates, covering the full SDLC from design to testing.',
      'Helped plan the timeline and split tasks to deliver the project in three months, ending with a presentation to stakeholders.',
    ],
  },

  // ---------- Organization & Leadership ----------
  {
    id: 'hmif',
    type: 'organization',
    title: 'Research and Development Staff',
    place: 'Himpunan Mahasiswa Informatika (HMIF), Universitas Diponegoro',
    period: 'Feb 2024 - Feb 2025',
    points: [
      'Evaluated events across the 5 divisions under my oversight by interviewing both committees and participants, then turned the findings into recommendations for future events.',
      'Assessed organizational performance and work programs to help align strategies across divisions and support internal policy decisions.',
      "Supported the development of HMIF's organizational structure and internal management processes, including periodic evaluations and general assemblies.",
      'Served as "Saliti" for one division, supervising its programs and joining its events as part of the team, such as MC or coordinator.',
    ],
  },
  // KKN masuk sini karena bukan pengalaman kerja profesional
  {
    id: 'kkn',
    type: 'organization',
    name: 'KKN Sono Village',
    title: 'Community Service Program (KKN), Vice Village Coordinator',
    place: 'Sono Village, Sragen Regency',
    period: '2026',
    points: [
      'Helped the village coordinator manage schedules and monitor the team\'s work programs.',
      'Acted as a link between the KKN team, village officials, and residents.',
      'Built a company profile website for the village as an individual work program.',
    ],
  },

  // ---------- Education ----------
  {
    id: 'undip',
    type: 'education',
    title: "Bachelor's Degree in Informatics, GPA 3.29/4.00",
    place: 'Universitas Diponegoro, Semarang',
    period: 'Aug 2022 - Sep 2026',
    points: [
      'Undergraduate thesis: Design and Development of a Web-Based Application for Modelling and Talent Agency at Portal Management Using the ICONIX Process Method.',
      'Relevant coursework: Software Engineering, Business Intelligence, Project Management, Database Management, Information Systems.',
    ],
  },

  // ---------- Certifications ----------
  {
    id: 'cert-dts-webdev',
    type: 'certificate',
    title: 'Intermediate Assistant Web Developer',
    place: 'Digital Talent Academy, Komdigi',
    period: '2026',
    points: [],
  },
  {
    id: 'cert-ept',
    type: 'certificate',
    title: 'English Proficiency Test (TOEFL equivalent: 617)',
    place: 'Service English Unit, Universitas Diponegoro',
    period: '2026',
    points: [],
  },
  {
    id: 'cert-gcp-network',
    type: 'certificate',
    title: 'Build a Secure Google Cloud Network (Skill Badge)',
    place: 'Google Cloud',
    period: '2025',
    points: [],
  },
  {
    id: 'cert-gcp-appdev',
    type: 'certificate',
    title: 'Set Up an App Dev Environment on Google Cloud (Skill Badge)',
    place: 'Google Cloud',
    period: '2025',
    points: [],
  },
  {
    id: 'cert-alibaba',
    type: 'certificate',
    title: 'Alibaba Cloud Certified Associate, Cloud Computing',
    place: 'Alibaba Cloud',
    period: '2024',
    points: [],
  },
  {
    id: 'cert-oracle-sql',
    type: 'certificate',
    title: 'Database Programming with SQL',
    place: 'Oracle Academy',
    period: '2024',
    points: [],
  },
];
