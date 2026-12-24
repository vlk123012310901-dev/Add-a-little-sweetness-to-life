import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CalendarClock,
  Check,
  Clock,
  Heart,
  MapPin,
  Navigation,
  PenLine,
  Star,
  ThumbsUp,
  X,
} from 'lucide-react';
import { SHOP_MENUS, TIME_SLOTS } from '../data/desserts';
import { DessertImage } from '../components/DessertImage';
import { getFlavorBadgeClass } from '../components/FlavorIcon';
import type { FlavorCategory, Reservation, Review, Shop } from '../types';

interface ShopDetailViewProps {
  shop: Shop;
  isSaved: boolean;
  onToggleSaveShop: (shopId: string) => void;
  savedDessertIds: string[];
  onToggleSaveDessert: (dessertId: string) => void;
  reviews: Review[];
  onToggleLikeReview: (reviewId: string) => void;
  onAddReview: (payload: {
    shopId: string;
    rating: number;
    comment: string;
    item: string;
    author?: string;
  }) => void;
  reservations: Reservation[];
  onAddReservation: (payload: Omit<Reservation, 'id' | 'createdAt'>) => void;
  onBack: () => void;
}

const MENU_FLAVORS: { value: 'all' | FlavorCategory; label: string }[] = [
  { value: 'all', label: '全部口味' },
  { value: '咖啡酒香', label: '咖啡酒香' },
  { value: '茶韻抹茶', label: '茶韻抹茶' },
  { value: '香草焦糖', label: '香草焦糖' },
  { value: '芋泥果香', label: '芋泥乳香' },
];

type ReviewFilter = 'latest' | 'highest' | 'photo';

export function ShopDetailView({
  shop,
  isSaved,
  onToggleSaveShop,
  savedDessertIds,
  onToggleSaveDessert,
  reviews,
  onToggleLikeReview,
  onAddReview,
  reservations,
  onAddReservation,
  onBack,
}: ShopDetailViewProps) {
  const [menuFlavor, setMenuFlavor] = useState<'all' | FlavorCategory>('all');
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('latest');
  const [showComposer, setShowComposer] = useState(false);
  const [selectedStars, setSelectedStars] = useState(5);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewItem, setReviewItem] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [showReserveSheet, setShowReserveSheet] = useState(false);

  // Reservation form state
  const [resDate, setResDate] = useState('2026-12-26');
  const [resTime, setResTime] = useState('15:00');
  const [resGuests, setResGuests] = useState(2);
  const [resName, setResName] = useState('');
  const [resPhone, setResPhone] = useState('');
  const [resNote, setResNote] = useState('');

  const menuItems = SHOP_MENUS[shop.id] ?? [];

  const filteredMenu = useMemo(() => {
    if (menuFlavor === 'all') return menuItems;
    return menuItems.filter((item) => item.flavor === menuFlavor);
  }, [menuItems, menuFlavor]);

  const shopReviews = useMemo(
    () => reviews.filter((r) => r.shopId === shop.id),
    [reviews, shop.id]
  );

  const displayedReviews = useMemo(() => {
    const items = [...shopReviews];
    if (reviewFilter === 'highest') {
      items.sort((a, b) => b.rating - a.rating);
    } else if (reviewFilter === 'photo') {
      return items.filter((r) => Boolean(r.photo));
    }
    return items;
  }, [shopReviews, reviewFilter]);

  const shopReservations = useMemo(
    () => reservations.filter((r) => r.shopId === shop.id),
    [reservations, shop.id]
  );

  const extraCount = Math.max(0, shopReviews.length - 3);
  const displayReviewCount = shop.reviewCount + extraCount;

  const handleDirections = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shop.address);
      }
      setToastMsg(`已複製地址：${shop.address}（${shop.transit}）`);
    } catch {
      setToastMsg(`已開啟 ${shop.address} 路線導航（${shop.transit}）`);
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    onAddReview({
      shopId: shop.id,
      rating: selectedStars,
      comment: reviewComment.trim(),
      item: reviewItem || '現場品嚐心得',
      author: reviewAuthor.trim() || '甜點旅人',
    });
    setReviewComment('');
    setReviewAuthor('');
    setReviewItem('');
    setSelectedStars(5);
    setShowComposer(false);
    setToastMsg('感謝分享！你的評論已成功發佈。');
  };

  const handleConfirmReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resName.trim()) return;
    onAddReservation({
      shopId: shop.id,
      shopName: shop.name,
      date: resDate,
      time: resTime,
      guests: resGuests,
      name: resName.trim(),
      phone: resPhone.trim() || '未填寫',
      note: resNote.trim(),
    });
    setShowReserveSheet(false);
    setToastMsg(
      `已為你登記 ${resDate} ${resTime}（${resGuests} 位）座位預約，可於「已收藏」或「更多」查看紀錄。`
    );
    setResName('');
    setResPhone('');
    setResNote('');
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col">
      {/* Contextual Detail Header */}
      <header className="sticky top-0 lg:top-16 z-20 bg-surface/95 backdrop-blur-md px-5 lg:px-8 py-3 border-b border-outline-variant/25 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          aria-label="返回探索台灣甜點店"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant/35 transition-colors hover:bg-secondary-container hover:text-on-secondary-container cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="flex-1 min-w-0 text-center">
          <span className="font-title text-base font-semibold text-on-surface truncate block">
            {shop.name}
          </span>
        </div>

        <button
          type="button"
          aria-pressed={isSaved}
          aria-label={`${isSaved ? '取消收藏' : '收藏'} ${shop.name}`}
          onClick={() => onToggleSaveShop(shop.id)}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest text-primary border border-outline-variant/35 transition-colors hover:bg-secondary-container cursor-pointer shrink-0"
        >
          <Heart
            className="w-4 h-4"
            fill={isSaved ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </header>

      {/* Main Content */}
      <main className="px-5 lg:px-8 pt-5 pb-12 lg:pb-16">
        {/* Inline Feedback Toast Banner */}
        {toastMsg && (
          <div
            role="status"
            className="mb-5 rounded-lg bg-tertiary-container text-on-tertiary-container px-4 py-3 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-body text-xs sm:text-sm">{toastMsg}</span>
            </div>
            <button
              type="button"
              onClick={() => setToastMsg(null)}
              aria-label="關閉提示"
              className="inline-flex items-center justify-center p-1 rounded-full hover:bg-on-tertiary-container/10 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* Left Column: Shop Hero & Overview */}
          <section
            aria-labelledby="shop-title"
            className="lg:col-span-5 lg:sticky lg:top-36 space-y-5"
          >
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden shadow-sm border border-outline-variant/25">
              <DessertImage
                src={shop.image}
                alt={`${shop.name}招牌甜點`}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest/95 text-tertiary shadow-sm">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="font-label text-[11px] font-medium">
                  {shop.status} · {shop.hoursShort.replace('營業', '')}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-3">
                <h1
                  id="shop-title"
                  className="font-headline text-2xl lg:text-[28px] font-semibold text-on-surface text-balance"
                >
                  {shop.name}
                </h1>
                <div className="inline-flex items-center gap-1 shrink-0">
                  <Star
                    className="w-4 h-4 text-primary fill-current"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-on-surface tabular-nums font-medium">
                    {shop.rating}
                  </span>
                  <span className="font-body text-xs text-on-surface-variant tabular-nums">
                    ({displayReviewCount})
                  </span>
                </div>
              </div>

              <p className="font-body text-sm leading-relaxed text-on-surface-variant text-pretty">
                {shop.description}
              </p>
            </div>

            {/* Key Shop Attributes Card */}
            <article className="bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-outline-variant/25 space-y-3.5">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-primary mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div className="flex-1 min-w-0">
                  <span className="block font-title text-sm font-semibold text-on-surface">
                    {shop.address}
                  </span>
                  <span className="block font-body text-xs text-on-surface-variant tabular-nums mt-0.5">
                    {shop.transit} · {shop.distance}
                  </span>
                </div>
              </div>

              <div className="border-t border-outline-variant/20 pt-3.5 flex items-start gap-3">
                <CalendarClock
                  className="w-4 h-4 text-primary mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div className="flex-1 min-w-0">
                  <span className="block font-title text-sm font-semibold text-on-surface tabular-nums">
                    {shop.openingHours}
                  </span>
                  <span className="block font-body text-xs text-on-surface-variant mt-0.5">
                    {shop.rules}
                  </span>
                </div>
              </div>
            </article>

            {/* Primary Action Row */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleDirections}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-primary text-on-primary transition-colors hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span className="font-label text-sm font-medium whitespace-nowrap">
                  路線導航
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShowReserveSheet(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-secondary-container text-on-secondary-container transition-colors hover:bg-surface-variant focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
              >
                <CalendarClock className="w-4 h-4" aria-hidden="true" />
                <span className="font-label text-sm font-medium whitespace-nowrap">
                  預約座位
                </span>
              </button>
            </div>

            {shopReservations.length > 0 && (
              <div className="bg-surface-container-low rounded-lg px-4 py-3 border border-outline-variant/25">
                <p className="font-body text-xs text-on-surface-variant">
                  已有預約紀錄：{' '}
                  <span className="font-mono text-on-surface tabular-nums">
                    {shopReservations[0].date} {shopReservations[0].time}
                  </span>{' '}
                  · {shopReservations[0].guests} 位（{shopReservations[0].name}）
                </p>
              </div>
            )}
          </section>

          {/* Right Column: Menu Highlights + Customer Reviews */}
          <div className="lg:col-span-7 space-y-8">
            {/* Signature Menu Highlights */}
            <section aria-labelledby="menu-title" className="space-y-3.5">
              <div className="flex items-baseline justify-between gap-2">
                <h2
                  id="menu-title"
                  className="font-headline text-xl font-semibold text-on-surface"
                >
                  依口味挑選招牌甜點
                </h2>
                <span className="font-label text-xs text-on-surface-variant tabular-nums">
                  共 {filteredMenu.length} 款
                </span>
              </div>

              {/* Flavor Filter Chips */}
              <div
                className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5"
                role="group"
                aria-label="依甜點口味篩選"
              >
                {MENU_FLAVORS.map((fl) => {
                  const selected = menuFlavor === fl.value;
                  return (
                    <button
                      key={fl.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setMenuFlavor(fl.value)}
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

              {filteredMenu.length === 0 ? (
                <div className="bg-surface-container-low rounded-xl p-6 text-center space-y-2 border border-outline-variant/25">
                  <p className="font-body text-sm text-on-surface-variant">
                    本店目前沒有此口味的招牌品項
                  </p>
                  <button
                    type="button"
                    onClick={() => setMenuFlavor('all')}
                    className="font-label text-xs text-primary font-medium hover:underline cursor-pointer"
                  >
                    顯示全部品項
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredMenu.map((item) => {
                    const dessertSaved = savedDessertIds.includes(item.id);
                    return (
                      <article
                        key={item.id}
                        className="bg-surface-container-lowest rounded-xl p-3 shadow-sm border border-outline-variant/25 flex items-center gap-3"
                      >
                        <DessertImage
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-lg object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                              <h3 className="font-title text-sm font-semibold text-on-surface">
                                {item.name}
                              </h3>
                              <span
                                className={`font-label text-[11px] px-2 py-0.5 rounded-full shrink-0 whitespace-nowrap ${getFlavorBadgeClass(
                                  item.flavor
                                )}`}
                              >
                                {item.menuFlavorLabel ?? item.flavor}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="font-mono text-xs text-primary font-medium tabular-nums">
                                NT$ {item.price}
                              </span>
                              <button
                                type="button"
                                onClick={() => onToggleSaveDessert(item.id)}
                                aria-label={`${dessertSaved ? '取消收藏' : '收藏'} ${item.name}`}
                                aria-pressed={dessertSaved}
                                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-container-low text-primary hover:bg-secondary-container transition-colors cursor-pointer"
                              >
                                <Heart
                                  className="w-3.5 h-3.5"
                                  fill={dessertSaved ? 'currentColor' : 'none'}
                                  aria-hidden="true"
                                />
                              </button>
                            </div>
                          </div>
                          <p className="font-body text-xs text-on-surface-variant">
                            {item.desc}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Customer Reviews & Rating Summary */}
            <section aria-labelledby="reviews-title" className="space-y-4">
              <div className="flex items-baseline justify-between gap-2">
                <h2
                  id="reviews-title"
                  className="font-headline text-xl font-semibold text-on-surface"
                >
                  甜點迷真實評論
                </h2>
                <button
                  type="button"
                  onClick={() => setShowComposer((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-secondary-container text-on-secondary-container hover:bg-surface-variant transition-colors font-label text-xs font-medium cursor-pointer whitespace-nowrap"
                >
                  <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>寫評論</span>
                </button>
              </div>

              {/* Rating Summary Box */}
              <article className="bg-surface-container-lowest rounded-xl p-4 sm:p-5 shadow-sm border border-outline-variant/25 space-y-4">
                <div className="flex items-center gap-5">
                  <div className="text-center pr-5 border-r border-outline-variant/30 shrink-0">
                    <span className="block font-display text-3xl font-semibold text-primary tabular-nums">
                      {shop.rating}
                    </span>
                    <span className="block font-body text-xs text-on-surface-variant tabular-nums mt-0.5">
                      {displayReviewCount} 則評論
                    </span>
                  </div>
                  <div className="flex-1 space-y-2">
                    {shop.ratingBreakdown.map((row) => (
                      <div key={row.star} className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-on-surface-variant w-3 tabular-nums">
                          {row.star}
                        </span>
                        <div className="flex-1 h-2 rounded-full bg-surface-container overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              row.star === 5
                                ? 'bg-primary'
                                : row.star === 4
                                ? 'bg-primary/70'
                                : 'bg-primary/40'
                            }`}
                            style={{ width: `${row.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Highlight Tags */}
                <div className="flex flex-wrap gap-2">
                  {shop.highlightTags.map((tag) => (
                    <span
                      key={tag}
                      className="font-label text-[11px] px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>

              {/* Inline Review Composer */}
              {showComposer && (
                <form
                  onSubmit={handleSubmitReview}
                  className="bg-surface-container-lowest rounded-xl p-4 sm:p-5 shadow-sm border border-primary/45 space-y-3.5"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-title text-sm font-semibold text-on-surface">
                      分享你的品嚐心得
                    </span>
                    <div
                      className="flex items-center gap-1"
                      role="group"
                      aria-label="選擇星等"
                    >
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setSelectedStars(num)}
                          aria-label={`${num} 顆星`}
                          className="p-1 text-primary cursor-pointer transition-transform hover:scale-110"
                        >
                          <Star
                            className="w-5 h-5"
                            fill={num <= selectedStars ? 'currentColor' : 'none'}
                            aria-hidden="true"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={reviewAuthor}
                      onChange={(e) => setReviewAuthor(e.target.value)}
                      placeholder="你的暱稱（選填，預設：甜點旅人）"
                      className="w-full rounded-lg bg-surface-container-low border border-outline-variant/40 px-3 py-2 font-body text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
                    />
                    <select
                      value={reviewItem}
                      onChange={(e) => setReviewItem(e.target.value)}
                      className="w-full rounded-lg bg-surface-container-low border border-outline-variant/40 px-3 py-2 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
                    >
                      <option value="">選擇品嚐的甜點（選填）</option>
                      {menuItems.map((m) => (
                        <option key={m.id} value={m.name}>
                          {m.name}
                        </option>
                      ))}
                      <option value="現場品嚐心得">其他現場品嚐心得</option>
                    </select>
                  </div>

                  <textarea
                    rows={3}
                    required
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="推薦哪一款甜點或飲品？環境與口感如何呢？"
                    className="w-full rounded-lg bg-surface-container-low border border-outline-variant/40 p-3 font-body text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
                  />

                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowComposer(false)}
                      className="px-4 py-2 rounded-full bg-surface-container text-on-surface-variant font-label text-xs font-medium cursor-pointer hover:bg-surface-container-high transition-colors"
                    >
                      取消
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-full bg-primary text-on-primary font-label text-xs font-medium cursor-pointer hover:bg-primary-container transition-colors"
                    >
                      發佈評論
                    </button>
                  </div>
                </form>
              )}

              {/* Review Sort Filter Chips */}
              <div
                className="flex items-center gap-2 overflow-x-auto no-scrollbar"
                role="group"
                aria-label="排序或篩選評論"
              >
                {(
                  [
                    { value: 'latest', label: '最新評論' },
                    { value: 'highest', label: '最高評分' },
                    { value: 'photo', label: '附甜點照' },
                  ] as { value: ReviewFilter; label: string }[]
                ).map((chip) => {
                  const selected = reviewFilter === chip.value;
                  return (
                    <button
                      key={chip.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setReviewFilter(chip.value)}
                      className={`shrink-0 px-4 py-1.5 rounded-full font-label text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        selected
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-on-surface-variant hover:bg-secondary-container hover:text-on-secondary-container'
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>

              {/* Review List */}
              {displayedReviews.length === 0 ? (
                <div className="bg-surface-container-low rounded-xl p-6 text-center border border-outline-variant/25">
                  <p className="font-body text-sm text-on-surface-variant">
                    目前沒有符合篩選條件的評論
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {displayedReviews.map((rev) => (
                    <article
                      key={rev.id}
                      className="bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-outline-variant/25 space-y-3"
                    >
                      <header className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                            <span className="font-title text-sm font-semibold">
                              {rev.initials}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <span className="block font-title text-sm font-semibold text-on-surface truncate">
                              {rev.author}
                            </span>
                            <span className="block font-body text-xs text-on-surface-variant truncate">
                              {rev.item}
                            </span>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="block font-mono text-xs text-primary tabular-nums font-medium">
                            ★ {rev.rating}.0
                          </span>
                          <span className="block font-label text-[11px] text-on-surface-variant tabular-nums">
                            {rev.date}
                          </span>
                        </div>
                      </header>

                      <p className="font-body text-sm leading-relaxed text-on-surface text-pretty">
                        {rev.comment}
                      </p>

                      {rev.photo && (
                        <div className="aspect-[16/9] w-full rounded-lg overflow-hidden">
                          <DessertImage
                            src={rev.photo}
                            alt={`${rev.author} 分享的 ${rev.item}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      <footer className="flex items-center justify-between pt-0.5">
                        <button
                          type="button"
                          onClick={() => onToggleLikeReview(rev.id)}
                          aria-pressed={rev.liked}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                            rev.liked
                              ? 'bg-secondary-container text-primary'
                              : 'bg-surface-container-low text-on-surface-variant hover:bg-secondary-container/70'
                          }`}
                        >
                          <ThumbsUp
                            className="w-3.5 h-3.5"
                            fill={rev.liked ? 'currentColor' : 'none'}
                            aria-hidden="true"
                          />
                          <span className="font-label text-[11px] font-medium tabular-nums">
                            有幫助 ({rev.helpful})
                          </span>
                        </button>
                      </footer>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      {/* Reservation Modal / Bottom Sheet */}
      {showReserveSheet && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-xs p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reserve-modal-title"
          onClick={() => setShowReserveSheet(false)}
        >
          <div
            className="w-full sm:max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-6 shadow-xl border border-outline-variant/30 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 bg-outline-variant/60 rounded-full mx-auto sm:hidden" />

            <div className="flex items-start justify-between gap-3">
              <div>
                <h3
                  id="reserve-modal-title"
                  className="font-headline text-xl font-semibold text-on-surface"
                >
                  預約座位 · {shop.name}
                </h3>
                <p className="font-body text-xs text-on-surface-variant mt-1">
                  {shop.openingHours}
                </p>
              </div>
              <button
                type="button"
                aria-label="關閉預約視窗"
                onClick={() => setShowReserveSheet(false)}
                className="p-2 rounded-full bg-surface-container text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleConfirmReserve} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="font-label text-xs font-medium text-on-surface-variant">
                    預約日期
                  </span>
                  <input
                    type="date"
                    required
                    value={resDate}
                    onChange={(e) => setResDate(e.target.value)}
                    className="w-full rounded-lg bg-surface-container-low border border-outline-variant/40 px-3 py-2 font-mono text-xs text-on-surface focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-label text-xs font-medium text-on-surface-variant">
                    用餐人數
                  </span>
                  <select
                    value={resGuests}
                    onChange={(e) => setResGuests(Number(e.target.value))}
                    className="w-full rounded-lg bg-surface-container-low border border-outline-variant/40 px-3 py-2 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} 位
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="space-y-1.5">
                <span className="font-label text-xs font-medium text-on-surface-variant block">
                  選擇時段
                </span>
                <div className="flex flex-wrap gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setResTime(slot)}
                      className={`px-3 py-1.5 rounded-full font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                        resTime === slot
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-on-surface-variant hover:bg-secondary-container'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="font-label text-xs font-medium text-on-surface-variant">
                    預約人姓名
                  </span>
                  <input
                    type="text"
                    required
                    value={resName}
                    onChange={(e) => setResName(e.target.value)}
                    placeholder="王小明"
                    className="w-full rounded-lg bg-surface-container-low border border-outline-variant/40 px-3 py-2 font-body text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-label text-xs font-medium text-on-surface-variant">
                    聯絡電話
                  </span>
                  <input
                    type="tel"
                    value={resPhone}
                    onChange={(e) => setResPhone(e.target.value)}
                    placeholder="0912-345-678"
                    className="w-full rounded-lg bg-surface-container-low border border-outline-variant/40 px-3 py-2 font-mono text-xs text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="font-label text-xs font-medium text-on-surface-variant">
                  備註（選填）
                </span>
                <input
                  type="text"
                  value={resNote}
                  onChange={(e) => setResNote(e.target.value)}
                  placeholder="例如：希望靠窗座位、預留可麗露"
                  className="w-full rounded-lg bg-surface-container-low border border-outline-variant/40 px-3 py-2 font-body text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
                />
              </label>

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowReserveSheet(false)}
                  className="flex-1 py-2.5 rounded-full bg-surface-container text-on-surface-variant font-label text-sm font-medium cursor-pointer hover:bg-surface-container-high transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-full bg-primary text-on-primary font-label text-sm font-medium cursor-pointer hover:bg-primary-container transition-colors"
                >
                  確認預約
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
