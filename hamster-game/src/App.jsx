import React, { useState, useEffect, useRef } from 'react';
import {
  Zap,
  Pickaxe,
  Rocket,
  Trophy,
  Gift,
  Coins,
  TrendingUp,
  Flame,
  Shield,
  Users,
  Briefcase,
  Award,
  CheckCircle2,
  X
} from 'lucide-react';

// --- ДАННЫЕ ИГРЫ ---

const LEAGUES = [
  { name: 'Bronze', label: 'Бронза', min: 0, color: 'from-amber-700 to-amber-500' },
  { name: 'Silver', label: 'Серебро', min: 5000, color: 'from-slate-400 to-slate-200' },
  { name: 'Gold', label: 'Золото', min: 25000, color: 'from-yellow-500 to-amber-300' },
  { name: 'Platinum', label: 'Платина', min: 100000, color: 'from-cyan-400 to-blue-300' },
  { name: 'Diamond', label: 'Алмаз', min: 500000, color: 'from-indigo-400 to-purple-300' },
  { name: 'Epic', label: 'Эпик', min: 2000000, color: 'from-fuchsia-500 to-pink-400' },
  { name: 'Legendary', label: 'Легенда', min: 10000000, color: 'from-rose-500 to-orange-400' },
  { name: 'Master', label: 'Мастер', min: 50000000, color: 'from-emerald-400 to-teal-300' },
  { name: 'Grandmaster', label: 'Грандмастер', min: 100000000, color: 'from-violet-500 to-indigo-400' },
  { name: 'Lord', label: 'Лорд', min: 500000000, color: 'from-amber-300 via-yellow-400 to-orange-500' },
];

const INITIAL_CARDS = [
  // Markets (Рынки)
  { id: 'fan_tokens', category: 'markets', name: 'Fan Tokens', baseCost: 500, baseProfit: 180, icon: '🎟️' },
  { id: 'staking', category: 'markets', name: 'Staking', baseCost: 1200, baseProfit: 400, icon: '🔒' },
  { id: 'btc_pairs', category: 'markets', name: 'BTC Pairs', baseCost: 2500, baseProfit: 850, icon: '₿' },
  { id: 'eth_pairs', category: 'markets', name: 'ETH Pairs', baseCost: 3000, baseProfit: 950, icon: 'Ξ' },
  { id: 'margin_x10', category: 'markets', name: 'Margin Trading x10', baseCost: 6000, baseProfit: 1800, icon: '📈' },
  { id: 'derivatives', category: 'markets', name: 'Derivatives', baseCost: 12000, baseProfit: 3400, icon: '⚡' },

  // PR & Team (PR и Команда)
  { id: 'support_team', category: 'pr', name: 'Support Team', baseCost: 400, baseProfit: 140, icon: '🎧' },
  { id: 'hamster_book', category: 'pr', name: 'HamsterBook', baseCost: 900, baseProfit: 320, icon: '📘' },
  { id: 'x_account', category: 'pr', name: 'X (Twitter)', baseCost: 1800, baseProfit: 600, icon: '🐦' },
  { id: 'cointelegraph', category: 'pr', name: 'Cointelegraph', baseCost: 4500, baseProfit: 1400, icon: '📰' },
  { id: 'ceo', category: 'pr', name: 'CEO', baseCost: 8000, baseProfit: 2500, icon: '🐹' },
  { id: 'security_team', category: 'pr', name: 'Security Team', baseCost: 15000, baseProfit: 4200, icon: '🛡️' },

  // Legal (Лицензии)
  { id: 'kyc', category: 'legal', name: 'KYC', baseCost: 600, baseProfit: 200, icon: '🪪' },
  { id: 'kyb', category: 'legal', name: 'KYB', baseCost: 1500, baseProfit: 520, icon: '🏢' },
  { id: 'legal_opinion', category: 'legal', name: 'Legal Opinion', baseCost: 3500, baseProfit: 1100, icon: '⚖️' },
  { id: 'sec_transp', category: 'legal', name: 'SEC Transparency', baseCost: 7500, baseProfit: 2200, icon: '📜' },
  { id: 'license_uae', category: 'legal', name: 'License UAE', baseCost: 20000, baseProfit: 5800, icon: '🇦🇪' },
  { id: 'license_europe', category: 'legal', name: 'License Europe', baseCost: 35000, baseProfit: 9500, icon: '🇪🇺' },

  // Specials (Особые)
  { id: 'top10_cmc', category: 'specials', name: 'Top 10 Global Ranking', baseCost: 5000, baseProfit: 1900, icon: '🏆' },
  { id: 'hamster_youtube', category: 'specials', name: 'Hamster YouTube Channel', baseCost: 10000, baseProfit: 3600, icon: '▶️' },
  { id: 'ton_integration', category: 'specials', name: 'TON Integration', baseCost: 25000, baseProfit: 8200, icon: '💎' },
  { id: 'web3_academy', category: 'specials', name: 'Web3 Academy', baseCost: 50000, baseProfit: 15000, icon: '🎓' },
];

const DAILY_REWARDS = [500, 1000, 2500, 5000, 15000, 25000, 100000];

const formatNumber = (num) => {
  if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
  if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
  if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K';
  return Math.floor(num).toLocaleString('ru-RU');
};

export default function App() {
  // --- СОСТОЯНИЕ ИГРЫ ---
  const [coins, setCoins] = useState(1000);
  const [totalEarned, setTotalEarned] = useState(1000);
  const [energy, setEnergy] = useState(1000);
  const [multitapLevel, setMultitapLevel] = useState(1);
  const [energyLimitLevel, setEnergyLimitLevel] = useState(1);
  const [cardLevels, setCardLevels] = useState({});

  // Бусты и бонусы
  const [freeEnergyLeft, setFreeEnergyLeft] = useState(3);
  const [turboActive, setTurboActive] = useState(false);
  const [turboTimeLeft, setTurboTimeLeft] = useState(0);
  const [turboLeftToday, setTurboLeftToday] = useState(3);
  const [dailyStreak, setDailyStreak] = useState(0);
  const [dailyClaimedToday, setDailyClaimedToday] = useState(false);

  // Навигация и UI
  const [activeTab, setActiveTab] = useState('exchange'); // exchange | mine | boosts | earn
  const [mineCategory, setMineCategory] = useState('markets');
  const [clicks, setClicks] = useState([]);
  const [coinTilt, setCoinTilt] = useState({ x: 0, y: 0 });
  const [isPressed, setIsPressed] = useState(false);
  const [offlineProfitModal, setOfflineProfitModal] = useState(0);

  const coinRef = useRef(null);

  // Расчетные характеристики
  const maxEnergy = 1000 + (energyLimitLevel - 1) * 500;
  const tapPower = multitapLevel * (turboActive ? 5 : 1);
  const multitapCost = 1000 * Math.pow(2, multitapLevel - 1);
  const energyLimitCost = 1000 * Math.pow(2, energyLimitLevel - 1);

  const profitPerHour = INITIAL_CARDS.reduce((sum, card) => {
    const lvl = cardLevels[card.id] || 0;
    if (lvl === 0) return sum;
    return sum + Math.floor(card.baseProfit * Math.pow(1.25, lvl - 1));
  }, 0);

  const currentLeagueIndex = LEAGUES.reduce(
    (acc, league, idx) => (totalEarned >= league.min ? idx : acc),
    0
  );
  const currentLeague = LEAGUES[currentLeagueIndex];
  const nextLeague = LEAGUES[currentLeagueIndex + 1];

  const leagueProgress = nextLeague
    ? Math.min(
        100,
        Math.max(
          0,
          ((totalEarned - currentLeague.min) / (nextLeague.min - currentLeague.min)) * 100
        )
      )
    : 100;

  // --- ЗАГРУЗКА И СОХРАНЕНИЕ (LOCALSTORAGE) ---
  useEffect(() => {
    const saved = localStorage.getItem('hamster_kombat_save_v1');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        const now = Date.now();
        const elapsedSec = Math.max(0, Math.floor((now - (data.lastSaved || now)) / 1000));

        // Офлайн прибыль (максимум за 3 часа)
        const cappedSec = Math.min(elapsedSec, 3 * 3600);
        const savedPph = data.profitPerHour || 0;
        const offlineEarned = Math.floor((savedPph / 3600) * cappedSec);

        // Восстановление энергии за время отсутствия
        const savedMaxEnergy = 1000 + ((data.energyLimitLevel || 1) - 1) * 500;
        const restoredEnergy = Math.min(savedMaxEnergy, (data.energy || 0) + elapsedSec * 3);

        setCoins((data.coins || 0) + offlineEarned);
        setTotalEarned((data.totalEarned || 0) + offlineEarned);
        setEnergy(restoredEnergy);
        setMultitapLevel(data.multitapLevel || 1);
        setEnergyLimitLevel(data.energyLimitLevel || 1);
        setCardLevels(data.cardLevels || {});
        setDailyStreak(data.dailyStreak || 0);

        const today = new Date().toDateString();
        if (data.lastDay === today) {
          setFreeEnergyLeft(data.freeEnergyLeft ?? 3);
          setTurboLeftToday(data.turboLeftToday ?? 3);
          setDailyClaimedToday(data.dailyClaimedToday ?? false);
        } else {
          setFreeEnergyLeft(3);
          setTurboLeftToday(3);
          setDailyClaimedToday(false);
        }

        if (offlineEarned > 10) {
          setOfflineProfitModal(offlineEarned);
        }
      } catch (e) {
        console.error('Ошибка загрузки сохранения', e);
      }
    }
  }, []);

  useEffect(() => {
    const saveState = () => {
      const payload = {
        coins,
        totalEarned,
        energy,
        multitapLevel,
        energyLimitLevel,
        cardLevels,
        profitPerHour,
        freeEnergyLeft,
        turboLeftToday,
        dailyStreak,
        dailyClaimedToday,
        lastDay: new Date().toDateString(),
        lastSaved: Date.now(),
      };
      localStorage.setItem('hamster_kombat_save_v1', JSON.stringify(payload));
    };

    const interval = setInterval(saveState, 3000);
    window.addEventListener('beforeunload', saveState);
    return () => {
      clearInterval(interval);
      window.removeEventListener('beforeunload', saveState);
    };
  }, [
    coins,
    totalEarned,
    energy,
    multitapLevel,
    energyLimitLevel,
    cardLevels,
    profitPerHour,
    freeEnergyLeft,
    turboLeftToday,
    dailyStreak,
    dailyClaimedToday,
  ]);

  // --- ИГРОВОЙ ЦИКЛ (ПАССИВНЫЙ ДОХОД + ЭНЕРГИЯ + ТУРБО) ---
  useEffect(() => {
    const timer = setInterval(() => {
      // Регенерация энергии (+3 в секунду)
      setEnergy((prev) => Math.min(maxEnergy, prev + 3));

      // Пассивный доход в секунду
      if (profitPerHour > 0) {
        const perSec = profitPerHour / 3600;
        setCoins((prev) => prev + perSec);
        setTotalEarned((prev) => prev + perSec);
      }

      // Таймер Турбо
      setTurboTimeLeft((prev) => {
        if (prev <= 1) {
          setTurboActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [maxEnergy, profitPerHour]);

  // --- ОБРАБОТКА НАЖАТИЯ НА ХОМЯКА ---
  const handleCoinPointerDown = (e) => {
    if (!turboActive && energy < tapPower) return;

    if (!turboActive) {
      setEnergy((prev) => Math.max(0, prev - tapPower));
    }

    setCoins((prev) => prev + tapPower);
    setTotalEarned((prev) => prev + tapPower);
    setIsPressed(true);

    // 3D-наклон монеты относительно точки клика
    if (coinRef.current) {
      const rect = coinRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) / (rect.width / 2);
      const deltaY = (e.clientY - centerY) / (rect.height / 2);

      setCoinTilt({
        x: -deltaY * 18,
        y: deltaX * 18,
      });
    }

    // Всплывающие цифры +X
    const id = Date.now() + Math.random();
    const offsetX = (Math.random() - 0.5) * 30;
    setClicks((prev) => [
      ...prev.slice(-15),
      { id, x: e.clientX + offsetX, y: e.clientY - 20, value: tapPower },
    ]);

    setTimeout(() => {
      setClicks((prev) => prev.filter((item) => item.id !== id));
    }, 850);
  };

  const handleCoinPointerUp = () => {
    setIsPressed(false);
    setCoinTilt({ x: 0, y: 0 });
  };

  // --- ПОКУПКА КАРТОЧЕК И БУСТОВ ---
  const getCardCost = (card) => {
    const lvl = cardLevels[card.id] || 0;
    return Math.floor(card.baseCost * Math.pow(1.45, lvl));
  };

  const getCardNextProfit = (card) => {
    const lvl = cardLevels[card.id] || 0;
    return Math.floor(card.baseProfit * Math.pow(1.25, lvl));
  };

  const buyCard = (card) => {
    const cost = getCardCost(card);
    if (coins < cost) return;
    setCoins((prev) => prev - cost);
    setCardLevels((prev) => ({
      ...prev,
      [card.id]: (prev[card.id] || 0) + 1,
    }));
  };

  const activateFullEnergy = () => {
    if (freeEnergyLeft <= 0 || energy >= maxEnergy) return;
    setEnergy(maxEnergy);
    setFreeEnergyLeft((prev) => prev - 1);
  };

  const activateTurbo = () => {
    if (turboLeftToday <= 0 || turboActive) return;
    setTurboActive(true);
    setTurboTimeLeft(15);
    setTurboLeftToday((prev) => prev - 1);
    setActiveTab('exchange');
  };

  const buyMultitap = () => {
    if (coins < multitapCost) return;
    setCoins((prev) => prev - multitapCost);
    setMultitapLevel((prev) => prev + 1);
  };

  const buyEnergyLimit = () => {
    if (coins < energyLimitCost) return;
    setCoins((prev) => prev - energyLimitCost);
    setEnergyLimitLevel((prev) => prev + 1);
    setEnergy((prev) => prev + 500);
  };

  const claimDailyReward = () => {
    if (dailyClaimedToday) return;
    const reward = DAILY_REWARDS[dailyStreak % DAILY_REWARDS.length];
    setCoins((prev) => prev + reward);
    setTotalEarned((prev) => prev + reward);
    setDailyStreak((prev) => prev + 1);
    setDailyClaimedToday(true);
  };

  return (
    <div className="min-h-screen bg-[#0c0d12] text-white flex justify-center select-none font-sans overflow-hidden">
      {/* Стили анимации всплывающих цифр */}
      <style>{`
        @keyframes floatUp {
          0% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-95px) scale(1.25);
          }
        }
        .animate-float-up {
          animation: floatUp 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* Всплывающие +X поверх всего экрана */}
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        {clicks.map((click) => (
          <div
            key={click.id}
            style={{ left: click.x, top: click.y }}
            className="animate-float-up fixed -translate-x-1/2 font-extrabold text-3xl text-amber-300 drop-shadow-[0_2px_10px_rgba(251,191,36,0.8)]"
          >
            +{click.value}
          </div>
        ))}
      </div>

      {/* Модальное окно офлайн-прибыли */}
      {offlineProfitModal > 0 && (
        <div className="fixed inset-0 z-40 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1b1e29] border border-amber-400/30 rounded-3xl p-6 max-w-sm w-full text-center shadow-[0_0_50px_rgba(245,158,11,0.25)] relative">
            <button
              onClick={() => setOfflineProfitModal(0)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-amber-500/20 flex items-center justify-center text-3xl">
              🐹
            </div>
            <h3 className="text-xl font-bold mb-1">Биржа работала без вас!</h3>
            <p className="text-sm text-slate-400 mb-4">
              Ваши карточки принесли пассивный доход пока вас не было:
            </p>
            <div className="flex items-center justify-center gap-2 text-3xl font-black text-amber-400 mb-6">
              <Coins className="w-8 h-8" />
              +{formatNumber(offlineProfitModal)}
            </div>
            <button
              onClick={() => setOfflineProfitModal(0)}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-bold text-lg shadow-lg active:scale-95 transition"
            >
              Спасибо, Hamster!
            </button>
          </div>
        </div>
      )}

      {/* Основной контейнер (мобильный формат) */}
      <div className="w-full max-w-md bg-[#12141c] flex flex-col justify-between h-screen relative shadow-2xl border-x border-white/5">
        {/* ВЕРХНЯЯ ПАНЕЛЬ ПРОФИЛЯ И ЛИГИ */}
        <header className="px-4 pt-4 pb-2">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-300 p-0.5 shadow-md">
                <div className="w-full h-full bg-[#1a1d28] rounded-[10px] flex items-center justify-center text-xl">
                  🐹
                </div>
              </div>
              <div>
                <div className="text-sm font-bold flex items-center gap-1.5">
                  Hamster CEO
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold">
                    PRO
                  </span>
                </div>
                <div className="text-xs text-slate-400 flex items-center gap-1">
                  <Trophy className="w-3 h-3 text-amber-400" />
                  {currentLeague.label} ({currentLeagueIndex + 1}/{LEAGUES.length})
                </div>
              </div>
            </div>

            {/* Прибыль в час */}
            <div className="bg-[#1c1f2b] border border-white/10 rounded-2xl px-3 py-1.5 flex items-center gap-2">
              <div className="text-right">
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">
                  Прибыль в час
                </div>
                <div className="text-sm font-bold text-amber-400 flex items-center justify-end gap-1">
                  <Coins className="w-3.5 h-3.5" />+{formatNumber(profitPerHour)}
                </div>
              </div>
            </div>
          </div>

          {/* Прогресс-бар лиги */}
          <div className="w-full bg-[#1d202c] h-2 rounded-full overflow-hidden p-0.5 border border-white/5">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${currentLeague.color} transition-all duration-300`}
              style={{ width: `${leagueProgress}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>{currentLeague.label}</span>
            <span>
              {nextLeague
                ? `До ${nextLeague.label}: ${formatNumber(nextLeague.min - totalEarned)}`
                : 'Максимальная лига'}
            </span>
          </div>
        </header>

        {/* ОСНОВНОЙ КОНТЕНТ ВКЛАДОК */}
        <main className="flex-1 overflow-y-auto px-4 pb-4 flex flex-col">
          {/* --- ВКЛАДКА 1: БИРЖА (ГЛАВНЫЙ ЭКРАН) --- */}
          {activeTab === 'exchange' && (
            <div className="flex-1 flex flex-col justify-between py-2">
              {/* Мини-карточки статистики */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-[#1a1d28] rounded-2xl p-2.5 text-center border border-white/5">
                  <div className="text-[10px] text-amber-400 font-medium">Прибыль за тап</div>
                  <div className="text-sm font-bold mt-0.5 flex items-center justify-center gap-1">
                    <Coins className="w-3.5 h-3.5 text-amber-400" />+{tapPower}
                  </div>
                </div>
                <div className="bg-[#1a1d28] rounded-2xl p-2.5 text-center border border-white/5">
                  <div className="text-[10px] text-indigo-400 font-medium">Для апа лиги</div>
                  <div className="text-sm font-bold mt-0.5">
                    {nextLeague ? formatNumber(nextLeague.min) : 'MAX'}
                  </div>
                </div>
                <div className="bg-[#1a1d28] rounded-2xl p-2.5 text-center border border-white/5">
                  <div className="text-[10px] text-emerald-400 font-medium">Пассив / сек</div>
                  <div className="text-sm font-bold mt-0.5">
                    +{(profitPerHour / 3600).toFixed(1)}
                  </div>
                </div>
              </div>

              {/* Счетчик монет */}
              <div className="text-center my-3">
                {turboActive && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-xs font-extrabold uppercase tracking-wider mb-2 animate-pulse shadow-lg">
                    <Flame className="w-3.5 h-3.5" /> Турбо x5 ({turboTimeLeft}с)
                  </div>
                )}
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-300 to-amber-600 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.5)] text-slate-950 font-black text-xl">
                    $
                  </div>
                  <span className="text-4xl sm:text-5xl font-black tracking-tight tabular-nums">
                    {Math.floor(coins).toLocaleString('ru-RU')}
                  </span>
                </div>
              </div>

              {/* ГЛАВНАЯ 3D МОНЕТА С ХОМЯКОМ */}
              <div className="flex-1 flex items-center justify-center my-2">
                <div
                  ref={coinRef}
                  onPointerDown={handleCoinPointerDown}
                  onPointerUp={handleCoinPointerUp}
                  onPointerLeave={handleCoinPointerUp}
                  style={{
                    transform: `perspective(900px) rotateX(${coinTilt.x}deg) rotateY(${coinTilt.y}deg) scale(${
                      isPressed ? 0.95 : 1
                    })`,
                  }}
                  className={`relative w-64 h-64 sm:w-72 sm:h-72 rounded-full cursor-pointer transition-transform duration-75 flex items-center justify-center ${
                    turboActive
                      ? 'shadow-[0_0_70px_rgba(244,63,94,0.65)]'
                      : 'shadow-[0_0_55px_rgba(245,158,11,0.3)]'
                  }`}
                >
                  {/* Внешнее золотое кольцо */}
                  <div
                    className={`w-full h-full rounded-full p-3 bg-gradient-to-b ${
                      turboActive
                        ? 'from-rose-400 via-orange-500 to-amber-600'
                        : 'from-amber-300 via-amber-500 to-yellow-700'
                    }`}
                  >
                    {/* Внутренний диск */}
                    <div className="w-full h-full rounded-full bg-gradient-to-b from-[#252a40] via-[#171a29] to-[#0f111a] border-4 border-amber-400/40 flex flex-col items-center justify-center relative overflow-hidden">
                      {/* Блики */}
                      <div className="absolute -top-10 -left-10 w-40 h-40 bg-amber-300/15 rounded-full blur-2xl pointer-events-none" />
                      <div className="absolute bottom-2 right-4 w-28 h-28 bg-indigo-500/20 rounded-full blur-xl pointer-events-none" />

                      {/* Хомяк CEO */}
                      <div className="text-[115px] sm:text-[130px] leading-none drop-shadow-[0_12px_20px_rgba(0,0,0,0.75)] pointer-events-none transform -translate-y-1">
                        🐹
                      </div>
                      <div className="px-3 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-[11px] font-bold tracking-widest text-amber-300 uppercase mt-1">
                        CEO COIN
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Шкала энергии и кнопка Boost */}
              <div className="mt-2">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-sm">
                    <Zap className="w-5 h-5 text-amber-400 fill-amber-400" />
                    <span>
                      {Math.floor(energy)} / {maxEnergy}
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveTab('boosts')}
                    className="flex items-center gap-1.5 text-sm font-bold text-amber-300 hover:text-amber-200 transition"
                  >
                    <Rocket className="w-4 h-4 text-rose-400" />
                    Boost
                  </button>
                </div>
                <div className="w-full h-3 bg-[#1c1f2c] rounded-full overflow-hidden p-0.5 border border-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-300 transition-all duration-150"
                    style={{ width: `${(energy / maxEnergy) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* --- ВКЛАДКА 2: MINE (КАРТОЧКИ ПАССИВНОГО ДОХОДА) --- */}
          {activeTab === 'mine' && (
            <div className="flex-1 flex flex-col pt-2">
              <div className="text-center mb-3">
                <h2 className="text-xl font-extrabold">Прокачка биржи</h2>
                <p className="text-xs text-slate-400">
                  Покупайте карточки для увеличения пассивного дохода в час
                </p>
              </div>

              {/* Категории */}
              <div className="grid grid-cols-4 gap-1.5 bg-[#1a1d28] p-1 rounded-2xl mb-3 border border-white/5">
                {[
                  { id: 'markets', label: 'Рынки' },
                  { id: 'pr', label: 'PR и Команда' },
                  { id: 'legal', label: 'Лицензии' },
                  { id: 'specials', label: 'Особые' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setMineCategory(cat.id)}
                    className={`py-2 px-1 rounded-xl text-xs font-bold transition ${
                      mineCategory === cat.id
                        ? 'bg-amber-500 text-slate-950 shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Сетка карточек */}
              <div className="grid grid-cols-2 gap-2.5 pb-4">
                {INITIAL_CARDS.filter((c) => c.category === mineCategory).map((card) => {
                  const level = cardLevels[card.id] || 0;
                  const cost = getCardCost(card);
                  const nextProfit = getCardNextProfit(card);
                  const canAfford = coins >= cost;

                  return (
                    <button
                      key={card.id}
                      onClick={() => buyCard(card)}
                      disabled={!canAfford}
                      className={`bg-[#1a1d28] rounded-2xl p-3 text-left border transition flex flex-col justify-between ${
                        canAfford
                          ? 'border-white/10 hover:border-amber-400/50 active:scale-[0.98]'
                          : 'border-white/5 opacity-60 cursor-not-allowed'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <span className="text-3xl">{card.icon}</span>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/5 text-slate-300">
                            lvl {level}
                          </span>
                        </div>
                        <div className="font-bold text-sm leading-tight mb-1">{card.name}</div>
                        <div className="text-[11px] text-slate-400">Прибыль в час</div>
                        <div className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                          +{formatNumber(nextProfit)}
                        </div>
                      </div>

                      <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between">
                        <span className="text-xs font-extrabold text-amber-400 flex items-center gap-1">
                          <Coins className="w-3.5 h-3.5" />
                          {formatNumber(cost)}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Купить
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* --- ВКЛАДКА 3: BOOSTS (УСИЛИТЕЛИ) --- */}
          {activeTab === 'boosts' && (
            <div className="flex-1 flex flex-col pt-2 space-y-4">
              <div className="text-center">
                <div className="text-xs text-slate-400 uppercase tracking-wider">Ваш баланс</div>
                <div className="text-3xl font-black text-amber-400 mt-1">
                  {Math.floor(coins).toLocaleString('ru-RU')}
                </div>
              </div>

              {/* Бесплатные ежедневные бусты */}
              <div>
                <h3 className="text-sm font-bold text-slate-300 mb-2">
                  Бесплатные ежедневные усилители
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={activateFullEnergy}
                    disabled={freeEnergyLeft <= 0 || energy >= maxEnergy}
                    className="bg-[#1a1d28] border border-white/10 rounded-2xl p-3.5 flex items-center gap-3 text-left disabled:opacity-50 hover:border-amber-400/40 transition"
                  >
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                      <Zap className="w-6 h-6 fill-amber-400" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">Full Energy</div>
                      <div className="text-xs text-slate-400">{freeEnergyLeft}/3 доступно</div>
                    </div>
                  </button>

                  <button
                    onClick={activateTurbo}
                    disabled={turboLeftToday <= 0 || turboActive}
                    className="bg-[#1a1d28] border border-white/10 rounded-2xl p-3.5 flex items-center gap-3 text-left disabled:opacity-50 hover:border-rose-400/40 transition"
                  >
                    <div className="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center text-rose-400">
                      <Flame className="w-6 h-6 fill-rose-400" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">Turbo x5</div>
                      <div className="text-xs text-slate-400">{turboLeftToday}/3 доступно</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Платные улучшения */}
              <div>
                <h3 className="text-sm font-bold text-slate-300 mb-2">Усилители</h3>
                <div className="space-y-2.5">
                  <button
                    onClick={buyMultitap}
                    disabled={coins < multitapCost}
                    className="w-full bg-[#1a1d28] border border-white/10 rounded-2xl p-4 flex items-center justify-between disabled:opacity-50 hover:border-amber-400/40 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-indigo-500/20 flex items-center justify-center text-2xl">
                        👆
                      </div>
                      <div className="text-left">
                        <div className="font-bold text-sm">Multitap</div>
                        <div className="text-xs text-slate-400">
                          +1 монета за тап • Уровень {multitapLevel}
                        </div>
                      </div>
                    </div>
                    <div className="font-extrabold text-sm text-amber-400 flex items-center gap-1">
                      <Coins className="w-4 h-4" />
                      {formatNumber(multitapCost)}
                    </div>
                  </button>

                  <button
                    onClick={buyEnergyLimit}
                    disabled={coins < energyLimitCost}
                    className="w-full bg-[#1a1d28] border border-white/10 rounded-2xl p-4 flex items-center justify-between disabled:opacity-50 hover:border-amber-400/40 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-emerald-500/20 flex items-center justify-center text-2xl">
                        🔋
                      </div>
                      <div className="text-left">
                        <div className="font-bold text-sm">Energy Limit</div>
                        <div className="text-xs text-slate-400">
                          +500 к запасу энергии • Уровень {energyLimitLevel}
                        </div>
                      </div>
                    </div>
                    <div className="font-extrabold text-sm text-amber-400 flex items-center gap-1">
                      <Coins className="w-4 h-4" />
                      {formatNumber(energyLimitCost)}
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* --- ВКЛАДКА 4: EARN (ЕЖЕДНЕВНЫЕ НАГРАДЫ) --- */}
          {activeTab === 'earn' && (
            <div className="flex-1 flex flex-col pt-2">
              <div className="text-center mb-4">
                <div className="w-14 h-14 mx-auto mb-2 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                  <Gift className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-extrabold">Ежедневная награда</h2>
                <p className="text-xs text-slate-400">
                  Заходите каждый день, чтобы забирать бонусные монеты
                </p>
              </div>

              <div className="grid grid-cols-4 gap-2 mb-4">
                {DAILY_REWARDS.map((reward, index) => {
                  const currentDayIndex = dailyStreak % DAILY_REWARDS.length;
                  const isCompleted = index < currentDayIndex || (index === currentDayIndex && dailyClaimedToday);
                  const isToday = index === currentDayIndex && !dailyClaimedToday;

                  return (
                    <div
                      key={index}
                      className={`rounded-2xl p-2.5 text-center border ${
                        isCompleted
                          ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                          : isToday
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.3)]'
                          : 'bg-[#1a1d28] border-white/5 text-slate-400'
                      } ${index === 6 ? 'col-span-2' : ''}`}
                    >
                      <div className="text-[11px] font-bold mb-1">День {index + 1}</div>
                      <div className="flex justify-center my-1">
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <Coins className="w-5 h-5 text-amber-400" />
                        )}
                      </div>
                      <div className="text-xs font-extrabold">{formatNumber(reward)}</div>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={claimDailyReward}
                disabled={dailyClaimedToday}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-extrabold text-base shadow-lg disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 transition"
              >
                {dailyClaimedToday ? 'Награда на сегодня получена' : 'Забрать награду'}
              </button>
            </div>
          )}
        </main>

        {/* НИЖНЯЯ ПАНЕЛЬ НАВИГАЦИИ */}
        <nav className="px-3 pb-3 pt-1">
          <div className="bg-[#1a1d28] border border-white/10 rounded-2xl p-1.5 grid grid-cols-4 gap-1">
            {[
              { id: 'exchange', label: 'Биржа', icon: Coins },
              { id: 'mine', label: 'Mine', icon: Pickaxe },
              { id: 'boosts', label: 'Boost', icon: Rocket },
              { id: 'earn', label: 'Earn', icon: Gift },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center py-2 rounded-xl transition ${
                    active
                      ? 'bg-[#282d3f] text-amber-400 shadow-inner'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-5 h-5 mb-1" />
                  <span className="text-[11px] font-bold">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}