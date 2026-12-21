import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveRoute, navigationItems, renderNavigation } from '../js/ui/navigation.js';
import { views } from '../js/ui/views.js';
import {renderLearning} from '../js/ui/learning-view.js';
test('Alle vorgesehenen Routen sind erreichbar', () => {
  for (const id of [...navigationItems.map(item => item.id), 'learn']) { assert.equal(resolveRoute('#'+id), id); assert.equal(typeof (id==='learn'?renderLearning:views[id]), 'function'); }
});
test('Unbekannte und leere Routen führen zum Start', () => { assert.equal(resolveRoute('#unknown'), 'start'); assert.equal(resolveRoute(''), 'start'); });
test('Aktive Navigation ist eindeutig markiert', () => { assert.equal(renderNavigation('cards').match(/aria-current/g).length, 1); assert.equal(renderNavigation('learn').match(/aria-current/g), null); });
