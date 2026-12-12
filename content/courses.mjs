// Ukrainian content and artwork come from 05_Product/index.html.
import uk from './courses/uk.json' with { type: 'json' };
import en from './courses/en.mjs';
import ru from './courses/ru.mjs';
export { default as courseMaterials } from './courses/materials.json' with { type: 'json' };
export { courseUi } from './courses/ui.mjs';

const names = {
  html: 'HTML',
  css: 'CSS',
  javascript: 'JavaScript',
  react: 'React',
  php: 'PHP',
  wordpress: 'WordPress',
  shopify: 'Shopify',
};

export const courses = Object.entries(names).map(([id, name]) => ({
  id,
  name,
  uk: uk[id],
  en: en[id],
  ru: ru[id],
}));
