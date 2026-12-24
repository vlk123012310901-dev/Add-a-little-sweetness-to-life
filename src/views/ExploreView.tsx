import { useMemo, useRef } from 'react';
import { ChevronRight, Heart, LocateFixed, Search, Star } from 'lucide-react';
import {
  CATEGORY_CARDS,
  CITIES,
  FLAVOR_FILTERS,
  SHOPS,
} from '../data/desserts';
import { DessertImage } from '../components/DessertImage';
import { FlavorIcon } from '../components/FlavorIcon';
import type {
  CityFilter,
  DessertCategory,
  FlavorCategory,
  Shop,
} from '../types';

interface ExploreViewProps {
  activeCity: CityFilter;
  onChangeCity: (city: CityFilter) => void;
  activeFlavor: 'all' | FlavorCategory;
  onChangeFlavor: (flavor: 'all' | FlavorCategory) => void;
  activeCategory: DessertCategory;
  onChangeCategory: (category: DessertCategory) => void;
  searchQuery: string;
  onChangeSearch: (query: string) => void;
  activeShopId: string;
  onSelectActiveShop: (shopId: string) => void;
  savedShopIds: string[];
  onToggleSaveShop: (shopId: string) => void;
  onOpenShopDetail: (shopId: string) => void;
  onResetFilters: () => void;
}

export function ExploreView({
  activeCity,
  onChangeCity,
  activeFlavor,
  onChangeFlavor,
  activeCategory,
  onChangeCategory,
  searchQuery,
  onChangeSearch,
  activeShopId,
  onSelectActiveShop,
  savedShopIds,
  onToggleSaveShop,
  onOpenShopDetail,
  onResetFilters,
}: ExploreViewProps) {
  const mapSectionRef = useRef<HTMLElement | null>(null);

  const filteredShops = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SHOPS.filter((s) => {
      const matchCity = activeCity === 'all' || s.city === activeCity;
      const matchCat = activeCategory === 'all' || s.category === activeCategory;
      const matchFlavor = activeFlavor === 'all' || s.flavor === activeFlavor;
      const matchSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.district.toLowerCase().includes(q) ||
        s.flavor.toLowerCase().includes(q) ||
        s.signature.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q);
      return matchCity && matchCat && matchFlavor && matchSearch;
    });
  }, [activeCity, activeCategory, activeFlavor, searchQuery]);

  const effectiveActiveShop: Shop = useMemo(() => {
    const matchInFiltered = filteredShops.find((s) => s.id === activeShopId);
    if (matchInFiltered) return matchInFiltered;
    if (filteredShops.length > 0) return filteredShops[0];
    return SHOPS.find((s) => s.id === activeShopId) ?? SHOPS[0];
  }, [filteredShops, activeShopId]);

  const featuredShops = useMemo(
    () => SHOPS.filter((s) => s.featured),
    []
  );

  const handleFeaturedClick = (shopId: string) => {
    onSelectActiveShop(shopId);
    onOpenShopDetail(shopId);
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col">
      {/* Top Search & Filter Header */}
      <header className="px-5 lg:px-8 pt-4 lg:pt-7 pb-3 space-y-3">
        <div className="lg:flex lg:items-center lg:justify-between lg:gap-6 space-y-3 lg:space-y-0">
          {/* Search Bar */}
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center w-full lg:max-w-md bg-surface-container-lowest rounded-full px-4 py-2.5 shadow-sm border border-outline-variant/35 focus-within:border-primary transition-colors"
          >
            <Search className="w-4 h-4 text-on-surface mr-2.5 shrink-0" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onChangeSearch(e.target.value)}
              aria-label="搜尋台灣甜點店、區域或品項"
              placeholder="搜尋台北可麗露、台中舒芙蕾、台南布丁..."
              className="w-full bg-transparent border-0 p-0 font-body text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
            />
          </form>

          {/* Region Filter Chips */}
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 shrink-0"
            role="group"
            aria-label="依台灣縣市篩選"
          >
            {CITIES.map((city) => {
              const selected = activeCity === city.value;
              return (
                <button
                  key={city.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onChangeCity(city.value)}
                  className={`shrink-0 inline-flex items-center justify-center px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    selected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface-variant hover:bg-secondary-container hover:text-on-secondary-container'
                  }`}
                >
                  {city.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flavor Filter Chips */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5"
          role="group"
          aria-label="依想吃的口味在地圖篩選"
        >
          {FLAVOR_FILTERS.map((fl) => {
            const selected = activeFlavor === fl.value;
            return (
              <button
                key={fl.value}
                type="button"
                aria-pressed={selected}
                onClick={() => onChangeFlavor(fl.value)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                  selected
                    ? 'bg-secondary-container text-on-secondary-container border-secondary-container'
                    : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant/35 hover:bg-secondary-container/70 hover:text-on-secondary-container'
                }`}
              >
                <FlavorIcon
                  flavor={fl.value}
                  className={`w-3.5 h-3.5 ${
                    selected
                      ? 'text-on-secondary-container'
                      : fl.value === '茶韻抹茶'
                      ? 'text-tertiary'
                      : fl.value === 'all'
                      ? 'text-on-surface-variant'
                      : 'text-primary'
                  }`}
                />
                <span>{fl.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="px-5 lg:px-8 pt-2 pb-10 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* Left Column (Map + Categories) */}
          <div className="lg:col-span-7 space-y-7">
            {/* Interactive Flavor Map & Active Shop Preview */}
            <section
              ref={mapSectionRef}
              aria-labelledby="map-section-title"
              className="space-y-3"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h1
                  id="map-section-title"
                  className="font-headline text-2xl lg:text-[28px] font-semibold tracking-tight text-on-surface text-balance"
                >
                  台灣甜點口味地圖
                </h1>
                <span className="font-mono text-xs text-on-surface-variant tabular-nums shrink-0">
                  共 {filteredShops.length} 間店家
                </span>
              </div>

              <div className="relative w-full h-72 sm:h-80 lg:h-[360px] rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant/40 shadow-sm">
                {/* Stylized Taiwan Street & River Map SVG */}
                <svg
                  viewBox="0 0 360 288"
                  preserveAspectRatio="xMidYMid slice"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <rect width="360" height="288" className="fill-surface-container-low" />
                  <path
                    d="M0 210 Q95 186 180 205 T360 192 L360 288 L0 288 Z"
                    className="fill-secondary-container/40"
                  />
                  <circle cx="285" cy="72" r="44" className="fill-tertiary-container/15" />
                  <rect x="26" y="34" width="68" height="46" rx="10" className="fill-surface-container" />
                  <rect x="112" y="28" width="84" height="52" rx="10" className="fill-surface-container" />
                  <rect x="34" y="102" width="76" height="58" rx="10" className="fill-surface-container" />
                  <rect x="132" y="108" width="90" height="52" rx="10" className="fill-surface-container" />
                  <path
                    d="M0 88 L360 88 M0 166 L360 166 M102 0 L102 288 M218 0 L218 288"
                    stroke="currentColor"
                    strokeWidth="4"
                    className="text-surface-container-lowest"
                    fill="none"
                  />
                  <path
                    d="M0 44 L220 44 M280 0 L280 288"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-surface-container-lowest/80"
                    fill="none"
                  />
                </svg>

                {/* Reset Map Button */}
                <button
                  type="button"
                  onClick={onResetFilters}
                  aria-label="重設地圖篩選"
                  title="重設地圖篩選"
                  className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-lowest text-on-surface shadow-sm border border-outline-variant/30 transition-colors hover:bg-secondary-container hover:text-on-secondary-container cursor-pointer"
                >
                  <LocateFixed className="w-4 h-4" aria-hidden="true" />
                </button>

                {/* Interactive Flavor Map Pins */}
                {SHOPS.map((shop) => {
                  const isSelected = effectiveActiveShop.id === shop.id;
                  const matchesFlavor =
                    activeFlavor === 'all' || shop.flavor === activeFlavor;
                  const matchesCity = activeCity === 'all' || shop.city === activeCity;
                  const isVisibleOnMap = matchesFlavor && matchesCity;

                  return (
                    <button
                      key={shop.id}
                      type="button"
                      onClick={() => onSelectActiveShop(shop.id)}
                      aria-label={`${shop.flavor}，${shop.name}，${shop.district}，評分 ${shop.rating}`}
                      style={{ left: shop.pinLeft, top: shop.pinTop }}
                      className={`whitespace-nowrap absolute -translate-x-1/2 -translate-y-1/2 z-10 inline-flex items-center gap-1 px-3 py-1.5 rounded-full shadow-sm transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-primary text-on-primary scale-105 z-20'
                          : 'bg-surface-container-lowest text-on-surface border border-outline-variant/40 hover:scale-105'
                      } ${
                        !isVisibleOnMap ? 'opacity-25 pointer-events-none' : ''
                      }`}
                    >
                      <FlavorIcon
                        flavor={shop.flavor}
                        filled
                        className={`w-3.5 h-3.5 ${
                          isSelected
                            ? 'text-on-primary'
                            : shop.flavor === '茶韻抹茶'
                            ? 'text-tertiary'
                            : 'text-primary'
                        }`}
                      />
                      <span className="font-label text-[11px] font-medium tabular-nums">
                        {shop.flavor} {shop.rating}
                      </span>
                    </button>
                  );
                })}

                {/* Floating Selected Shop Mini-Card */}
                <button
                  type="button"
                  onClick={() => onOpenShopDetail(effectiveActiveShop.id)}
                  className="absolute left-3 right-3 bottom-3 z-10 bg-surface-container-lowest rounded-lg p-3 shadow-sm border border-outline-variant/35 flex items-center gap-3 text-left hover:border-primary transition-colors cursor-pointer group"
                >
                  <DessertImage
                    src={effectiveActiveShop.image}
                    alt={`${effectiveActiveShop.name}招牌甜點`}
                    className="w-16 h-16 rounded-[12px] object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <h2 className="font-title text-sm font-semibold text-on-surface truncate">
                          {effectiveActiveShop.name}
                        </h2>
                        <span className="font-label text-[11px] px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container shrink-0 whitespace-nowrap">
                          {effectiveActiveShop.flavor}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-primary tabular-nums shrink-0">
                        <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                        {effectiveActiveShop.rating}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-body text-xs text-on-surface-variant truncate">
                        {effectiveActiveShop.district} · {effectiveActiveShop.distance} ·{' '}
                        {effectiveActiveShop.hoursShort}
                      </p>
                      <span className="inline-flex items-center text-[11px] font-medium text-primary shrink-0 group-hover:translate-x-0.5 transition-transform">
                        詳情
                        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            </section>

            {/* Category Thumbnails (3-column strip) */}
            <section aria-labelledby="categories-title" className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h2
                  id="categories-title"
                  className="font-headline text-xl font-semibold text-on-surface"
                >
                  依甜點特色探索
                </h2>
                {activeCategory !== 'all' && (
                  <button
                    type="button"
                    onClick={() => onChangeCategory('all')}
                    className="font-label text-xs font-medium text-primary hover:underline cursor-pointer"
                  >
                    顯示全部
                  </button>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3 items-stretch">
                {CATEGORY_CARDS.map((card) => {
                  const selected = activeCategory === card.category;
                  return (
                    <button
                      key={card.category}
                      type="button"
                      onClick={() =>
                        onChangeCategory(selected ? 'all' : card.category)
                      }
                      className={`h-full bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm border text-left transition-all duration-150 hover:-translate-y-0.5 cursor-pointer ${
                        selected
                          ? 'border-primary ring-1 ring-primary/30'
                          : 'border-outline-variant/25'
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <DessertImage
                          src={card.image}
                          alt={card.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-2.5">
                        <span className="block font-label text-xs font-medium text-on-surface">
                          {card.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Column (Editorial Picks + Synced Shop Directory List) */}
          <div className="lg:col-span-5 space-y-7">
            {/* Popular Picks (2-column tall photo cards) */}
            <section aria-labelledby="featured-title" className="space-y-3">
              <h2
                id="featured-title"
                className="font-headline text-xl font-semibold text-on-surface"
              >
                編輯私藏必訪
              </h2>

              <div className="grid grid-cols-2 gap-3 items-stretch">
                {featuredShops.map((shop) => (
                  <article
                    key={shop.id}
                    onClick={() => handleFeaturedClick(shop.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleFeaturedClick(shop.id);
                      }
                    }}
                    className="h-full bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline-variant/25 cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 flex flex-col focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden">
                      <DessertImage
                        src={shop.image}
                        alt={`${shop.name}招牌甜點`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3 space-y-1 flex-1">
                      <div className="flex items-baseline justify-between gap-1">
                        <h3 className="font-title text-sm font-semibold text-on-surface truncate">
                          {shop.name}
                        </h3>
                        <span className="font-mono text-xs text-primary tabular-nums shrink-0">
                          {shop.rating}
                        </span>
                      </div>
                      <p className="font-body text-xs text-on-surface-variant truncate">
                        {shop.district} ·{' '}
                        {shop.id === 'taichung-souffle' ? '舒芙蕾' : '焦糖布丁'}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Synced Shop Directory List */}
            <section aria-labelledby="list-title" className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h2
                  id="list-title"
                  className="font-headline text-xl font-semibold text-on-surface"
                >
                  甜點店家清單
                </h2>
                <span className="font-body text-xs text-on-surface-variant">
                  點擊查看詳情與評論
                </span>
              </div>

              {filteredShops.length === 0 ? (
                <div className="bg-surface-container-low rounded-xl p-6 text-center space-y-3 border border-outline-variant/25">
                  <p className="font-body text-sm text-on-surface-variant">
                    目前沒有符合條件的甜點店
                  </p>
                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-primary text-on-primary font-label text-xs font-medium cursor-pointer hover:bg-primary-container transition-colors"
                  >
                    顯示全部店家
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredShops.map((shop) => {
                    const isSelected = effectiveActiveShop.id === shop.id;
                    const isSaved = savedShopIds.includes(shop.id);
                    return (
                      <article
                        key={shop.id}
                        onClick={() => {
                          onSelectActiveShop(shop.id);
                          onOpenShopDetail(shop.id);
                        }}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectActiveShop(shop.id);
                            onOpenShopDetail(shop.id);
                          }
                        }}
                        className={`bg-surface-container-lowest rounded-xl p-3 shadow-sm border ${
                          isSelected
                            ? 'border-primary'
                            : 'border-outline-variant/25 hover:border-outline-variant'
                        } flex items-center gap-3 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-primary`}
                      >
                        <DessertImage
                          src={shop.image}
                          alt={shop.name}
                          className="w-20 h-20 rounded-lg object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                              <h3 className="font-title text-base font-semibold text-on-surface truncate">
                                {shop.name}
                              </h3>
                              <span className="font-label text-[11px] px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container shrink-0 whitespace-nowrap">
                                {shop.flavor}
                              </span>
                            </div>
                            <button
                              type="button"
                              aria-label={`${isSaved ? '取消收藏' : '收藏'} ${shop.name}`}
                              aria-pressed={isSaved}
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleSaveShop(shop.id);
                              }}
                              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-primary hover:bg-secondary-container transition-colors shrink-0 cursor-pointer"
                            >
                              <Heart
                                className="w-4 h-4"
                                fill={isSaved ? 'currentColor' : 'none'}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                          <p className="font-body text-xs text-on-surface-variant truncate">
                            {shop.signature}
                          </p>
                          <div className="flex items-center justify-between gap-2 pt-0.5">
                            <span className="font-label text-[11px] font-medium text-tertiary truncate">
                              {shop.status} · {shop.district}
                            </span>
                            <span className="font-mono text-xs text-on-surface-variant tabular-nums shrink-0">
                              ★ {shop.rating} · {shop.distance}
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
