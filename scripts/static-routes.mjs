import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { metadata, profile, projects, projectTitle, sections } from '../src/data/data.js';

const dist = resolve('dist');
const template = await readFile(resolve(dist, 'index.html'), 'utf8');
const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const withMetadata = (title, description) => template
  .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
  .replace(/(<meta name="description" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(description))
  .replace(/(<meta property="og:title" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(title))
  .replace(/(<meta property="og:description" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(description));

const pages = [
  ...sections.map((section) => [section.id, section.title, section.intro]),
  ...projects.map((project) => [`projects/${project.slug}`, projectTitle(project), project.intro]),
];

await Promise.all([
  writeFile(resolve(dist, 'index.html'), withMetadata(metadata.home.title, metadata.home.description)),
  writeFile(resolve(dist, '404.html'), withMetadata(metadata.missing.title, metadata.missing.description)),
  ...pages.map(async ([path, title, description]) => {
    const directory = resolve(dist, path);
    await mkdir(directory, { recursive: true });
    const html = withMetadata(`${title} | ${profile.name}`, description);
    await writeFile(resolve(directory, 'index.html'), html);
  }),
]);
