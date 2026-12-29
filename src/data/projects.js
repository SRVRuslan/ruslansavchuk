import spanish from './translations/es.js';
import german from './translations/de.js';
import portuguese from './translations/pt.js';
import italian from './translations/it.js';
import polish from './translations/pl.js';
import arabic from './translations/ar.js';

/**
 * Додаткові роботи для кнопки «Переглянути більше».
 * Додавайте нові об'єкти до additional — верстка і фільтри оновляться автоматично.
 * Перші три обрані роботи залишаються в src/components/Projects.astro.
 * Інструкція та шаблон нового проєкту: PROJECTS.md.
 */
export default {
  initialCount: 3,
  pageSize: 3,
  additional: [
    {
      id: 'grazia-photography',
      demo: 'grazia-photography',
      name: 'Grazia Photography',
      category: 'website',
      status: 'concept',
      image: '/assets/grazia-photography.webp',
      url: 'https://photo.ruslan-savchuk-dev-ca.workers.dev/',
      uk: {
        subtitle: 'Сайт фотостудії в Калгарі',
        alt: 'Головна сторінка Grazia Photography — фотостудії в Калгарі',
        type: 'Вебсайт',
      },
      en: {
        subtitle: 'Calgary photography studio website',
        alt: 'Homepage of Grazia Photography, a Calgary photography studio',
        type: 'Website',
      },
      fr: {
        subtitle: 'Site d’un studio photo à Calgary',
        alt: 'Page d’accueil de Grazia Photography, studio photo à Calgary',
        type: 'Site web',
      },
      es: {
        subtitle: spanish.photoProjectSubtitle,
        alt: 'Página de inicio de Grazia Photography, estudio de fotografía en Calgary',
        type: spanish.website,
      },
      de: {
        subtitle: german.photoProjectSubtitle,
        alt: 'Startseite von Grazia Photography, Fotostudio in Calgary',
        type: german.website,
      },
      pt: {
        subtitle: portuguese.photoProjectSubtitle,
        alt: 'Página inicial da Grazia Photography, estúdio de fotografia em Calgary',
        type: portuguese.website,
      },
      it: {
        subtitle: italian.photoProjectSubtitle,
        alt: 'Pagina iniziale di Grazia Photography, studio fotografico a Calgary',
        type: italian.website,
      },
      pl: {
        subtitle: polish.photoProjectSubtitle,
        alt: 'Strona główna Grazia Photography — studia fotograficznego z Calgary',
        type: polish.website,
      },
      ar: {
        subtitle: arabic.photoProjectSubtitle,
        alt: 'الصفحة الرئيسية لاستوديو Grazia Photography للتصوير في كالغاري',
        type: arabic.website,
      },
    },
    {
      id: 'forma',
      demo: 'forma',
      name: 'FORMA®',
      category: 'website',
      image: '/assets/forma.svg',
      url: '', // Interactive preview is configured by the demo field.
      uk: {
        subtitle: 'Простір для гарної архітектури',
        alt: 'Концепт сайту архітектурної студії FORMA',
        type: 'Вебсайт',
        description: 'Візуальна концепція сайту архітектурної студії. Спокійна палітра, виразна типографіка та великі зображення створюють простір, у якому головне — архітектура. Структура об’єднує знайомство зі студією, її підхід та вибрані роботи.',
        focus: 'Артдирекція, типографіка, структура',
        format: 'Сайт архітектурної студії',
      },
      en: {
        subtitle: 'A space for good architecture',
        alt: 'FORMA architecture studio website concept',
        type: 'Website',
        description: 'A visual concept for an architecture studio. A calm palette, expressive typography, and generous imagery create a space where the architecture takes center stage. The structure introduces the studio, its philosophy, and a selection of projects.',
        focus: 'Art direction, typography, structure',
        format: 'Architecture studio website',
      },
      fr: {
        subtitle: 'Un espace dédié à l’architecture',
        alt: 'Concept de site du studio d’architecture FORMA',
        type: 'Site web',
        description: 'Un concept visuel pour un studio d’architecture. Une palette douce, une typographie expressive et de grandes images créent un espace où l’architecture est au premier plan. La structure présente le studio, sa philosophie et une sélection de projets.',
        focus: 'Direction artistique, typographie, structure',
        format: 'Site de studio d’architecture',
      },
      es: {
        subtitle: spanish.formaSubtitle, alt: spanish.formaAlt, type: spanish.website,
        description: spanish.formaDescription, focus: spanish.formaFocus, format: spanish.formaType,
      },
      de: {
        subtitle: german.formaSubtitle, alt: german.formaAlt, type: german.website,
        description: german.formaDescription, focus: german.formaFocus, format: german.formaType,
      },
      pt: {
        subtitle: portuguese.formaSubtitle, alt: portuguese.formaAlt, type: portuguese.website,
        description: portuguese.formaDescription, focus: portuguese.formaFocus, format: portuguese.formaType,
      },
      it: {
        subtitle: italian.formaSubtitle, alt: italian.formaAlt, type: italian.website,
        description: italian.formaDescription, focus: italian.formaFocus, format: italian.formaType,
      },
      pl: {
        subtitle: polish.formaSubtitle, alt: polish.formaAlt, type: polish.website,
        description: polish.formaDescription, focus: polish.formaFocus, format: polish.formaType,
      },
      ar: {
        subtitle: arabic.formaSubtitle, alt: arabic.formaAlt, type: arabic.website,
        description: arabic.formaDescription, focus: arabic.formaFocus, format: arabic.formaType,
      },
    },
  ],
};
