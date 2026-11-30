// Profil Farisa — diambil dari CV (public/resume/farisah-ghassani-hasyyati-resume.pdf).
// Foto (semua latar transparan, dibuat dari profile-photo.png):
//   profile-headshot.png → persegi kepala–bahu
//   profile-halfbody.png → setengah badan
//   profile-formal-card.jpg → foto formal (dipotong dari profile-formal.png), untuk kartu ID lanyard
//   profile-formal-cutout.png → foto formal tanpa latar + garis putih, untuk Quick View
import type { Profile } from './types';
import profileFormal from '../assets/profile/profile-formal-card.jpg';
import profileFormalCutout from '../assets/profile/profile-formal-cutout.png';
import profileHalfBody from '../assets/profile/profile-halfbody.png';
import profileHeadshot from '../assets/profile/profile-headshot.png';

export const profile: Profile = {
  fullName: 'Farisah Ghassani Hasyyati',
  nickname: 'Farisa',
  role: 'Web Developer & System Analyst',
  currentStatus: 'Informatics Graduate',
  tagline: 'I find what slows a business down, then build the software that fixes it.',
  // Ringkasan profesional, sama dengan bagian atas CV
  summary:
    "I'm an Informatics graduate from Diponegoro University with a focus on Information Systems and Software Engineering. I have experience in end-to-end web application development, from system design with UML and UI design in Figma to development with Laravel and Next.js, database management, and testing. I'm skilled in analyzing user needs, mapping business processes, and documenting system requirements, with knowledge of project management and IT governance using the COBIT 2019 framework. I'm eager to grow in business analysis and project management, helping connect business needs with technology.",
  shortBio:
    'Informatics graduate from Universitas Diponegoro. I enjoy looking at how a business runs, spotting what slows it down, and building software that makes it work better.',
  whyIT:
    "My interest in IT started from seeing how it shapes almost every field and kind of work. The more I learned, the more I enjoyed looking at how a business runs, spotting what slows it down, and using what I know about software to make it work better.",
  lookingFor:
    "I'm open to internships as a place to learn, and also very open to full-time roles in business analysis, project management, IT governance, or web development. I'm especially interested in tech, FMCG, and finance, but I'm open to any industry.",
  availability: 'Graduated in September 2026, available to start immediately.',
  howIWork: 'Understand the problem first, then build the solution.',
  motto: "There's always better.",
  mottoLine: 'You will find better, be better, and just let go & let God.',
  outsideWork:
    "I unwind by crafting, cooking, and going out to take photos. They're my way to slow down and recharge.",
  targetRoles: ['Business Analysis', 'Project Management', 'IT Governance', 'Web Development'],
  targetIndustries: ['Tech', 'FMCG', 'Finance'],
  hobbies: ['Crafting', 'Cooking', 'Photography'],
  location: 'Bekasi City, West Java',
  email: 'ghasanifarisah01@gmail.com',
  photo: profileHeadshot,
  halfBodyPhoto: profileHalfBody,
  formalPhoto: profileFormal,
  formalCutoutPhoto: profileFormalCutout,
  resumeUrl: '/resume/farisah-ghassani-hasyyati-resume.pdf',
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/farisah-ghassani-bb4261368' },
    { label: 'GitHub', url: 'https://github.com/FarisahGhassani' },
    { label: 'Instagram', url: 'https://www.instagram.com/ghasanifarisah' },
  ],
};
