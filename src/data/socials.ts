export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  handle: string;
  url: string;
}

export const socials: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@1234vishalkumar',
    url: 'https://github.com/1234vishalkumar',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'vishal-kumar-029345324',
    url: 'https://www.linkedin.com/in/vishal-kumar-029345324',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'vk3785940@gmail.com',
    url: 'mailto:vk3785940@gmail.com',
  },
];

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const;
