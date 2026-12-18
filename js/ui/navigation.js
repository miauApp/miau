export const navigationItems = [
  { id: 'start', label: 'Start', icon: '<path d="M3 10 12 3l9 7v11h-6v-7H9v7H3z"/>' },
  { id: 'cards', label: 'Fächer', icon: '<path d="M3 4h4v16H3z M9 4h4v16H9z M15 5l4-1 4 15-4 1z"/>' },
  { id: 'create', label: 'Erstellen', icon: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 7v10M7 12h10"/>' },
  { id: 'statistics', label: 'Statistik', icon: '<path d="M4 20V10m8 10V4m8 16v-7"/>' }
];
export function resolveRoute(hash) {
  const route = hash.replace(/^#/, '');
  if (/^(subject|create)\/[a-zA-Z0-9-]+(\/[a-zA-Z0-9-]+)?$/.test(route)) return route;
  return [...navigationItems.map(item => item.id), 'learn', 'settings', 'trash'].includes(route) ? route : 'start';
}
export function renderNavigation(route) {
  return navigationItems.map(({id, label, icon}) => `<a href="#${id}" ${(id === route || (id === 'create' && route.startsWith('create/')) || (id === 'cards' && route.startsWith('subject/'))) ? 'aria-current="page"' : ''}><span class="nav-paw" aria-hidden="true"><svg viewBox="0 0 64 64"><g fill="#202020"><ellipse cx="12" cy="25" rx="7" ry="9"/><ellipse cx="25" cy="13" rx="7" ry="9"/><ellipse cx="40" cy="13" rx="7" ry="9"/><ellipse cx="52" cy="25" rx="7" ry="9"/><path d="M32 29 C23 29 21 37 15 43 C7 55 21 59 32 53 C43 59 57 55 49 43 C43 37 41 29 32 29Z"/></g></svg></span><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>${label}</a>`).join('');
}
