import type { Chapter } from '../types';

// Literal dynamic imports let Vite emit one independent data chunk per chapter.
export const chapterLoaders: Record<string, () => Promise<Chapter>> = {
  'chapter-1': () => import('./chapters/chapter1').then(module => module.chapter1),
  'chapter-2': () => import('./chapters/chapter2').then(module => module.chapter2),
  'chapter-3': () => import('./chapters/chapter3').then(module => module.chapter3),
  'chapter-4': () => import('./chapters/chapter4').then(module => module.chapter4),
  'chapter-5': () => import('./chapters/chapter5').then(module => module.chapter5),
  'chapter-7': () => import('./chapters/chapter7').then(module => module.chapter7),
  'chapter-9': () => import('./chapters/chapter9').then(module => module.chapter9),
  'chapter-10': () => import('./chapters/chapter10').then(module => module.chapter10),
};
