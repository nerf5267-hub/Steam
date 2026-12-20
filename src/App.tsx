import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Database,
  Download,
  FolderHeart,
  Gamepad2,
  Maximize2,
  Minimize2,
  Play,
  Plus,
  Search,
  Sparkles,
  Store,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { GameItem, INITIAL_GAMES } from './lib/games-catalog';
import {
  deleteCustomGameFromDB,
  getAllCustomGamesFromDB,
  saveCustomGameToDB,
  StoredCustomGame,
} from './lib/games-storage';

type Tab = 'store' | 'library' | 'upload';

const LIBRARY_STORAGE_KEY = 'steamhtml_library_ids_v1';
const PLAYTIME_STORAGE_KEY = 'steamhtml_playtime_sec_v1';

function formatPlaytime(seconds: number): string {
  if (!seconds || seconds < 60) {
    return seconds > 0 ? `${seconds} сек.` : '0 ч.';
  }
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) {
    return `${minutes} мин.`;
  }
  const hours = (seconds / 3600).toFixed(1);
  return `${hours} ч.`;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('store');
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const [playingGame, setPlayingGame] = useState<GameItem | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('Все');

  const [libraryIds, setLibraryIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(LIBRARY_STORAGE_KEY);
      return saved ? JSON.parse(saved) : ['block-blast', 'neon-clicker'];
    } catch {
      return ['block-blast', 'neon-clicker'];
    }
  });

  // Счётчик времени в секундах для каждой игры: { [gameId]: number }
  const [playtimeMap, setPlaytimeMap] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(PLAYTIME_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [customStoredGames, setCustomStoredGames] = useState<StoredCustomGame[]>([]);
  const [isDbLoaded, setIsDbLoaded] = useState(false);

  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadTagline, setUploadTagline] = useState('');
  const [uploadDescription, setUploadDescription] = useState('');
  const [uploadGenre, setUploadGenre] = useState('Аркада');
  const [uploadDeveloper, setUploadDeveloper] = useState('Мои игры');
  const [uploadControls, setUploadControls] = useState('Мышь / Сенсорный экран');
  const [uploadFileName, setUploadFileName] = useState('');
  const [uploadRawHtml, setUploadRawHtml] = useState('');
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState('');
  const [isSavingGame, setIsSavingGame] = useState(false);

  useEffect(() => {
    let active = true;
    getAllCustomGamesFromDB().then((games) => {
      if (active) {
        setCustomStoredGames(games);
        setIsDbLoaded(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(libraryIds));
    } catch (e) {
      console.error('Ошибка сохранения библиотеки:', e);
    }
  }, [libraryIds]);

  useEffect(() => {
    try {
      localStorage.setItem(PLAYTIME_STORAGE_KEY, JSON.stringify(playtimeMap));
    } catch (e) {
      console.error('Ошибка сохранения времени игры:', e);
    }
  }, [playtimeMap]);

  // Тикающий таймер каждую секунду, пока игра запущена
  useEffect(() => {
    if (!playingGame) return;
    const gameId = playingGame.id;
    const timer = setInterval(() => {
      setPlaytimeMap((prev) => ({
        ...prev,
        [gameId]: (prev[gameId] || 0) + 1,
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, [playingGame]);

  const customGamesWithUrls: GameItem[] = useMemo(() => {
    return customStoredGames.map((item) => {
      const blob = new Blob([item.rawHtml], { type: 'text/html;charset=utf-8' });
      const blobUrl = URL.createObjectURL(blob);
      return {
        ...item,
        htmlUrl: blobUrl,
        isCustom: true,
      };
    });
  }, [customStoredGames]);

  const allGames: GameItem[] = useMemo(() => {
    return [...customGamesWithUrls, ...INITIAL_GAMES];
  }, [customGamesWithUrls]);

  const totalPlaytimeSeconds = useMemo(() => {
    return Object.values(playtimeMap).reduce((sum, sec) => sum + sec, 0);
  }, [playtimeMap]);

  const totalDbSizeText = useMemo(() => {
    const totalBytes = customStoredGames.reduce(
      (acc, g) => acc + new Blob([g.rawHtml]).size,
      0
    );
    if (totalBytes < 1024 * 1024) {
      return `${Math.round(totalBytes / 1024)} КБ`;
    }
    return `${(totalBytes / (1024 * 1024)).toFixed(1)} МБ`;
  }, [customStoredGames]);

  const genres = useMemo(() => {
    const set = new Set<string>(['Все']);
    allGames.forEach((g) => set.add(g.genre));
    return Array.from(set);
  }, [allGames]);

  const filteredGames = useMemo(() => {
    return allGames.filter((game) => {
      const matchesGenre = selectedGenre === 'Все' || game.genre === selectedGenre;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        game.title.toLowerCase().includes(q) ||
        game.description.toLowerCase().includes(q) ||
        game.tags.some((t) => t.toLowerCase().includes(q));
      return matchesGenre && matchesQuery;
    });
  }, [allGames, selectedGenre, searchQuery]);

  const libraryGames = useMemo(() => {
    return allGames.filter((g) => libraryIds.includes(g.id));
  }, [allGames, libraryIds]);

  const selectedGame = useMemo(() => {
    return allGames.find((g) => g.id === selectedGameId) || null;
  }, [allGames, selectedGameId]);

  const toggleLibrary = (gameId: string) => {
    setLibraryIds((prev) =>
      prev.includes(gameId) ? prev.filter((id) => id !== gameId) : [...prev, gameId]
    );
  };

  const handleDownloadGame = async (game: GameItem) => {
    try {
      const customMatch = customStoredGames.find((c) => c.id === game.id);
      if (customMatch) {
        const blob = new Blob([customMatch.rawHtml], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = game.downloadFileName || `${game.id}.html`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        return;
      }

      const response = await fetch(game.htmlUrl);
      const htmlText = await response.text();
      const blob = new Blob([htmlText], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = game.downloadFileName || `${game.id}.html`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      const a = document.createElement('a');
      a.href = game.htmlUrl;
      a.download = game.downloadFileName || `${game.id}.html`;
      a.click();
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadFileName(file.name);
    if (!uploadTitle) {
      setUploadTitle(file.name.replace(/\.html?$/i, ''));
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadRawHtml(reader.result);
      }
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleAddCustomGame = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadTitle.trim() || !uploadRawHtml.trim() || isSavingGame) return;

    setIsSavingGame(true);
    try {
      const newId = `custom-${Date.now()}`;
      const byteSize = new Blob([uploadRawHtml]).size;
      const sizeLabel =
        byteSize < 1024 * 1024
          ? `${Math.max(1, Math.round(byteSize / 1024))} КБ`
          : `${(byteSize / (1024 * 1024)).toFixed(1)} МБ`;

      const newGame: StoredCustomGame = {
        id: newId,
        title: uploadTitle.trim(),
        tagline: uploadTagline.trim() || 'Пользовательская HTML-игра в большом хранилище.',
        description:
          uploadDescription.trim() ||
          'HTML-игра, сохранённая в IndexedDB устройства. Можно запускать прямо внутри SteamHTML или скачать одним файлом.',
        developer: uploadDeveloper.trim() || 'Независимый автор',
        releaseDate: new Date().toLocaleDateString('ru-RU', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
        fileSize: sizeLabel,
        genre: uploadGenre.trim() || 'HTML-игра',
        tags: ['HTML', 'IndexedDB', uploadGenre.trim() || 'Аркада'],
        bannerGradient: 'from-[#1b2838] via-[#2a475e] to-[#101822]',
        downloadFileName: uploadFileName || `${newId}.html`,
        controls: uploadControls.trim() || 'Мышь / Касания экрана',
        features: [
          'Сохранено в большом хранилище IndexedDB',
          'Мгновенный запуск в браузере без интернета',
          'Доступно для скачивания в .html',
        ],
        rawHtml: uploadRawHtml,
      };

      await saveCustomGameToDB(newGame);
      setCustomStoredGames((prev) => [newGame, ...prev]);
      setLibraryIds((prev) => (prev.includes(newId) ? prev : [newId, ...prev]));

      setUploadTitle('');
      setUploadTagline('');
      setUploadDescription('');
      setUploadFileName('');
      setUploadRawHtml('');
      setUploadSuccessMsg('Игра сохранена в IndexedDB и добавлена в Библиотеку!');

      setTimeout(() => {
        setUploadSuccessMsg('');
        setSelectedGameId(newId);
        setActiveTab('store');
      }, 700);
    } finally {
      setIsSavingGame(false);
    }
  };

  const handleDeleteCustomGame = async (id: string) => {
    await deleteCustomGameFromDB(id);
    setCustomStoredGames((prev) => prev.filter((g) => g.id !== id));
    setLibraryIds((prev) => prev.filter((item) => item !== id));
    if (selectedGameId === id) setSelectedGameId(null);
  };

  return (
    <div className="min-h-screen bg-[#1b2838] text-[#c7d5e0] flex flex-col">
      {/* Шапка Steam */}
      <header className="sticky top-0 z-30 bg-[#171a21] border-b border-[#2a475e]/50 shadow-lg">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 h-14 sm:h-16 flex items-center justify-between gap-2">
          <button
            onClick={() => {
              setSelectedGameId(null);
              setActiveTab('store');
            }}
            className="flex items-center gap-2 text-left shrink-0 cursor-pointer"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gradient-to-br from-[#66c0f4] to-[#1a9fff] flex items-center justify-center text-[#171a21] shadow-md">
              <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.4]" />
            </div>
            <div>
              <span className="font-extrabold tracking-wider text-white text-sm sm:text-lg block leading-none">
                STEAM<span className="text-[#66c0f4]">HTML</span>
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-widest text-[#8f98a0]">
                Каталог веб-игр
              </span>
            </div>
          </button>

          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => {
                setSelectedGameId(null);
                setActiveTab('store');
              }}
              className={`px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-semibold uppercase tracking-wide flex items-center gap-1 transition cursor-pointer ${
                activeTab === 'store' && !selectedGameId
                  ? 'bg-[#2a475e] text-[#66c0f4]'
                  : 'text-[#b8b6b4] hover:text-white hover:bg-[#2a475e]/40'
              }`}
            >
              <Store className="w-4 h-4 shrink-0" />
              <span>Магазин</span>
            </button>

            <button
              onClick={() => {
                setSelectedGameId(null);
                setActiveTab('library');
              }}
              className={`px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-semibold uppercase tracking-wide flex items-center gap-1 transition cursor-pointer ${
                activeTab === 'library' && !selectedGameId
                  ? 'bg-[#2a475e] text-[#66c0f4]'
                  : 'text-[#b8b6b4] hover:text-white hover:bg-[#2a475e]/40'
              }`}
            >
              <FolderHeart className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Библиотека</span>
              <span className="px-1.5 py-0.5 text-[10px] sm:text-[11px] rounded-full bg-[#171a21] text-[#66c0f4]">
                {libraryGames.length}
              </span>
            </button>

            <button
              onClick={() => {
                setSelectedGameId(null);
                setActiveTab('upload');
              }}
              className={`px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-bold uppercase tracking-wide flex items-center gap-1 transition shrink-0 cursor-pointer ${
                activeTab === 'upload' && !selectedGameId
                  ? 'bg-[#75b022] text-white'
                  : 'bg-[#5c7e10] hover:bg-[#75b022] text-white'
              }`}
            >
              <Upload className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="hidden sm:inline">Загрузить HTML</span>
              <span className="sm:hidden">+ HTML</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Основной контент */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-4 py-5 sm:py-6">
        {selectedGame ? (
          <div className="space-y-6">
            <button
              onClick={() => setSelectedGameId(null)}
              className="inline-flex items-center gap-2 text-sm text-[#66c0f4] hover:text-white bg-[#171a21]/80 px-3.5 py-2 rounded-md border border-[#2a475e]/60 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Назад в каталог
            </button>

            <div className="bg-[#171a21] rounded-xl overflow-hidden border border-[#2a475e]/60 shadow-2xl">
              <div
                className={`h-48 sm:h-64 bg-gradient-to-r ${selectedGame.bannerGradient} relative flex items-end p-5 sm:p-6`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#171a21] via-[#171a21]/40 to-transparent" />
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 w-full">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="px-2.5 py-0.5 text-xs font-semibold rounded bg-[#66c0f4]/20 text-[#66c0f4] border border-[#66c0f4]/30">
                        {selectedGame.genre}
                      </span>
                      <span className="text-xs text-[#8f98a0]">
                        Размер: {selectedGame.fileSize}
                      </span>
                      <span className="px-2 py-0.5 text-xs rounded bg-[#101822]/90 text-[#a4d007] border border-[#5c7e10]/50 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Вы сыграли: {formatPlaytime(playtimeMap[selectedGame.id] || 0)}
                      </span>
                    </div>
                    <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                      {selectedGame.title}
                    </h1>
                    <p className="text-sm sm:text-base text-[#c7d5e0] mt-1 max-w-2xl">
                      {selectedGame.tagline}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-6 bg-[#101822]/90 border-t border-[#2a475e]/50 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <button
                    onClick={() => setPlayingGame(selectedGame)}
                    className="px-5 py-3 rounded-md font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#75b022] to-[#588a1b] hover:from-[#8ed629] hover:to-[#6aa621] shadow-lg flex items-center gap-2 transition cursor-pointer"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    Играть сейчас
                  </button>

                  <button
                    onClick={() => toggleLibrary(selectedGame.id)}
                    className={`px-4 py-3 rounded-md font-semibold text-sm flex items-center gap-2 border transition cursor-pointer ${
                      libraryIds.includes(selectedGame.id)
                        ? 'bg-[#2a475e]/70 text-[#66c0f4] border-[#66c0f4]/50'
                        : 'bg-[#2a475e] hover:bg-[#3d6585] text-white border-transparent'
                    }`}
                  >
                    {libraryIds.includes(selectedGame.id) ? (
                      <>
                        <Check className="w-4 h-4" />
                        В библиотеке
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        Добавить в библиотеку
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleDownloadGame(selectedGame)}
                    className="px-4 py-3 rounded-md font-semibold text-sm bg-[#1b2838] hover:bg-[#2a475e] text-[#66c0f4] border border-[#2a475e] flex items-center gap-2 transition cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    Скачать (.html)
                  </button>
                </div>

                {selectedGame.isCustom && (
                  <button
                    onClick={() => handleDeleteCustomGame(selectedGame.id)}
                    className="px-3 py-2 rounded-md text-xs text-red-400 hover:bg-red-950/50 border border-red-900/40 flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    Удалить из базы
                  </button>
                )}
              </div>

              <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-5">
                  <div>
                    <h2 className="text-sm font-bold uppercase tracking-wider text-[#66c0f4] border-b border-[#2a475e]/60 pb-2 mb-3">
                      Об этой игре
                    </h2>
                    <p className="text-[#c7d5e0] leading-relaxed whitespace-pre-line">
                      {selectedGame.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#66c0f4] border-b border-[#2a475e]/60 pb-2 mb-3">
                      Особенности
                    </h3>
                    <ul className="space-y-2">
                      {selectedGame.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-[#c7d5e0]">
                          <Sparkles className="w-4 h-4 text-[#66c0f4] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-[#101822] rounded-lg p-4 border border-[#2a475e]/50 space-y-3 h-fit text-sm">
                  <div className="flex justify-between py-1.5 border-b border-[#2a475e]/30">
                    <span className="text-[#8f98a0]">В игре:</span>
                    <span className="text-[#a4d007] font-bold">
                      {formatPlaytime(playtimeMap[selectedGame.id] || 0)}
                    </span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#2a475e]/30">
                    <span className="text-[#8f98a0]">Разработчик:</span>
                    <span className="text-[#66c0f4] font-medium">{selectedGame.developer}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#2a475e]/30">
                    <span className="text-[#8f98a0]">Дата выхода:</span>
                    <span className="text-white">{selectedGame.releaseDate}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#2a475e]/30">
                    <span className="text-[#8f98a0]">Размер файла:</span>
                    <span className="text-white">{selectedGame.fileSize}</span>
                  </div>
                  <div className="pt-1">
                    <span className="text-[#8f98a0] block mb-1">Управление:</span>
                    <span className="text-xs text-[#c7d5e0] bg-[#1b2838] p-2 rounded block">
                      {selectedGame.controls}
                    </span>
                  </div>
                  <div className="pt-2">
                    <span className="text-[#8f98a0] block mb-2">Популярные метки:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedGame.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs rounded bg-[#2a475e]/60 text-[#66c0f4]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === 'store' ? (
          <div className="space-y-6">
            <div className="bg-[#171a21] p-4 rounded-xl border border-[#2a475e]/50 flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#8f98a0] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск HTML-игры по названию или тегу..."
                  className="w-full pl-10 pr-4 py-2 rounded-md bg-[#2a475e]/50 border border-[#2a475e] text-sm text-white placeholder-[#8f98a0] focus:outline-none focus:border-[#66c0f4]"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                {genres.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => setSelectedGenre(genre)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                      selectedGenre === genre
                        ? 'bg-[#66c0f4] text-[#171a21] font-bold'
                        : 'bg-[#2a475e]/40 text-[#c7d5e0] hover:bg-[#2a475e]'
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>

            {filteredGames.length === 0 ? (
              <div className="text-center py-16 bg-[#171a21]/60 rounded-xl border border-[#2a475e]/40">
                <p className="text-lg text-white font-semibold">Игры не найдены</p>
                <p className="text-sm text-[#8f98a0] mt-1">
                  Попробуй изменить запрос или загрузи свою HTML-игру через кнопку сверху.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredGames.map((game) => {
                  const inLibrary = libraryIds.includes(game.id);
                  const playedSec = playtimeMap[game.id] || 0;
                  return (
                    <div
                      key={game.id}
                      onClick={() => setSelectedGameId(game.id)}
                      className="group bg-[#171a21] rounded-xl overflow-hidden border border-[#2a475e]/50 hover:border-[#66c0f4] shadow-lg hover:shadow-[#66c0f4]/10 transition flex flex-col cursor-pointer"
                    >
                      <div
                        className={`h-36 bg-gradient-to-br ${game.bannerGradient} p-4 flex flex-col justify-between relative`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2 py-0.5 text-[11px] font-semibold rounded bg-black/50 text-[#66c0f4]">
                            {game.genre}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {playedSec > 0 && (
                              <span className="px-2 py-0.5 text-[11px] font-semibold rounded bg-black/60 text-[#a4d007] flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {formatPlaytime(playedSec)}
                              </span>
                            )}
                            {inLibrary && (
                              <span className="px-2 py-0.5 text-[11px] font-bold rounded bg-[#5c7e10] text-white flex items-center gap-1">
                                <Check className="w-3 h-3" /> В библиотеке
                              </span>
                            )}
                          </div>
                        </div>
                        <h3 className="text-xl font-extrabold text-white group-hover:text-[#66c0f4] transition drop-shadow">
                          {game.title}
                        </h3>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                        <p className="text-xs sm:text-sm text-[#acb2b8] line-clamp-2">
                          {game.tagline}
                        </p>

                        <div
                          className="flex items-center justify-between gap-2 pt-2 border-t border-[#2a475e]/40"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            onClick={() => setPlayingGame(game)}
                            className="flex-1 py-2 px-3 rounded bg-[#5c7e10] hover:bg-[#75b022] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            Играть
                          </button>

                          <button
                            onClick={() => toggleLibrary(game.id)}
                            title={inLibrary ? 'Убрать из библиотеки' : 'Добавить в библиотеку'}
                            className={`p-2 rounded border transition cursor-pointer ${
                              inLibrary
                                ? 'bg-[#2a475e] text-[#66c0f4] border-[#66c0f4]/50'
                                : 'bg-[#1b2838] hover:bg-[#2a475e] text-[#c7d5e0] border-[#2a475e]'
                            }`}
                          >
                            {inLibrary ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <Plus className="w-4 h-4" />
                            )}
                          </button>

                          <button
                            onClick={() => handleDownloadGame(game)}
                            title="Скачать HTML-файл"
                            className="p-2 rounded bg-[#1b2838] hover:bg-[#2a475e] text-[#66c0f4] border border-[#2a475e] transition cursor-pointer"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : activeTab === 'library' ? (
          <div className="space-y-5">
            <div className="bg-[#171a21] p-4 rounded-xl border border-[#2a475e]/50 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-white">Моя библиотека</h1>
                <p className="text-xs sm:text-sm text-[#8f98a0]">
                  Хранилище IndexedDB: {customStoredGames.length} загруж. ({totalDbSizeText})
                </p>
              </div>

              <div className="px-3.5 py-2 rounded-lg bg-[#101822] border border-[#2a475e] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#a4d007]" />
                <div>
                  <span className="text-[11px] text-[#8f98a0] block leading-none">
                    Всего в играх
                  </span>
                  <span className="text-sm font-extrabold text-white">
                    {formatPlaytime(totalPlaytimeSeconds)}
                  </span>
                </div>
              </div>
            </div>

            {libraryGames.length === 0 ? (
              <div className="text-center py-16 bg-[#171a21] rounded-xl border border-[#2a475e]/50 space-y-3">
                <p className="text-lg font-semibold text-white">В библиотеке пока пусто</p>
                <p className="text-sm text-[#8f98a0]">
                  Открой любую игру в Магазине и нажми «Добавить в библиотеку».
                </p>
                <button
                  onClick={() => setActiveTab('store')}
                  className="px-4 py-2 rounded-md bg-[#66c0f4] text-[#171a21] font-bold text-sm cursor-pointer"
                >
                  Перейти в Магазин
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {libraryGames.map((game) => {
                  const playedSec = playtimeMap[game.id] || 0;
                  return (
                    <div
                      key={game.id}
                      className="bg-[#171a21] p-4 rounded-xl border border-[#2a475e]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#66c0f4]/60 transition"
                    >
                      <div
                        onClick={() => setSelectedGameId(game.id)}
                        className="flex items-center gap-4 cursor-pointer"
                      >
                        <div
                          className={`w-14 h-14 sm:w-16 sm:h-16 rounded-lg bg-gradient-to-br ${game.bannerGradient} flex items-center justify-center shrink-0`}
                        >
                          <Gamepad2 className="w-7 h-7 text-white/90" />
                        </div>
                        <div>
                          <h3 className="font-bold text-white text-lg hover:text-[#66c0f4] transition">
                            {game.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#8f98a0] mt-0.5">
                            <span>{game.genre}</span>
                            <span>•</span>
                            <span className="text-[#a4d007] font-semibold flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              Вы сыграли: {formatPlaytime(playedSec)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => setPlayingGame(game)}
                          className="px-4 py-2 rounded-md bg-[#5c7e10] hover:bg-[#75b022] text-white text-sm font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          <Play className="w-4 h-4 fill-current" />
                          Запустить
                        </button>

                        <button
                          onClick={() => handleDownloadGame(game)}
                          className="px-3 py-2 rounded-md bg-[#2a475e] hover:bg-[#3a607e] text-white text-sm font-medium flex items-center gap-1.5 cursor-pointer"
                        >
                          <Download className="w-4 h-4" />
                          Скачать
                        </button>

                        <button
                          onClick={() => toggleLibrary(game.id)}
                          className="px-3 py-2 rounded-md bg-[#1b2838] hover:bg-red-950/60 text-[#8f98a0] hover:text-red-400 text-sm transition cursor-pointer"
                        >
                          Убрать
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto bg-[#171a21] p-5 sm:p-6 rounded-xl border border-[#2a475e]/60 shadow-xl space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-white mb-1">
                  Загрузить HTML-игру
                </h1>
                <p className="text-xs sm:text-sm text-[#8f98a0]">
                  Игры сохраняются в большое хранилище <span className="text-[#66c0f4]">IndexedDB</span>{' '}
                  (поддерживает десятки и сотни мегабайт, включая 3D-игры с текстурами).
                </p>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-[#101822] border border-[#2a475e] text-right shrink-0">
                <div className="flex items-center gap-1 text-[11px] text-[#66c0f4] font-semibold">
                  <Database className="w-3.5 h-3.5" />
                  <span>IndexedDB</span>
                </div>
                <div className="text-xs text-white font-bold">
                  {isDbLoaded ? `${customStoredGames.length} игр • ${totalDbSizeText}` : '...'}
                </div>
              </div>
            </div>

            <form onSubmit={handleAddCustomGame} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-[#66c0f4] mb-1.5">
                  1. Файл игры (.html) *
                </label>
                <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-[#2a475e] hover:border-[#66c0f4] rounded-lg bg-[#101822] cursor-pointer transition text-center">
                  <Upload className="w-7 h-7 text-[#66c0f4] mb-2" />
                  <span className="text-sm font-medium text-white">
                    {uploadFileName
                      ? `Выбран файл: ${uploadFileName}`
                      : 'Нажми, чтобы выбрать .html файл'}
                  </span>
                  <span className="text-xs text-[#8f98a0] mt-1">
                    Без лимита в 5 МБ — подходят тяжёлые Three.js / Canvas / офлайн-игры
                  </span>
                  <input
                    type="file"
                    accept=".html,.htm,text/html"
                    onChange={handleFileSelect}
                    className="hidden"
                    required
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#8f98a0] mb-1">
                    Название игры *
                  </label>
                  <input
                    type="text"
                    required
                    value={uploadTitle}
                    onChange={(e) => setUploadTitle(e.target.value)}
                    placeholder="Например: CS2 Browser Edition"
                    className="w-full px-3 py-2 rounded bg-[#101822] border border-[#2a475e] text-white text-sm focus:outline-none focus:border-[#66c0f4]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#8f98a0] mb-1">
                    Жанр
                  </label>
                  <input
                    type="text"
                    value={uploadGenre}
                    onChange={(e) => setUploadGenre(e.target.value)}
                    placeholder="Шутер / Гонки / Аркада"
                    className="w-full px-3 py-2 rounded bg-[#101822] border border-[#2a475e] text-white text-sm focus:outline-none focus:border-[#66c0f4]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#8f98a0] mb-1">
                  Краткий слоган (для карточки в магазине)
                </label>
                <input
                  type="text"
                  value={uploadTagline}
                  onChange={(e) => setUploadTagline(e.target.value)}
                  placeholder="Коротко в одну строчку о чём игра"
                  className="w-full px-3 py-2 rounded bg-[#101822] border border-[#2a475e] text-white text-sm focus:outline-none focus:border-[#66c0f4]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#8f98a0] mb-1">
                  Подробное описание (для страницы игры)
                </label>
                <textarea
                  rows={4}
                  value={uploadDescription}
                  onChange={(e) => setUploadDescription(e.target.value)}
                  placeholder="Расскажи про геймплей, режимы, оружие или управление..."
                  className="w-full px-3 py-2 rounded bg-[#101822] border border-[#2a475e] text-white text-sm focus:outline-none focus:border-[#66c0f4]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#8f98a0] mb-1">
                    Автор / Студия
                  </label>
                  <input
                    type="text"
                    value={uploadDeveloper}
                    onChange={(e) => setUploadDeveloper(e.target.value)}
                    className="w-full px-3 py-2 rounded bg-[#101822] border border-[#2a475e] text-white text-sm focus:outline-none focus:border-[#66c0f4]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#8f98a0] mb-1">
                    Управление
                  </label>
                  <input
                    type="text"
                    value={uploadControls}
                    onChange={(e) => setUploadControls(e.target.value)}
                    className="w-full px-3 py-2 rounded bg-[#101822] border border-[#2a475e] text-white text-sm focus:outline-none focus:border-[#66c0f4]"
                  />
                </div>
              </div>

              {uploadSuccessMsg && (
                <div className="p-3 rounded bg-[#5c7e10]/30 border border-[#5c7e10] text-[#a4d007] text-sm font-medium">
                  {uploadSuccessMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={!uploadRawHtml || isSavingGame}
                className="w-full py-3 rounded-md font-bold text-white bg-gradient-to-r from-[#75b022] to-[#588a1b] hover:from-[#8ed629] hover:to-[#6aa621] disabled:opacity-40 transition cursor-pointer"
              >
                {isSavingGame ? 'Сохранение в IndexedDB...' : 'Опубликовать игру в SteamHTML'}
              </button>
            </form>
          </div>
        )}
      </main>

      {/* МОДАЛЬНОЕ ОКНО ЗАПУСКА HTML-ИГРЫ С ЖИВЫМ ТАЙМЕРОМ */}
      {playingGame && (
        <div className="fixed inset-0 z-50 bg-black/90 flex flex-col">
          <div className="h-12 bg-[#171a21] border-b border-[#2a475e] px-3 sm:px-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Gamepad2 className="w-5 h-5 text-[#66c0f4] shrink-0" />
              <span className="font-bold text-white text-sm sm:text-base truncate">
                {playingGame.title}
              </span>
              <span className="px-2 py-0.5 rounded bg-[#101822] text-[#a4d007] text-xs font-semibold flex items-center gap-1 shrink-0">
                <Clock className="w-3 h-3" />
                {formatPlaytime(playtimeMap[playingGame.id] || 0)}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => handleDownloadGame(playingGame)}
                className="px-2.5 py-1.5 rounded bg-[#2a475e] hover:bg-[#3b6280] text-xs text-white flex items-center gap-1 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Скачать</span>
              </button>

              <button
                onClick={() => setIsFullscreen((v) => !v)}
                className="p-1.5 rounded bg-[#2a475e] hover:bg-[#3b6280] text-white cursor-pointer"
                title="Развернуть / Свернуть рамку"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </button>

              <button
                onClick={() => {
                  setPlayingGame(null);
                  setIsFullscreen(false);
                }}
                className="px-3 py-1.5 rounded bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
                Закрыть
              </button>
            </div>
          </div>

          <div
            className={`flex-1 flex items-center justify-center ${
              isFullscreen ? 'p-0' : 'p-2 sm:p-6'
            }`}
          >
            <iframe
              src={playingGame.htmlUrl}
              title={playingGame.title}
              className={`w-full h-full bg-black ${
                isFullscreen ? '' : 'max-w-5xl rounded-lg border border-[#2a475e] shadow-2xl'
              }`}
              sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-forms"
            />
          </div>
        </div>
      )}
    </div>
  );
}
