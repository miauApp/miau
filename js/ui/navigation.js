export const navigationItems = [
  { id: 'start', label: 'Start', icon: '<path d="M3 10 12 3l9 7v11h-6v-7H9v7H3z"/>' },
  { id: 'cards', label: 'Karten', icon: '<rect x="5" y="3" width="15" height="16" rx="2"/><path d="M2 7v13a2 2 0 0 0 2 2h12"/>' },
  { id: 'create', label: 'Erstellen', icon: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 7v10M7 12h10"/>' },
  { id: 'statistics', label: 'Statistik', icon: '<path d="M4 20V10m8 10V4m8 16v-7"/>' }
];
export function resolveRoute(hash) {
  const route = hash.replace(/^#/, '');
  return [...navigationItems.map(item => item.id), 'learn', 'settings', 'trash'].includes(route) ? route : 'start';
}
export function renderNavigation(route) {
  return navigationItems.map(({id, label, icon}) => `<a href="#${id}" ${id === route ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>${label}</a>`).join('');
}
