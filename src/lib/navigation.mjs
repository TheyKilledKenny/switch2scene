// Resolve the active navigation section for root and project-site deployments.
export function activeSection(pathname, basePath) {
  const clean = value => value.replace(/\/+$/, '') || '/';
  const base = clean(basePath);
  const current = clean(pathname);
  if (base !== '/' && current !== base && !current.startsWith(base + '/')) return null;
  const relative = base === '/' ? current : current.slice(base.length) || '/';
  const [first, second] = relative.split('/').filter(Boolean);
  if (!first) return 'home';
  if (first === 'news') return 'news';
  if (first === 'progetti') return 'progetti';
  if (first === 'stato') return 'categoria/jailbreak';
  if (first === 'categoria' && second) return 'categoria/' + second;
  if (first === 'cerca') return 'cerca';
  return null;
}
