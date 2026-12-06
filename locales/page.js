import { intro as de } from './de.html';
import { intro as ru } from './ru.html';
import { stationary, 'real-part' as realPart, density } from './equations.html';
import { dynamicEnglish, german, russian } from './controls.js';
import { browserLanguages, chooseLanguage, languages } from './language.js';

export { languages };
export { playbackIcons } from '../helpers/playback-icons.js';

const displayFormulas = { stationary, 'real-part': realPart, density };
for (const slot of document.querySelectorAll('math[data-equation]'))
  slot.outerHTML = displayFormulas[slot.dataset.equation];
const introduction = document.getElementById('introduction');
const introductions = { en: introduction.innerHTML, de, ru };
const textNodes = [...document.querySelectorAll('[data-text]')];
const namedNodes = [...document.querySelectorAll('[data-aria]')];
const english = { ...dynamicEnglish };
for (const node of textNodes) english[node.dataset.text] = node.textContent.trim().replace(/\s+/g, ' ');
for (const node of namedNodes) english[node.dataset.aria] = node.getAttribute('aria-label');
const messages = { en: english, de: german, ru: russian };

export function preference(key) {
  try { return localStorage.getItem('schroedinger.' + key); } catch { return null; }
}

export function savePreference(key, value) {
  try {
    if (value === null) localStorage.removeItem('schroedinger.' + key);
    else localStorage.setItem('schroedinger.' + key, value);
  } catch { /* The current page still uses the selected setting. */ }
}

export function localize(preferred) {
  const current = chooseLanguage(languages.includes(preferred) ? [preferred] : browserLanguages());
  const words = messages[current];
  document.documentElement.lang = current;
  for (const node of textNodes) node.textContent = words[node.dataset.text];
  for (const node of namedNodes) node.setAttribute('aria-label', words[node.dataset.aria]);
  introduction.innerHTML = introductions[current];
  document.title = document.querySelector('h1').textContent;
  return { language: current, words };
}
