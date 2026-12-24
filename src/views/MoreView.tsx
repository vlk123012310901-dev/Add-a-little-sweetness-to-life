import { useState } from 'react';
import {
  ChevronRight,
  MapPin,
  Moon,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { DESSERT_ITEMS, FLAVOR_GROUPS, SHOPS } from '../data/desserts';
import type { CityFilter } from '../types';

interface MoreViewProps {
  theme: 'light' | 'dark';
  onSetTheme: (theme: 'light' | 'dark') => void;
  savedShopsCount: number;
  savedDessertsCount: number;
  reviewsCount: number;
  reservationsCount: number;
  onJumpToCity: (city: CityFilter) => void;
  onGoFlavors: () => void;
  onResetAllData: () => void;
}

export function MoreView({
  theme,
  onSetTheme,
  savedShopsCount,
  savedDessertsCount,
  reviewsCount,
  reservationsCount,
  onJumpToCity,
  onGoFlavors,
  onResetAllData,
}: MoreViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col">
      <header className="px-5 lg:px-8 pt-4 lg:pt-7 pb-4 border-b border-outline-variant/25 space-y-1">
        <h1 className="font-headline text-2xl lg:text-[28px] font-semibold text-on-surface">
          更多設定與導覽
        </h1>
        <p className="font-body text-sm text-on-surface-variant">
          管理你的台灣甜點地圖偏好、主題配色與探索紀錄
        </p>
      </header>

      <main className="px-5 lg:px-8 pt-6 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Theme Selector */}
            <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/25 space-y-4">
              <div className="space-y-1">
                <h2 className="font-headline text-lg font-semibold text-on-surface">
                  外觀配色
                </h2>
                <p className="font-body text-xs text-on-surface-variant">
                  依據閱讀環境切換暖米白淺色或濃可可深色主題
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  aria-pressed={theme === 'light'}
                  onClick={() => onSetTheme('light')}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border font-label text-sm font-medium transition-colors cursor-pointer ${
                    theme === 'light'
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-low text-on-surface border-outline-variant/30 hover:bg-secondary-container'
                  }`}
                >
                  <Sun className="w-4 h-4" aria-hidden="true" />
                  <span>淺色模式</span>
                </button>
                <button
                  type="button"
                  aria-pressed={theme === 'dark'}
                  onClick={() => onSetTheme('dark')}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border font-label text-sm font-medium transition-colors cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-low text-on-surface border-outline-variant/30 hover:bg-secondary-container'
                  }`}
                >
                  <Moon className="w-4 h-4" aria-hidden="true" />
                  <span>深色模式</span>
                </button>
              </div>
            </section>

            {/* Quick City Guide */}
            <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/25 space-y-3">
              <h2 className="font-headline text-lg font-semibold text-on-surface">
                快速切換城市地圖
              </h2>
              <div className="divide-y divide-outline-variant/20">
                {(
                  [
                    { city: '台北', desc: '大安青田街老宅提拉米蘇、赤峰街茶菓' },
                    { city: '台中', desc: '草悟道現烤舒芙蕾、大甲芋泥千層' },
                    { city: '台南', desc: '中西區紅磚老屋昭和布丁與可麗露' },
                  ] as { city: CityFilter; desc: string }[]
                ).map((entry) => (
                  <button
                    key={entry.city}
                    type="button"
                    onClick={() => onJumpToCity(entry.city)}
                    className="w-full py-3 flex items-center justify-between gap-3 text-left hover:text-primary transition-colors cursor-pointer group"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <MapPin
                        className="w-4 h-4 text-primary mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <span className="block font-title text-sm font-semibold text-on-surface group-hover:text-primary">
                          {entry.city}甜點散步地圖
                        </span>
                        <span className="block font-body text-xs text-on-surface-variant truncate">
                          {entry.desc}
                        </span>
                      </div>
                    </div>
                    <ChevronRight
                      className="w-4 h-4 text-on-surface-variant shrink-0 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Personal Explorer Summary */}
            <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/25 space-y-4">
              <h2 className="font-headline text-lg font-semibold text-on-surface">
                你的甜點探索紀錄
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-surface-container-low p-3.5 space-y-0.5">
                  <span className="block font-display text-2xl font-semibold text-primary tabular-nums">
                    {savedShopsCount}
                  </span>
                  <span className="block font-body text-xs text-on-surface-variant">
                    收藏店家
                  </span>
                </div>
                <div className="rounded-lg bg-surface-container-low p-3.5 space-y-0.5">
                  <span className="block font-display text-2xl font-semibold text-primary tabular-nums">
                    {savedDessertsCount}
                  </span>
                  <span className="block font-body text-xs text-on-surface-variant">
                    收藏甜點
                  </span>
                </div>
                <div className="rounded-lg bg-surface-container-low p-3.5 space-y-0.5">
                  <span className="block font-display text-2xl font-semibold text-primary tabular-nums">
                    {reviewsCount}
                  </span>
                  <span className="block font-body text-xs text-on-surface-variant">
                    社群評論總數
                  </span>
                </div>
                <div className="rounded-lg bg-surface-container-low p-3.5 space-y-0.5">
                  <span className="block font-display text-2xl font-semibold text-primary tabular-nums">
                    {reservationsCount}
                  </span>
                  <span className="block font-body text-xs text-on-surface-variant">
                    座位預約紀錄
                  </span>
                </div>
              </div>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                目前收錄 {SHOPS.length} 間特色甜點店、{FLAVOR_GROUPS.length} 大風味分類、
                {DESSERT_ITEMS.length} 款主打品項。所有收藏、評論與預約紀錄均儲存於本機瀏覽器。
              </p>
              <button
                type="button"
                onClick={onGoFlavors}
                className="w-full py-2.5 px-4 rounded-full bg-secondary-container text-on-secondary-container font-label text-xs font-medium hover:bg-surface-variant transition-colors cursor-pointer"
              >
                前往依口味探索甜點
              </button>
            </section>

            {/* Reset Data */}
            <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/25 space-y-3">
              <h2 className="font-headline text-lg font-semibold text-on-surface">
                重設資料
              </h2>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                將收藏店家、收藏甜點、新增評論與預約紀錄恢復為初始預設狀態。
              </p>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-surface-container text-error hover:bg-error-container hover:text-on-error-container font-label text-xs font-medium transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>恢復預設資料</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetAllData();
                      setConfirmReset(false);
                    }}
                    className="px-4 py-2 rounded-full bg-error text-on-error font-label text-xs font-medium cursor-pointer"
                  >
                    確定重設
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-4 py-2 rounded-full bg-surface-container text-on-surface-variant font-label text-xs font-medium cursor-pointer"
                  >
                    取消
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
