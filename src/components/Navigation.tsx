import { Bookmark, Compass, Moon, MoreHorizontal, Store, Sun } from 'lucide-react';
import type { NavTab } from '../types';

interface NavigationProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  savedCount: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof Compass }[] = [
  { id: 'explore', label: '探索地圖', icon: Compass },
  { id: 'flavors', label: '店家清單', icon: Store },
  { id: 'saved', label: '已收藏', icon: Bookmark },
  { id: 'more', label: '更多', icon: MoreHorizontal },
];

export function DesktopHeader({
  activeTab,
  onSelectTab,
  theme,
  onToggleTheme,
}: Omit<NavigationProps, 'savedCount'>) {
  return (
    <header className="hidden lg:block sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-outline-variant/30">
      <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onSelectTab('explore')}
          className="font-headline text-xl font-semibold tracking-tight text-on-surface hover:text-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          台灣甜點地圖
        </button>

        <nav aria-label="主要導覽" className="flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-2 font-label text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-primary font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[17px] h-0.5 bg-primary rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? '切換深色模式' : '切換淺色模式'}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-surface-container text-on-surface hover:bg-secondary-container hover:text-on-secondary-container transition-colors text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>深色模式</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                <span>淺色模式</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export function MobileBottomNav({
  activeTab,
  onSelectTab,
  savedCount,
}: Pick<NavigationProps, 'activeTab' | 'onSelectTab' | 'savedCount'>) {
  return (
    <nav
      aria-label="主要導覽"
      className="lg:hidden sticky bottom-0 z-30 bg-surface-container-lowest/95 backdrop-blur-md border-t border-outline-variant/30 px-4 py-2"
    >
      <ul className="grid grid-cols-4 items-center">
        {NAV_ITEMS.map((item) => {
          const active = activeTab === item.id;
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative w-full min-h-[48px] flex flex-col items-center justify-center gap-1 py-1 transition-colors cursor-pointer ${
                  active
                    ? 'text-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                <span className="relative inline-flex items-center justify-center">
                  <Icon
                    className="w-5 h-5"
                    strokeWidth={active ? 2.4 : 1.8}
                    aria-hidden="true"
                  />
                  {item.id === 'saved' && savedCount > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-primary text-on-primary text-[10px] leading-4 font-mono tabular-nums text-center">
                      {savedCount}
                    </span>
                  )}
                </span>
                <span className="font-label text-[11px] leading-[14px] font-medium whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
