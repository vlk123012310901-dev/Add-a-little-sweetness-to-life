import { useCallback, useEffect, useState } from 'react';
import { INITIAL_REVIEWS } from '../data/desserts';
import type { PersistedState, Reservation, Review } from '../types';

const STORAGE_KEY = 'taiwan-dessert-map-state-v1';

const DEFAULT_STATE: PersistedState = {
  savedShopIds: ['daan-tiramisu'],
  savedDessertIds: ['item-tiramisu'],
  reviews: INITIAL_REVIEWS,
  reservations: [],
  theme: 'light',
};

function loadState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      savedShopIds: Array.isArray(parsed.savedShopIds)
        ? parsed.savedShopIds
        : DEFAULT_STATE.savedShopIds,
      savedDessertIds: Array.isArray(parsed.savedDessertIds)
        ? parsed.savedDessertIds
        : DEFAULT_STATE.savedDessertIds,
      reviews:
        Array.isArray(parsed.reviews) && parsed.reviews.length > 0
          ? parsed.reviews
          : DEFAULT_STATE.reviews,
      reservations: Array.isArray(parsed.reservations)
        ? parsed.reservations
        : [],
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useAppState() {
  const [state, setState] = useState<PersistedState>(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const toggleSaveShop = useCallback((shopId: string) => {
    setState((prev) => {
      const exists = prev.savedShopIds.includes(shopId);
      return {
        ...prev,
        savedShopIds: exists
          ? prev.savedShopIds.filter((id) => id !== shopId)
          : [...prev.savedShopIds, shopId],
      };
    });
  }, []);

  const toggleSaveDessert = useCallback((dessertId: string) => {
    setState((prev) => {
      const exists = prev.savedDessertIds.includes(dessertId);
      return {
        ...prev,
        savedDessertIds: exists
          ? prev.savedDessertIds.filter((id) => id !== dessertId)
          : [...prev.savedDessertIds, dessertId],
      };
    });
  }, []);

  const toggleLikeReview = useCallback((reviewId: string) => {
    setState((prev) => ({
      ...prev,
      reviews: prev.reviews.map((rev) =>
        rev.id === reviewId
          ? {
              ...rev,
              liked: !rev.liked,
              helpful: rev.helpful + (rev.liked ? -1 : 1),
            }
          : rev
      ),
    }));
  }, []);

  const addReview = useCallback(
    (payload: {
      shopId: string;
      rating: number;
      comment: string;
      item: string;
      author?: string;
    }) => {
      const authorName = payload.author?.trim() || '甜點旅人';
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      const newReview: Review = {
        id: `rev-${Date.now()}`,
        shopId: payload.shopId,
        author: authorName,
        initials: authorName.slice(0, 1),
        rating: payload.rating,
        date: `${yyyy}-${mm}-${dd}`,
        item: payload.item || '現場品嚐心得',
        comment: payload.comment.trim(),
        photo: null,
        helpful: 0,
        liked: false,
      };
      setState((prev) => ({
        ...prev,
        reviews: [newReview, ...prev.reviews],
      }));
    },
    []
  );

  const addReservation = useCallback(
    (payload: Omit<Reservation, 'id' | 'createdAt'>) => {
      const newReservation: Reservation = {
        ...payload,
        id: `res-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        reservations: [newReservation, ...prev.reservations],
      }));
      return newReservation;
    },
    []
  );

  const cancelReservation = useCallback((reservationId: string) => {
    setState((prev) => ({
      ...prev,
      reservations: prev.reservations.filter((r) => r.id !== reservationId),
    }));
  }, []);

  const setTheme = useCallback((theme: 'light' | 'dark') => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const resetAllData = useCallback(() => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return {
    state,
    toggleSaveShop,
    toggleSaveDessert,
    toggleLikeReview,
    addReview,
    addReservation,
    cancelReservation,
    setTheme,
    resetAllData,
  };
}
