import { safeUrl } from './admin/data-model.js';

export const initialLanding = {
  bio: 'I lead QA teams, plan releases and build AI tools that help engineers catch defects earlier.',
  experienceLabel: 'Years in QA', team: '10+', teamLabel: 'QA engineers led',
  projects: '15+', projectsLabel: 'Products & projects',
  portfolioButton: 'View Portfolio', contactButton: 'Get in touch', cvButton: 'Download CV'
};

export function landingContent(header) {
  const data = header.landing || {};
  return {
    bio: data.bio ?? header.tagline ?? '',
    experienceLabel: data.experienceLabel ?? 'Years of experience',
    team: data.team ?? '', teamLabel: data.teamLabel ?? '',
    projects: data.projects ?? '', projectsLabel: data.projectsLabel ?? '',
    ...Object.fromEntries(['portfolioButton','contactButton','cvButton'].map(key =>
      [key, data[key]?.trim() || initialLanding[key]]))
  };
}

export function socialKey(social) {
  const name = social.name?.trim().toLowerCase();
  return ['linkedin','github'].includes(name) ? name : '';
}

export function publicLink(url) {
  return /^https?:/i.test(safeUrl(url)) ? safeUrl(url) : '';
}

export function sharedContact(header = {}, contact = {}) {
  const result = {...contact};
  for (const key of ['email','phone','location']) result[key] = header[key] ?? contact[key] ?? '';
  result.socials = (contact.socials || []).map(item => {
    const key = socialKey(item);
    return key ? {...item,url:publicLink(header[key] ?? item.url)} : item;
  }).filter(item => !socialKey(item) || item.url);
  return result;
}
