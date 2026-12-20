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
    id: 'tennis',
    title: 'Теннис',
    tagline: 'Динамичный аркадный теннис с быстрыми подачами и реакцией.',
    description:
      'Увлекательный HTML-теннис для браузера и смартфона. Отбивай мяч, лови ритм розыгрышей и побеждай соперника. Можно играть прямо на сайте или скачать одним файлом на устройство.',
    developer: 'SteamHTML Studio',
    releaseDate: '20 дек. 2026',
    fileSize: '32 КБ',
    genre: 'Спорт / Аркада',
    tags: ['Теннис', 'Спорт', 'Аркада', 'Офлайн'],
    bannerGradient: 'from-[#14532d] via-[#15803d] to-[#22c55e]',
    htmlUrl: '/games/сабвей серф .html',
    downloadFileName: 'сабвей серф .html',
    controls: 'Касания экрана / Свайпы или мышь',
    features: [
      'Мгновенный запуск без установки',
      'Удобное управление на телефоне и ПК',
      'Полная работа в офлайн-режиме после скачивания',
    ],
  },
  {
    id: 'block-blast',
    title: 'Block Blast Neon FX',
    tagline: 'Взрывные частицы, звуки, тряска поля и комбо-серии 8×8.',
    description:
      'Обновлённая версия Block Blast со спецэффектами: разлетающиеся неоновые частицы при взрыве линий, летящие цифры очков, вибрация-тряска доски при комбо и синтезированные звуки. Перетаскивай фигуры на поле 8×8 и бей рекорды.',
    developer: 'SteamHTML Studio',
    releaseDate: '20 дек. 2026',
    fileSize: '15 КБ',
    genre: 'Головоломка',
    tags: ['Block Blast', 'Эффекты', 'Комбо', 'Офлайн'],
    bannerGradient: 'from-[#0c4a6e] via-[#0284c7] to-[#38bdf8]',
    htmlUrl: '/games/block-blast.html',
    downloadFileName: 'block-blast.html',
    controls: 'Перетаскивание фигур пальцем или мышью на поле 8×8',
    features: [
      'Частицы при разрушении рядов, тряска экрана и звуки',
      'Плавное перетаскивание со смещением над пальцем',
      'Система комбо-множителей и сохранение рекорда',
    ],
  },
  {
    id: 'game-2048',
    title: '2048 Neon',
    tagline: 'Соединяй одинаковые плитки свайпами и доберись до числа 2048.',
    description:
      'Популярная числовая головоломка 2048 с неоновой подсветкой старших плиток. Свайпай пальцем в любую сторону, складывай одинаковые числа и набери максимальный счёт.',
    developer: 'SteamHTML Studio',
    releaseDate: '20 дек. 2026',
    fileSize: '8 КБ',
    genre: 'Головоломка',
    tags: ['2048', 'Числа', 'Свайпы', 'Офлайн'],
    bannerGradient: 'from-[#451a03] via-[#b45309] to-[#f59e0b]',
    htmlUrl: '/games/game-2048.html',
    downloadFileName: 'game-2048.html',
    controls: 'Свайпы пальцем вверх/вниз/влево/вправо или стрелки на клавиатуре',
    features: [
      'Мгновенный отклик на свайпы на смартфоне',
      'Неоновое свечение плиток от 128 до 2048',
      'Автосохранение лучшего результата',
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
