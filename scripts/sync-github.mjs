import { readFile, writeFile } from 'node:fs/promises';

const OWNER = 'Yegor10';
const HIDDEN = new Set(['Yegor10', 'PortFolioWeb3', 'Portfolio', 'Disnake']);
const FALLBACK_IMAGE = '/images/projects/default.webp';
const root = new URL('../', import.meta.url);

const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-sync' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function api(path) {
  const response = await fetch(`https://api.github.com${path}`, { headers });
  if (!response.ok) throw new Error(`GitHub API ${path} returned ${response.status}`);
  return response.json();
}

async function countSlashCommands() {
  const files = await api(`/repos/${OWNER}/Lispeed/contents/bot/cogs`);
  const sources = await Promise.all(
    files
      .filter((file) => file.name.endsWith('.py'))
      .map(async (file) => {
        const response = await fetch(file.download_url);
        if (!response.ok) throw new Error(`Could not read ${file.name}`);
        return response.text();
      }),
  );
  return sources.join('\n').match(/^[ \t]*@commands\.slash_command/gm)?.length ?? 0;
}

const profile = await api(`/users/${OWNER}`);
const repos = (await api(`/users/${OWNER}/repos?per_page=100&sort=pushed`)).filter((repo) => !repo.private);
const byName = new Map(repos.map((repo) => [repo.name, repo]));
const curated = JSON.parse(await readFile(new URL('scripts/curated.json', root), 'utf8'));
const curatedRepos = new Set(curated.map((entry) => entry.repo));

function liveUrlFor(repo) {
  if (repo.homepage) return repo.homepage;
  return repo.has_pages ? `https://${OWNER.toLowerCase()}.github.io/${repo.name}/` : null;
}

const known = curated
  .filter((entry) => !entry.repo || byName.has(entry.repo))
  .map((entry) => {
    const repo = byName.get(entry.repo);
    return {
      id: entry.id,
      title: entry.title,
      description: entry.description,
      tags: entry.tags,
      liveUrl: entry.liveUrl ?? (repo ? liveUrlFor(repo) : null),
      repoUrl: repo?.html_url ?? null,
      image: `/images/projects/${entry.id}.webp`,
      featured: entry.featured,
    };
  });

const discovered = repos
  .filter((repo) => !repo.fork && repo.description && !HIDDEN.has(repo.name) && !curatedRepos.has(repo.name))
  .map((repo) => ({
    id: repo.name.toLowerCase(),
    title: repo.name,
    description: repo.description,
    tags: repo.language ? [repo.language] : [],
    liveUrl: liveUrlFor(repo),
    repoUrl: repo.html_url,
    image: FALLBACK_IMAGE,
    featured: false,
  }));

const projects = [...known, ...discovered];
const metrics = {
  publicRepos: profile.public_repos,
  liveSites: repos.filter((repo) => repo.has_pages).length,
  slashCommands: await countSlashCommands(),
  since: new Date(profile.created_at).getUTCFullYear(),
};

const save = (path, data) => writeFile(new URL(path, root), `${JSON.stringify(data, null, 2)}\n`);
await save('src/data/projects.json', projects);
await save('src/data/metrics.json', metrics);
console.log(`Synced ${projects.length} projects`, metrics);
