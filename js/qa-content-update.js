import { getSeedPortfolioData } from './db-seed.js';

function updateItems(current = [], desired, legacyTitles = {}) {
  const updated = desired.map(item => {
    const previous = current.find(entry => entry.title === item.title)
      ?? current.find(entry => entry.title === legacyTitles[item.title]);
    return { ...previous, ...structuredClone(item) };
  });
  const replaced = new Set(desired.flatMap(item => [item.title, legacyTitles[item.title]]));
  return [...updated, ...current.filter(item => !replaced.has(item.title))];
}

// Apply only the new QA content, preserving unrelated owner edits and item IDs.
export function mergeQaContent(current) {
  const next = structuredClone(current);
  const seed = getSeedPortfolioData();
  for (const key of ['header', 'summary', 'experience', 'skills', 'projects', 'contact']) {
    if (!next[key]) next[key] = structuredClone(seed[key]);
  }
  const studio = seed.contact.socials.find(item => item.name === 'Fullstack QA Learning Studio');
  next.contact.socials ??= [];
  const previous = next.contact.socials.find(item =>
    item.name === studio.name || item.url?.replace(/\/$/, '') === studio.url.slice(0, -1)
  );
  if (previous) Object.assign(previous, studio);
  else next.contact.socials.unshift(studio);
  next.header.title = seed.header.title;
  next.header.tagline = seed.header.tagline;
  const retiredTags = new Set([
    'QA Leadership', 'Release Planning', 'API Automation',
    'AI-Driven QA', 'CI/CD Automation', 'QA Mentorship', 'Postman', 'JMeter',
  ]);
  next.header.heroTags = [...new Set([
    ...seed.header.heroTags,
    ...(next.header.heroTags ?? []).filter(tag => !retiredTags.has(tag)),
  ])];
  next.summary.overview = seed.summary.overview;
  next.summary.careerObjective = seed.summary.careerObjective;
  next.summary.coreExpertise = updateItems(next.summary.coreExpertise, seed.summary.coreExpertise, {
    'API Test Automation & CI/CD': 'API Automation & Reporting',
    'Test Strategy & Release Readiness': 'Requirements-to-Release Quality',
    'AI-Assisted QA & Business Analysis': 'AI Workflow Engineering for QA',
  });
  next.summary.leadership = updateItems(next.summary.leadership, seed.summary.leadership, {
    'Team Development': 'Hands-On QA Mentorship',
    'Delivery & Release Coordination': 'Cross-Functional Communication',
  });
  const jobs = next.experience.jobs ?? [];
  const jobIndex = jobs.findIndex(x => x.company === 'Silicon Stack' && /\bpresent\b/i.test(x.period));
  const lead = seed.experience.jobs.find(x => x.role === seed.header.title);
  if (jobIndex >= 0 && lead) {
    const [job] = jobs.splice(jobIndex, 1);
    job.role = lead.role;
    job.badge = lead.badge;
    job.description = lead.description;
    job.highlights = updateItems(job.highlights, lead.highlights, {
      'Team Development': 'Team Mentorship',
      'AI Framework Development': 'AI-Powered QA',
    });
    jobs.unshift(job);
  }
  next.skills.categories ||= [];
  const category = seed.skills.categories[0];
  if (!next.skills.categories.some(x => x.name === category.name)) next.skills.categories.unshift(category);
  const postman = next.skills.categories.find(x => x.name === 'Automation Tools')?.skills?.find(x => ['Postman Tool', 'Postman, Postman CLI & Newman'].includes(x.title));
  if (postman) Object.assign(postman, seed.skills.categories.find(x => x.name === 'Automation Tools').skills[0]);
  next.projects.items ||= [];
  // Keep project IDs, visibility, and status when updating existing case studies.
  for (const project of [...seed.projects.items.slice(0, 2)].reverse()) {
    const existing = next.projects.items.find(x => x.id === project.id || x.modalId === project.id);
    if (existing) {
      existing.image = project.image;
      existing.cardImage = project.cardImage;
      if (project.id === 'qa-ai-workflow') {
        for (const field of ['description', 'detailClient', 'detailRole', 'detailOverview', 'detailResponsibilities', 'detailResults']) {
          existing[field] = project[field];
        }
      }
      if (project.id === 'qa-api-automation') existing.description = project.description;
    } else next.projects.items.unshift(project);
  }
  const achievement = next.achievements?.items?.find(item =>
    ['Team Mentorship', 'QA Team Development'].includes(item.title)
  );
  if (achievement) {
    const teamDevelopment = seed.achievements.items.find(item => item.title === 'QA Team Development');
    for (const field of ['title', 'subtitle', 'description']) achievement[field] = teamDevelopment[field];
  }
  return next;
}

export async function applyQaContentUpdate() {
  const { readAllPortfolioDocs, writePortfolioDoc } = await import('./firebase-config.js');
  const current = await readAllPortfolioDocs();
  const { name } = getSeedPortfolioData().header;
  const currentName = current.header?.name?.trim();
  if (currentName && !isQaPortfolioOwner(current.header)) {
    throw new Error(`Activate the ${name} portfolio before applying this update.`);
  }
  const next = mergeQaContent(current);
  const results = [];
  for (const key of ['header', 'summary', 'experience', 'skills', 'projects', 'achievements', 'contact']) {
    if (JSON.stringify(current[key]) === JSON.stringify(next[key])) continue;
    const result = await writePortfolioDoc(key, next[key]);
    results.push({ section: key, synced: result.synced });
  }
  console.table(results);
  return results;
}

export function isQaPortfolioOwner(header) {
  const { name, email } = getSeedPortfolioData().header;
  const currentName = header?.name?.trim();
  return currentName === name || (currentName === 'Phat Tran' && header.email === email);
}
