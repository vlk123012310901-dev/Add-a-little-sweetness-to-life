/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { SHOP_BY_ID, SHOPS } from './data/desserts';
import { useAppState } from './hooks/useAppState';
import { DesktopHeader, MobileBottomNav } from './components/Navigation';
import { ExploreView } from './views/ExploreView';
import { FlavorListView } from './views/FlavorListView';
import { ShopDetailView } from './views/ShopDetailView';
import { SavedView } from './views/SavedView';
import { MoreView } from './views/MoreView';
import type {
  CityFilter,
  DessertCategory,
  FlavorCategory,
  NavTab,
} from './types';

export default function App() {
  const {
    state,
    toggleSaveShop,
    toggleSaveDessert,
    toggleLikeReview,
    addReview,
    addReservation,
    cancelReservation,
    setTheme,
    resetAllData,
  } = useAppState();

  const [activeTab, setActiveTab] = useState<NavTab>('explore');
  const [selectedDetailShopId, setSelectedDetailShopId] = useState<string | null>(
    null
  );

  // Explore filter state (kept alive when switching back and forth)
  const [activeCity, setActiveCity] = useState<CityFilter>('all');
  const [activeFlavor, setActiveFlavor] = useState<'all' | FlavorCategory>('all');
  const [activeCategory, setActiveCategory] = useState<DessertCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeShopId, setActiveShopId] = useState<string>(SHOPS[0].id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab, selectedDetailShopId]);

  const handleSelectTab = (tab: NavTab) => {
    setSelectedDetailShopId(null);
    setActiveTab(tab);
  };

  const handleOpenShopDetail = (shopId: string) => {
    setActiveShopId(shopId);
    setSelectedDetailShopId(shopId);
  };

  const handleResetFilters = () => {
    setActiveCity('all');
    setActiveFlavor('all');
    setActiveCategory('all');
    setSearchQuery('');
  };

  const handleJumpToCity = (city: CityFilter) => {
    setActiveCity(city);
    setActiveFlavor('all');
    setActiveCategory('all');
    setSearchQuery('');
    setSelectedDetailShopId(null);
    setActiveTab('explore');
  };

  const detailShop = selectedDetailShopId
    ? SHOP_BY_ID[selectedDetailShopId] ?? null
    : null;

  const totalSavedCount =
    state.savedShopIds.length + state.savedDessertIds.length;

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col">
      <DesktopHeader
        activeTab={detailShop ? 'flavors' : activeTab}
        onSelectTab={handleSelectTab}
        theme={state.theme}
        onToggleTheme={() =>
          setTheme(state.theme === 'light' ? 'dark' : 'light')
        }
      />

      <div className="flex-1 bg-surface">
        {detailShop ? (
          <ShopDetailView
            shop={detailShop}
            isSaved={state.savedShopIds.includes(detailShop.id)}
            onToggleSaveShop={toggleSaveShop}
            savedDessertIds={state.savedDessertIds}
            onToggleSaveDessert={toggleSaveDessert}
            reviews={state.reviews}
            onToggleLikeReview={toggleLikeReview}
            onAddReview={addReview}
            reservations={state.reservations}
            onAddReservation={addReservation}
            onBack={() => setSelectedDetailShopId(null)}
          />
        ) : activeTab === 'explore' ? (
          <ExploreView
            activeCity={activeCity}
            onChangeCity={setActiveCity}
            activeFlavor={activeFlavor}
            onChangeFlavor={setActiveFlavor}
            activeCategory={activeCategory}
            onChangeCategory={setActiveCategory}
            searchQuery={searchQuery}
            onChangeSearch={setSearchQuery}
            activeShopId={activeShopId}
            onSelectActiveShop={setActiveShopId}
            savedShopIds={state.savedShopIds}
            onToggleSaveShop={toggleSaveShop}
            onOpenShopDetail={handleOpenShopDetail}
            onResetFilters={handleResetFilters}
          />
        ) : activeTab === 'flavors' ? (
          <FlavorListView
            savedDessertIds={state.savedDessertIds}
            onToggleSaveDessert={toggleSaveDessert}
            onOpenShopDetail={handleOpenShopDetail}
          />
        ) : activeTab === 'saved' ? (
          <SavedView
            savedShopIds={state.savedShopIds}
            onToggleSaveShop={toggleSaveShop}
            savedDessertIds={state.savedDessertIds}
            onToggleSaveDessert={toggleSaveDessert}
            reservations={state.reservations}
            onCancelReservation={cancelReservation}
            onOpenShopDetail={handleOpenShopDetail}
            onGoExplore={() => handleSelectTab('explore')}
            onGoFlavors={() => handleSelectTab('flavors')}
          />
        ) : (
          <MoreView
            theme={state.theme}
            onSetTheme={setTheme}
            savedShopsCount={state.savedShopIds.length}
            savedDessertsCount={state.savedDessertIds.length}
            reviewsCount={state.reviews.length}
            reservationsCount={state.reservations.length}
            onJumpToCity={handleJumpToCity}
            onGoFlavors={() => handleSelectTab('flavors')}
            onResetAllData={resetAllData}
          />
        )}
      </div>

      <MobileBottomNav
        activeTab={detailShop ? 'flavors' : activeTab}
        onSelectTab={handleSelectTab}
        savedCount={totalSavedCount}
      />
    </div>
  );
}
