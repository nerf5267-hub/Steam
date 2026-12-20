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
    id: 'minesweeper',
    title: 'Cyber Minesweeper',
    tagline: 'Классический сапёр 9×9 с удобным режимом флажков для телефона.',
    description:
      'Логическая головоломка Сапёр в фирменном тёмном стиле Steam. Открывай безопасные клетки, вычисляй расположение 10 мин по цифрам и переключайся между режимами «Открывать» и «Флажок» одним нажатием снизу экрана.',
    developer: 'SteamHTML Studio',
    releaseDate: '20 дек. 2026',
    fileSize: '9 КБ',
    genre: 'Головоломка',
    tags: ['Сапёр', 'Логика', 'Классика', 'Офлайн'],
    bannerGradient: 'from-[#1e293b] via-[#334155] to-[#0f172a]',
    htmlUrl: '/games/minesweeper.html',
    downloadFileName: 'minesweeper.html',
    controls: 'Нажатие на клетку + переключатель «Открывать / Флажок» снизу',
    features: [
      'Первый ход всегда безопасен — нельзя подорваться на старте',
      'Отдельная кнопка режима флажков для сенсорных экранов',
      'Секундомер для игры на скорость',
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
