export type SeasonId =
  | 'default'
  | 'new_year'
  | 'winter'
  | 'christmas'
  | 'valentine'
  | 'spring'
  | 'summer'
  | 'autumn'
  | 'halloween'
  | 'easter'
  | 'womens_day'
  | 'knowledge_day';

export interface SeasonPreset {
  id: SeasonId;
  accentDark: string;
  accentLight: string;
  gradientDark: [string, string];
  gradientLight: [string, string];
  particleColor: string;
  label: {
    ru: string;
    en: string;
    be: string;
  };
}

export const SEASONS: SeasonPreset[] = [
  {
    id: 'default',
    accentDark: '#d97757',
    accentLight: '#c86443',
    gradientDark: ['#1f1a17', '#3a2219'],
    gradientLight: ['#f7f1ec', '#f1d6c9'],
    particleColor: '#d97757',
    label: { ru: 'Терракота', en: 'Terracotta', be: 'Тэракота' },
  },
  {
    id: 'new_year',
    accentDark: '#f0b93b',
    accentLight: '#4338ca',
    gradientDark: ['#12152a', '#2d2347'],
    gradientLight: ['#eef0ff', '#dbe0ff'],
    particleColor: '#f0b93b',
    label: { ru: 'Новый год', en: 'New Year', be: 'Новы год' },
  },
  {
    id: 'winter',
    accentDark: '#5bb8e8',
    accentLight: '#0284c7',
    gradientDark: ['#101e2b', '#1b3952'],
    gradientLight: ['#ebf6fc', '#cde9f8'],
    particleColor: '#7dd3fc',
    label: { ru: 'Зима', en: 'Winter', be: 'Зіма' },
  },
  {
    id: 'christmas',
    accentDark: '#e65c5c',
    accentLight: '#b91c1c',
    gradientDark: ['#10241b', '#2b181b'],
    gradientLight: ['#eef7f1', '#fae2e2'],
    particleColor: '#f87171',
    label: { ru: 'Рождество', en: 'Christmas', be: 'Каляды' },
  },
  {
    id: 'valentine',
    accentDark: '#f46b89',
    accentLight: '#db2777',
    gradientDark: ['#24111b', '#4d1930'],
    gradientLight: ['#fdf0f5', '#fbd3e2'],
    particleColor: '#f472b6',
    label: { ru: '14 февраля', en: 'Valentine', be: '14 лютага' },
  },
  {
    id: 'spring',
    accentDark: '#e879a9',
    accentLight: '#059669',
    gradientDark: ['#122620', '#382330'],
    gradientLight: ['#ecfdf5', '#fce7f3'],
    particleColor: '#f472b6',
    label: { ru: 'Весна', en: 'Spring', be: 'Вясна' },
  },
  {
    id: 'summer',
    accentDark: '#f2ad36',
    accentLight: '#d97706',
    gradientDark: ['#241a0d', '#543510'],
    gradientLight: ['#fffbeb', '#fde68a'],
    particleColor: '#fbbf24',
    label: { ru: 'Лето', en: 'Summer', be: 'Лета' },
  },
  {
    id: 'autumn',
    accentDark: '#e07b39',
    accentLight: '#c2410c',
    gradientDark: ['#22150e', '#522813'],
    gradientLight: ['#fff7ed', '#fed7aa'],
    particleColor: '#fb923c',
    label: { ru: 'Осень', en: 'Autumn', be: 'Восень' },
  },
  {
    id: 'halloween',
    accentDark: '#b374f7',
    accentLight: '#7c3aed',
    gradientDark: ['#1b1128', '#3c1e59'],
    gradientLight: ['#f5f3ff', '#ddd6fe'],
    particleColor: '#c084fc',
    label: { ru: 'Хэллоуин', en: 'Halloween', be: 'Хэлоўін' },
  },
  {
    id: 'easter',
    accentDark: '#b794f4',
    accentLight: '#7c3aed',
    gradientDark: ['#18162c', '#1e3a34'],
    gradientLight: ['#f5f3ff', '#d1fae5'],
    particleColor: '#c4b5fd',
    label: { ru: 'Пасха', en: 'Easter', be: 'Вялікдзень' },
  },
  {
    id: 'womens_day',
    accentDark: '#f472b6',
    accentLight: '#db2777',
    gradientDark: ['#241222', '#472434'],
    gradientLight: ['#fdf2f8', '#fbcfe8'],
    particleColor: '#f9a8d4',
    label: { ru: '8 марта', en: 'March 8', be: '8 сакавіка' },
  },
  {
    id: 'knowledge_day',
    accentDark: '#ea9836',
    accentLight: '#1d4ed8',
    gradientDark: ['#111b2e', '#3c2b17'],
    gradientLight: ['#eff6ff', '#fef3c7'],
    particleColor: '#f59e0b',
    label: { ru: '1 сентября', en: 'Sept 1', be: '1 верасня' },
  },
];
