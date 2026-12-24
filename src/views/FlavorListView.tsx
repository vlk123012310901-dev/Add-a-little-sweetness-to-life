import { useMemo, useState } from 'react';
import { Heart, Search } from 'lucide-react';
import {
  DESSERT_ITEMS,
  FLAVOR_GROUPS,
  FLAVOR_LIST_FILTERS,
} from '../data/desserts';
import { DessertImage } from '../components/DessertImage';
import { getFlavorBadgeClass } from '../components/FlavorIcon';
import type { FlavorCategory } from '../types';

interface FlavorListViewProps {
  savedDessertIds: string[];
  onToggleSaveDessert: (dessertId: string) => void;
  onOpenShopDetail: (shopId: string) => void;
}

export function FlavorListView({
  savedDessertIds,
  onToggleSaveDessert,
  onOpenShopDetail,
}: FlavorListViewProps) {
  const [activeFlavor, setActiveFlavor] = useState<'all' | FlavorCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const { filteredGroups, totalVisible } = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let count = 0;

    const groups = FLAVOR_GROUPS.filter(
      (g) => activeFlavor === 'all' || g.flavor === activeFlavor
    )
      .map((group) => {
        const items = DESSERT_ITEMS.filter((item) => {
          if (item.flavor !== group.flavor) return false;
          if (!q) return true;
          return (
            group.flavor.toLowerCase().includes(q) ||
            item.name.toLowerCase().includes(q) ||
            item.shop.toLowerCase().includes(q) ||
            item.district.toLowerCase().includes(q) ||
            item.desc.toLowerCase().includes(q)
          );
        });
        count += items.length;
        return { ...group, items };
      })
      .filter((g) => g.items.length > 0);

    return { filteredGroups: groups, totalVisible: count };
  }, [activeFlavor, searchQuery]);

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col">
      {/* Header: Search & Flavor Filter Chips */}
      <header className="sticky top-0 lg:top-16 z-20 bg-surface/95 backdrop-blur-md px-5 lg:px-8 pt-4 lg:pt-6 pb-3 border-b border-outline-variant/25 space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h1 className="font-headline text-2xl lg:text-[28px] font-semibold text-on-surface text-balance">
            依口味探索甜點
          </h1>
          <span className="font-mono text-xs text-on-surface-variant tabular-nums shrink-0">
            共 {totalVisible} 款
          </span>
        </div>

        <div className="lg:flex lg:items-center lg:justify-between lg:gap-6 space-y-3 lg:space-y-0">
          {/* Search Bar */}
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center w-full lg:max-w-md bg-surface-container-lowest rounded-full px-4 py-2.5 shadow-sm border border-outline-variant/35 focus-within:border-primary transition-colors"
          >
            <Search
              className="w-4 h-4 text-on-surface mr-2.5 shrink-0"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="搜尋口味、甜點名稱或店家"
              placeholder="搜尋抹茶、提拉米蘇、芋泥或店名..."
              className="w-full bg-transparent border-0 p-0 font-body text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
            />
          </form>

          {/* Flavor Category Chips */}
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 shrink-0"
            role="group"
            aria-label="依甜點口味篩選"
          >
            {FLAVOR_LIST_FILTERS.map((fl) => {
              const selected = activeFlavor === fl.value;
              return (
                <button
                  key={fl.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveFlavor(fl.value)}
                  className={`shrink-0 px-4 py-1.5 rounded-full font-label text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    selected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface-variant hover:bg-secondary-container hover:text-on-secondary-container'
                  }`}
                >
                  {fl.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content: Grouped Flavor Lists */}
      <main className="px-5 lg:px-8 pt-6 pb-12 lg:pb-16 space-y-8">
        {filteredGroups.length === 0 ? (
          <div className="bg-surface-container-low rounded-xl p-8 text-center space-y-3 border border-outline-variant/25">
            <p className="font-body text-sm text-on-surface-variant">
              找不到符合「{searchQuery}」的甜點品項
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFlavor('all');
                setSearchQuery('');
              }}
              className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-primary text-on-primary font-label text-xs font-medium cursor-pointer hover:bg-primary-container transition-colors"
            >
              顯示全部口味
            </button>
          </div>
        ) : (
          filteredGroups.map((group) => (
            <section
              key={group.flavor}
              aria-label={group.flavor}
              className="space-y-3.5"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="font-headline text-xl font-semibold text-on-surface">
                    {group.flavor}
                  </h2>
                  <span
                    className={`font-label text-[11px] font-medium px-2.5 py-0.5 rounded-full tabular-nums ${getFlavorBadgeClass(
                      group.flavor
                    )}`}
                  >
                    {group.items.length} 款
                  </span>
                </div>
                <p className="font-body text-xs text-on-surface-variant">
                  {group.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {group.items.map((item) => {
                  const isSaved = savedDessertIds.includes(item.id);
                  return (
                    <article
                      key={item.id}
                      className="bg-surface-container-lowest rounded-xl p-3.5 shadow-sm border border-outline-variant/25 flex items-start gap-3.5 hover:border-outline-variant transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenShopDetail(item.shopId)}
                        className="w-20 h-20 rounded-lg overflow-hidden shrink-0 block cursor-pointer"
                        aria-label={`查看 ${item.shop} 詳情`}
                      >
                        <DessertImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
                        />
                      </button>

                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenShopDetail(item.shopId)}
                            className="min-w-0 text-left hover:underline cursor-pointer"
                          >
                            <h3 className="font-title text-base font-semibold text-on-surface truncate">
                              {item.name}
                            </h3>
                          </button>

                          <button
                            type="button"
                            aria-label={`${isSaved ? '取消收藏' : '收藏'} ${item.name}`}
                            aria-pressed={isSaved}
                            onClick={() => onToggleSaveDessert(item.id)}
                            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-primary hover:bg-secondary-container transition-colors shrink-0 cursor-pointer"
                          >
                            <Heart
                              className="w-4 h-4"
                              fill={isSaved ? 'currentColor' : 'none'}
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        <p className="font-body text-xs leading-relaxed text-on-surface-variant text-pretty">
                          {item.desc}
                        </p>

                        <div className="flex items-center justify-between gap-2 pt-0.5">
                          <button
                            type="button"
                            onClick={() => onOpenShopDetail(item.shopId)}
                            className="font-label text-xs font-medium text-tertiary hover:underline cursor-pointer truncate"
                          >
                            {item.shop} · {item.district}
                          </button>
                          <span className="font-mono text-xs text-primary font-medium tabular-nums shrink-0">
                            NT$ {item.price}
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))
        )}
      </main>
    </div>
  );
}
