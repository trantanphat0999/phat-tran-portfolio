import { cachedPublicProfile } from '../local-portfolio-cache.js';
import { landingContent, publicLink, sharedContact, socialKey } from '../public-profile.js';
import { profilePhotoAssets } from '../portfolio-media.js';

const find = selector => document.querySelector(selector);
let {header, contact} = cachedPublicProfile();
let source = 'cache';

function render() {
  if (!header) return;
  const content = landingContent(header);
  const info = sharedContact(header, contact);
  document.title = [header.name, header.title].filter(Boolean).join(' — ');
  find('meta[property="og:title"]').content = document.title;
  find('meta[property="og:description"]').content = find('meta[name="description"]').content = content.bio;
  find('h1').firstChild.textContent = header.name;
  find('.role').textContent = header.title;
  find('.bio').textContent = content.bio;
  find('.bio').hidden = !content.bio;
  const status = find('.availability');
  status.textContent = header.availability || '';
  status.hidden = header.openToWork === false || !header.availability;
  const photo = find('.portrait img');
  const {src} = profilePhotoAssets(header.profilePhoto ?? header.avatar);
  photo.alt = find('.mark').alt = header.name;
  if (src) photo.src = src;
  else photo.removeAttribute('src');
  photo.hidden = !src;
  find('.portrait').classList.toggle('no-photo', !src);
  find('meta[property="og:image"]').content = src.startsWith('data:') ? '' : src;
  find('.location span').textContent = info.location;
  find('.location').hidden = !info.location;
  find('.touch').hidden = !info.email;
  find('.touch').href = 'mailto:' + info.email;
  find('.touch span').textContent = content.contactButton;
  find('.primary span').textContent = content.portfolioButton;
  find('#export-btn span').textContent = content.cvButton;

  const years = String(header.experience || '').match(/^\s*(\d+(?:[.,]\d+)?\+?)/)?.[1];
  const metrics = [[years, content.experienceLabel], [content.team, content.teamLabel],
    [content.projects, content.projectsLabel]];
  const impact = find('.impact');
  impact.replaceChildren();
  for (const [value,label] of metrics) {
    if (!value || !label) continue;
    const group = document.createElement('div');
    const term = document.createElement('dt'), number = document.createElement('dd');
    term.textContent = label;
    number.textContent = value;
    group.append(term,number);
    impact.append(group);
  }
  impact.hidden = !impact.childElementCount;
  const nav = find('footer nav');
  nav.replaceChildren();
  const links = [['LinkedIn',header.linkedin],['GitHub',header.github]];
  for (const item of info.socials) {
    if (!socialKey(item) && item.landingLabel) links.push([item.landingLabel,item.url]);
  }
  for (const [name,url] of links) {
    if (!publicLink(url)) continue;
    const link = document.createElement('a');
    link.textContent = name;
    link.href = publicLink(url);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    nav.append(link);
  }
  document.documentElement.dataset.profileSource = source;
}

render();
import('../firebase-config.js').then(api => {
  api.watchPublicProfile((key, data) => {
    if (key === 'header') { header = data; source = 'firebase'; }
    else contact = data;
    render();
  });
}).catch(error => console.warn('Using static landing page', error));
