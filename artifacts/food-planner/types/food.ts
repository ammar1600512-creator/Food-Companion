import type { ImageSourcePropType } from 'react-native';

export type MealSlot = 'Breakfast' | 'Lunch' | 'Dinner';

export type RecipeCategory =
  | 'Quick'
  | 'Vegetarian'
  | 'High protein'
  | 'Comfort food';

export interface Recipe {
  id: string;
  title: string;
  subtitle: string;
  category: RecipeCategory;
  timeMinutes: number;
  calories: number;
  servings: number;
  image: ImageSourcePropType;
  ingredients: string[];
  steps: string[];
}

export interface DayOption {
  key: string;
  date: Date;
  shortLabel: string;
  dateLabel: string;
}

export interface CustomGroceryItem {
  id: string;
  label: string;
}
