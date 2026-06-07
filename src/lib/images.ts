/**
 * Медиафайлы: public/media/
 * Кладите фото с точными именами в папки блоков (см. README в каждой папке).
 */
const BASE = "/media";

export const MEDIA_PATHS = {
  /** Постер и fallback, если видео недоступно */
  heroPoster: `${BASE}/01-hero/station-rabota.jpg`,
  /** Основное видео в Hero — положите hero-video.mp4 */
  heroVideo: `${BASE}/01-hero/hero-video.mp4`,
  /** @deprecated используйте heroPoster */
  hero: `${BASE}/01-hero/station-rabota.jpg`,
  advantages: `${BASE}/02-advantages/gotovyj-obekt.jpg`,
  beforeAfter: {
    before: `${BASE}/04-before-after/do-steny.jpg`,
    after: `${BASE}/04-before-after/posle-steny.jpg`,
  },
} as const;

export const GALLERY_ITEMS = [
  {
    src: `${BASE}/03-gallery/01-kvartira-nahodka.jpg`,
    caption: "Штукатурка квартиры в Находке",
  },
  {
    src: `${BASE}/03-gallery/02-kottedzh-vrangely.jpg`,
    caption: "Штукатурка коттеджа во Врангеле",
  },
  {
    src: `${BASE}/03-gallery/03-dom-partizansk.jpg`,
    caption: "Штукатурка дома в Партизанске",
  },
  {
    src: `${BASE}/03-gallery/04-obekt-fokino.jpg`,
    caption: "Штукатурка объекта в Фокино",
  },
  {
    src: `${BASE}/03-gallery/05-bolshoj-kamen.jpg`,
    caption: "Штукатурка в Большом Камне",
  },
] as const;

export const IMAGES = {
  hero: MEDIA_PATHS.hero,
  advantages: MEDIA_PATHS.advantages,
  works: GALLERY_ITEMS.map((item) => item.src),
  beforeAfter: MEDIA_PATHS.beforeAfter,
} as const;
