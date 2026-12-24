import { useMemo, useState } from 'react';
import { CalendarClock, ChevronRight, Heart, Trash2 } from 'lucide-react';
import { DESSERT_ITEMS, SHOP_MENUS, SHOPS } from '../data/desserts';
import { DessertImage } from '../components/DessertImage';
import { getFlavorBadgeClass } from '../components/FlavorIcon';
import type { DessertItem, Reservation } from '../types';

interface SavedViewProps {
  savedShopIds: string[];
  onToggleSaveShop: (shopId: string) => void;
  savedDessertIds: string[];
  onToggleSaveDessert: (dessertId: string) => void;
  reservations: Reservation[];
  onCancelReservation: (reservationId: string) => void;
  onOpenShopDetail: (shopId: string) => void;
  onGoExplore: () => void;
  onGoFlavors: () => void;
}

type SavedSectionTab = 'shops' | 'desserts' | 'reservations';

export function SavedView({
  savedShopIds,
  onToggleSaveShop,
  savedDessertIds,
  onToggleSaveDessert,
  reservations,
  onCancelReservation,
  onOpenShopDetail,
  onGoExplore,
  onGoFlavors,
}: SavedViewProps) {
  const [section, setSection] = useState<SavedSectionTab>('shops');

  const savedShops = useMemo(
    () => SHOPS.filter((s) => savedShopIds.includes(s.id)),
    [savedShopIds]
  );

  // Deduplicate desserts across primary list and per-shop menus
  const savedDesserts = useMemo(() => {
    const map = new Map<string, DessertItem>();
    for (const item of DESSERT_ITEMS) {
      map.set(item.id, item);
    }
    for (const items of Object.values(SHOP_MENUS)) {
      for (const item of items) {
        if (!map.has(item.id)) map.set(item.id, item);
      }
    }
    return savedDessertIds
      .map((id) => map.get(id))
      .filter((x): x is DessertItem => Boolean(x));
  }, [savedDessertIds]);

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col">
      <header className="px-5 lg:px-8 pt-4 lg:pt-7 pb-4 border-b border-outline-variant/25 space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h1 className="font-headline text-2xl lg:text-[28px] font-semibold text-on-surface">
            已收藏清單
          </h1>
          <span className="font-mono text-xs text-on-surface-variant tabular-nums">
            共 {savedShops.length + savedDesserts.length} 項
          </span>
        </div>

        <div
          className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-container"
          role="tablist"
          aria-label="切換收藏類別"
        >
          {(
            [
              { id: 'shops', label: `店家 (${savedShops.length})` },
              { id: 'desserts', label: `甜點 (${savedDesserts.length})` },
              { id: 'reservations', label: `預約 (${reservations.length})` },
            ] as { id: SavedSectionTab; label: string }[]
          ).map((tab) => {
            const selected = section === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSection(tab.id)}
                className={`px-4 py-1.5 rounded-full font-label text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selected
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="px-5 lg:px-8 pt-6 pb-12 lg:pb-16">
        {section === 'shops' && (
          <>
            {savedShops.length === 0 ? (
              <div className="bg-surface-container-low rounded-xl p-10 text-center space-y-3 border border-outline-variant/25">
                <p className="font-body text-sm text-on-surface-variant">
                  尚未收藏任何甜點店家
                </p>
                <button
                  type="button"
                  onClick={onGoExplore}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-xs font-medium cursor-pointer hover:bg-primary-container transition-colors"
                >
                  前往探索地圖
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedShops.map((shop) => (
                  <article
                    key={shop.id}
                    onClick={() => onOpenShopDetail(shop.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onOpenShopDetail(shop.id);
                      }
                    }}
                    className="bg-surface-container-lowest rounded-xl p-3.5 shadow-sm border border-outline-variant/25 flex items-center gap-3.5 hover:border-primary/50 transition-colors cursor-pointer"
                  >
                    <DessertImage
                      src={shop.image}
                      alt={shop.name}
                      className="w-20 h-20 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <h2 className="font-title text-base font-semibold text-on-surface truncate">
                            {shop.name}
                          </h2>
                          <span className="font-label text-[11px] px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container shrink-0">
                            {shop.flavor}
                          </span>
                        </div>
                        <button
                          type="button"
                          aria-label={`取消收藏 ${shop.name}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleSaveShop(shop.id);
                          }}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-primary hover:bg-secondary-container transition-colors shrink-0 cursor-pointer"
                        >
                          <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="font-body text-xs text-on-surface-variant truncate">
                        {shop.signature}
                      </p>
                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <span className="font-label text-[11px] text-tertiary">
                          {shop.district} · {shop.hoursShort}
                        </span>
                        <span className="inline-flex items-center font-mono text-xs text-on-surface-variant tabular-nums">
                          ★ {shop.rating}
                          <ChevronRight className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}

        {section === 'desserts' && (
          <>
            {savedDesserts.length === 0 ? (
              <div className="bg-surface-container-low rounded-xl p-10 text-center space-y-3 border border-outline-variant/25">
                <p className="font-body text-sm text-on-surface-variant">
                  尚未收藏任何甜點品項
                </p>
                <button
                  type="button"
                  onClick={onGoFlavors}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-xs font-medium cursor-pointer hover:bg-primary-container transition-colors"
                >
                  依口味瀏覽甜點
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedDesserts.map((item) => (
                  <article
                    key={item.id}
                    className="bg-surface-container-lowest rounded-xl p-3.5 shadow-sm border border-outline-variant/25 flex items-start gap-3.5"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenShopDetail(item.shopId)}
                      className="w-20 h-20 rounded-lg overflow-hidden shrink-0 cursor-pointer"
                    >
                      <DessertImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </button>
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                          <h2 className="font-title text-base font-semibold text-on-surface">
                            {item.name}
                          </h2>
                          <span
                            className={`font-label text-[11px] px-2 py-0.5 rounded-full ${getFlavorBadgeClass(
                              item.flavor
                            )}`}
                          >
                            {item.flavor}
                          </span>
                        </div>
                        <button
                          type="button"
                          aria-label={`取消收藏 ${item.name}`}
                          onClick={() => onToggleSaveDessert(item.id)}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-primary hover:bg-secondary-container transition-colors shrink-0 cursor-pointer"
                        >
                          <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="font-body text-xs text-on-surface-variant">
                        {item.desc}
                      </p>
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenShopDetail(item.shopId)}
                          className="font-label text-xs text-tertiary hover:underline cursor-pointer"
                        >
                          {item.shop} · {item.district}
                        </button>
                        <span className="font-mono text-xs text-primary tabular-nums font-medium">
                          NT$ {item.price}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}

        {section === 'reservations' && (
          <>
            {reservations.length === 0 ? (
              <div className="bg-surface-container-low rounded-xl p-10 text-center space-y-3 border border-outline-variant/25">
                <p className="font-body text-sm text-on-surface-variant">
                  目前沒有座位預約紀錄
                </p>
                <button
                  type="button"
                  onClick={onGoExplore}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-xs font-medium cursor-pointer hover:bg-primary-container transition-colors"
                >
                  挑選想造訪的店家
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reservations.map((res) => (
                  <article
                    key={res.id}
                    className="bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-outline-variant/25 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <button
                          type="button"
                          onClick={() => onOpenShopDetail(res.shopId)}
                          className="font-title text-base font-semibold text-on-surface hover:text-primary hover:underline cursor-pointer text-left"
                        >
                          {res.shopName}
                        </button>
                        <div className="flex items-center gap-1.5 font-mono text-xs text-primary tabular-nums">
                          <CalendarClock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {res.date} · {res.time}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onCancelReservation(res.id)}
                        aria-label={`取消 ${res.shopName} 預約`}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-error hover:bg-error-container hover:text-on-error-container transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="font-body text-xs text-on-surface-variant">
                      {res.guests} 位 · {res.name}（{res.phone}）
                    </p>
                    {res.note && (
                      <p className="font-body text-xs text-on-surface bg-surface-container-low rounded-lg px-3 py-2">
                        備註：{res.note}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
