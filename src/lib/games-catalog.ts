export interface GameItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  developer: string;
  releaseDate: string;
  fileSize: string;
  genre: string;
  tags: string[];
  bannerGradient: string;
  coverImage?: string;
  htmlUrl: string;
  downloadFileName: string;
  controls: string;
  features: string[];
  isCustom?: boolean;
}

export const INITIAL_GAMES: GameItem[] = [
  {
    id: 'block-blast',
    title: 'Block Blast Neon',
    tagline: 'Собирай линии на поле 8×8, делай комбо-серии и бей рекорды.',
    description:
      'Залипательная головоломка в стиле Block Blast с неоновыми блоками. Перетаскивай фигуры на поле 8×8, очищай горизонтальные и вертикальные линии подряд для умножения комбо-очков и старайся не забить доску до конца.',
    developer: 'SteamHTML Studio',
    releaseDate: '20 дек. 2026',
    fileSize: '12 КБ',
    genre: 'Головоломка',
    tags: ['Block Blast', 'Головоломка', 'Комбо', 'Офлайн'],
    bannerGradient: 'from-[#0c4a6e] via-[#0284c7] to-[#38bdf8]',
    htmlUrl: '/games/block-blast.html',
    downloadFileName: 'block-blast.html',
    controls: 'Перетаскивание фигур пальцем или мышью на поле 8×8',
    features: [
      'Плавное перетаскивание со смещением под палец (удобно на телефоне)',
      'Система комбо-множителей за очистку линий подряд',
      'Автосохранение лучшего рекорда',
    ],
  },
  {
    id: 'neon-clicker',
    title: 'Neon Cyber Clicker',
    tagline: 'Прокачай кибер-ядро и захвати энергосеть мегаполиса в один клик.',
    description:
      'Динамичный HTML-кликер в стилистике киберпанка. Нажимай на реактор, покупай автоматические генераторы энергии, открывай множители и ставь рекорды производительности прямо в браузере или скачай игру на телефон для запуска без интернета.',
    developer: 'SteamHTML Studio',
    releaseDate: '20 дек. 2026',
    fileSize: '18 КБ',
    genre: 'Кликер / Аркада',
    tags: ['Кликер', 'Киберпанк', 'Офлайн', 'На один клик'],
    bannerGradient: 'from-[#0f2027] via-[#203a43] to-[#2c5364]',
    htmlUrl: '/games/neon-clicker.html',
    downloadFileName: 'neon-clicker.html',
    controls: 'Мышь или касания экрана (тапы)',
    features: [
      'Мгновенный запуск без загрузки',
      'Автосохранение прогресса в браузере',
      'Работает полностью без интернета после скачивания',
    ],
  },
  {
    id: 'drift-arena',
    title: 'Night Drift Arena',
    tagline: 'Ночные заносы, дым из-под колёс и бесконечные комбо-очки.',
    description:
      'Аркадные дрифт-гонки с видом сверху. Удерживай машину в управляемом заносе на ночной трассе, собирай множители очков и не вылетай за ограждения. Отлично подходит для игры с телефона и ПК.',
    developer: 'Indie HTML Dev',
    releaseDate: '20 дек. 2026',
    fileSize: '42 КБ',
    genre: 'Гонки / Дрифт',
    tags: ['Гонки', 'Дрифт', 'Аркада', '2D'],
    bannerGradient: 'from-[#1a1c2c] via-[#4a1942] to-[#893168]',
    htmlUrl: '/games/drift-arena.html',
    downloadFileName: 'drift-arena.html',
    controls: 'Стрелки / A-D на ПК или кнопки по краям экрана на телефоне',
    features: [
      'Физика заноса и следы шин на асфальте',
      'Адаптивное сенсорное управление для смартфона',
      'Компактный однофайловый HTML-движок',
    ],
  },
];
