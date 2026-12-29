// One place for Himanshou Mehtta's public profiles and credentials, used by the founder page and
// the site-wide structured data, so every page tells search engines the same thing.
// Only add a profile that is his own account, and only a credential he holds.

export const FOUNDER_URL = 'https://www.naksh369.com/himanshou-mehtta';

const LINKEDIN = 'https://www.linkedin.com/in/himanshou-m-165b7a5';

export const FOUNDER = {
  profiles: [
    ['LinkedIn: Himanshou Mehtta', LINKEDIN],
    ['YouTube: Himanshou Mehtta (@HimanshouMehtta-y5r)', 'https://www.youtube.com/@HimanshouMehtta-y5r'],
    ['Instagram: @hims_mehta', 'https://www.instagram.com/hims_mehta'],
    ['X: @himanshouMehtta', 'https://x.com/himanshouMehtta'],
  ] as [string, string][],
  get sameAs() { return this.profiles.map(([, href]) => href); },
  credentials: [
    'Student of Vedic Astrology: second-year Jyotirvid course, Jyotisha Bharati',
    'AI for Future Leaders, Indian School of Business',
    'MBA (PGDBM) in Digital Business',
    'CISM, ISACA',
    'PMP, Project Management Institute',
    'AWS Certified Security – Specialty and AWS Solutions Architect',
    'Agentic AI and automation, and n8n workflow automation; student of the Future Agents programme',
  ],
};
