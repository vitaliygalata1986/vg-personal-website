// Ukrainian content and artwork come from 05_Product/index.html.
import uk from './courses/uk.json' with { type: 'json' };
import en from './courses/en.mjs';
import ru from './courses/ru.mjs';
export { courseUi, lessonPrice } from './courses/ui.mjs';

// The level describes recommended preparation, not the difficulty of the final project.
export const courses = [
  ['html', 'HTML', 'beginner'],
  ['css', 'CSS', 'basic'],
  ['javascript', 'JavaScript', 'basic'],
  ['react', 'React', 'basic'],
  ['php', 'PHP', 'basic'],
  ['wordpress', 'WordPress', 'beginner'],
  ['shopify', 'Shopify', 'beginner'],
].map(([id, name, preparation]) => ({
  id,
  name,
  preparation,
  uk: uk[id],
  en: en[id],
  ru: ru[id],
}));
