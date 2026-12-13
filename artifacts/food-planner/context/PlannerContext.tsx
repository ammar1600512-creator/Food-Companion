import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Alert } from 'react-native';
import type { CustomGroceryItem, MealSlot } from '@/types/food';

type WeeklyPlan = Record<string, Partial<Record<MealSlot, string>>>;

interface PlannerData {
  favorites: string[];
  plan: WeeklyPlan;
  checkedGrocery: string[];
  customGroceryItems: CustomGroceryItem[];
}

interface PlannerContextValue extends PlannerData {
  isReady: boolean;
  toggleFavorite: (recipeId: string) => void;
  addToPlan: (date: string, slot: MealSlot, recipeId: string) => void;
  removeFromPlan: (date: string, slot: MealSlot) => void;
  toggleGroceryItem: (itemId: string) => void;
  addCustomGroceryItem: (label: string) => void;
  removeCustomGroceryItem: (itemId: string) => void;
}

const STORAGE_KEY = 'food-planner-v1';
const EMPTY_DATA: PlannerData = {
  favorites: [],
  plan: {},
  checkedGrocery: [],
  customGroceryItems: [],
};

const PlannerContext = createContext<PlannerContextValue | null>(null);

function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function PlannerProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PlannerData>(EMPTY_DATA);
  const [isReady, setIsReady] = useState(false);
  const dataRef = useRef(data);

  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (!mounted) return;
        if (stored) {
          const parsed: Partial<PlannerData> = JSON.parse(stored);
          const loaded: PlannerData = {
            favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
            plan:
              parsed.plan && typeof parsed.plan === 'object'
                ? parsed.plan
                : {},
            checkedGrocery: Array.isArray(parsed.checkedGrocery)
              ? parsed.checkedGrocery
              : [],
            customGroceryItems: Array.isArray(parsed.customGroceryItems)
              ? parsed.customGroceryItems
              : [],
          };
          dataRef.current = loaded;
          setData(loaded);
        }
      })
      .catch(() => {
        if (mounted) {
          Alert.alert(
            'Your saved list could not be loaded',
            'The app will open with an empty planner. Your new changes can still be saved.',
          );
        }
      })
      .finally(() => {
        if (mounted) setIsReady(true);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const commit = useCallback((update: (previous: PlannerData) => PlannerData) => {
    const next = update(dataRef.current);
    dataRef.current = next;
    setData(next);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {
      Alert.alert(
        'Could not save your changes',
        'Check your device storage and try again.',
      );
    });
  }, []);

  const toggleFavorite = useCallback(
    (recipeId: string) => {
      commit((previous) => ({
        ...previous,
        favorites: previous.favorites.includes(recipeId)
          ? previous.favorites.filter((id) => id !== recipeId)
          : [...previous.favorites, recipeId],
      }));
    },
    [commit],
  );

  const addToPlan = useCallback(
    (date: string, slot: MealSlot, recipeId: string) => {
      commit((previous) => ({
        ...previous,
        plan: {
          ...previous.plan,
          [date]: { ...previous.plan[date], [slot]: recipeId },
        },
      }));
    },
    [commit],
  );

  const removeFromPlan = useCallback(
    (date: string, slot: MealSlot) => {
      commit((previous) => {
        const dayPlan = { ...previous.plan[date] };
        delete dayPlan[slot];
        const plan = { ...previous.plan };
        if (Object.keys(dayPlan).length === 0) {
          delete plan[date];
        } else {
          plan[date] = dayPlan;
        }
        return { ...previous, plan };
      });
    },
    [commit],
  );

  const toggleGroceryItem = useCallback(
    (itemId: string) => {
      commit((previous) => ({
        ...previous,
        checkedGrocery: previous.checkedGrocery.includes(itemId)
          ? previous.checkedGrocery.filter((id) => id !== itemId)
          : [...previous.checkedGrocery, itemId],
      }));
    },
    [commit],
  );

  const addCustomGroceryItem = useCallback(
    (label: string) => {
      const trimmed = label.trim();
      if (!trimmed) return;
      commit((previous) => ({
        ...previous,
        customGroceryItems: [
          ...previous.customGroceryItems,
          { id: createId(), label: trimmed },
        ],
      }));
    },
    [commit],
  );

  const removeCustomGroceryItem = useCallback(
    (itemId: string) => {
      commit((previous) => ({
        ...previous,
        customGroceryItems: previous.customGroceryItems.filter(
          (item) => item.id !== itemId,
        ),
        checkedGrocery: previous.checkedGrocery.filter((id) => id !== itemId),
      }));
    },
    [commit],
  );

  const value = useMemo<PlannerContextValue>(
    () => ({
      ...data,
      isReady,
      toggleFavorite,
      addToPlan,
      removeFromPlan,
      toggleGroceryItem,
      addCustomGroceryItem,
      removeCustomGroceryItem,
    }),
    [
      data,
      isReady,
      toggleFavorite,
      addToPlan,
      removeFromPlan,
      toggleGroceryItem,
      addCustomGroceryItem,
      removeCustomGroceryItem,
    ],
  );

  return (
    <PlannerContext.Provider value={value}>{children}</PlannerContext.Provider>
  );
}

export function usePlanner(): PlannerContextValue {
  const context = useContext(PlannerContext);
  if (!context) {
    throw new Error('usePlanner must be used inside PlannerProvider');
  }
  return context;
}
