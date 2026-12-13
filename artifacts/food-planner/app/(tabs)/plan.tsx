import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AddToPlanModal } from '@/components/AddToPlanModal';
import { recipes } from '@/data/recipes';
import { usePlanner } from '@/context/PlannerContext';
import { useColors } from '@/hooks/useColors';
import { getNextSevenDays, longDateLabel } from '@/utils/dates';
import type { MealSlot, Recipe } from '@/types/food';
import { liftedSurface, slightPerspective } from '@/constants/dimensional';

const slots: MealSlot[] = ['Breakfast', 'Lunch', 'Dinner'];

export default function PlanScreen() {
  const colors = useColors();
  const { plan, removeFromPlan, isReady } = usePlanner();
  const days = useMemo(() => getNextSevenDays(), []);
  const [selectedDay, setSelectedDay] = useState(days[0].key);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [pickerSlot, setPickerSlot] = useState<MealSlot>('Dinner');
  const day = days.find((option) => option.key === selectedDay) ?? days[0];
  const dayPlan = plan[selectedDay] ?? {};
  const plannedCount = days.reduce(
    (total, option) =>
      total + Object.values(plan[option.key] ?? {}).filter(Boolean).length,
    0,
  );

  const openPicker = (
    recipe: Recipe | null = null,
    slot: MealSlot = 'Dinner',
  ) => {
    setSelectedRecipe(recipe);
    setPickerSlot(slot);
    setModalVisible(true);
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <View>
            <Text style={[styles.eyebrow, { color: colors.tomato }]}>
              SMALL PLANS, GOOD DAYS
            </Text>
            <Text style={[styles.title, { color: colors.foreground }]}>
              Your meal plan
            </Text>
          </View>
          <View
            style={[
              styles.countBadge,
              {
                backgroundColor: colors.paleSage,
                borderColor: colors.sage,
                borderBottomColor: colors.sage,
              },
              liftedSurface(colors.forest),
            ]}
          >
            <Text style={[styles.count, { color: colors.primary }]}>
              {plannedCount} / 21
            </Text>
          </View>
        </View>

        <Text style={[styles.dateHeadline, { color: colors.foreground }]}>
          {longDateLabel(day.date)}
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.weekRow}
        >
          {days.map((option) => {
            const active = option.key === selectedDay;
            const meals = Object.values(plan[option.key] ?? {}).filter(Boolean)
              .length;
            return (
              <Pressable
                key={option.key}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                testID={`plan-day-${option.key}`}
                onPress={() => setSelectedDay(option.key)}
                style={[
                  styles.dayButton,
                  {
                    backgroundColor: active ? colors.primary : colors.card,
                    borderColor: active ? colors.primary : colors.border,
                      borderBottomColor: active ? colors.forest : colors.sage,
                  },
                    liftedSurface(colors.forest),
                    slightPerspective,
                ]}
              >
                <Text
                  style={[
                    styles.dayName,
                    {
                      color: active
                        ? colors.primaryForeground
                        : colors.mutedForeground,
                    },
                  ]}
                >
                  {option.shortLabel}
                </Text>
                <Text
                  style={[
                    styles.dayNumber,
                    {
                      color: active
                        ? colors.primaryForeground
                        : colors.foreground,
                    },
                  ]}
                >
                  {option.date.getDate()}
                </Text>
                <View
                  style={[
                    styles.mealDot,
                    {
                      backgroundColor:
                        meals > 0
                          ? active
                            ? colors.butter
                            : colors.tomato
                          : 'transparent',
                    },
                  ]}
                />
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.mealHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            {day.shortLabel === 'Today' ? 'On the menu today' : 'On the menu'}
          </Text>
          {!isReady ? (
            <Text style={[styles.syncing, { color: colors.mutedForeground }]}>
              Loading
            </Text>
          ) : null}
        </View>

        {slots.map((slot) => {
          const recipeId = dayPlan[slot];
          const recipe = recipes.find((item) => item.id === recipeId);
          return (
            <View
              key={slot}
              style={[
                styles.mealCard,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  borderBottomColor: colors.sage,
                },
                liftedSurface(colors.forest),
                slightPerspective,
              ]}
            >
              <View style={styles.mealTopline}>
                <Text style={[styles.slotTitle, { color: colors.primary }]}>
                  {slot}
                </Text>
                {recipe ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Remove ${recipe.title} from ${slot}`}
                    testID={`remove-${slot.toLowerCase()}-meal`}
                    hitSlop={8}
                    onPress={() => {
                      removeFromPlan(selectedDay, slot);
                      void Haptics.selectionAsync();
                    }}
                  >
                    <Feather name="x" size={18} color={colors.mutedForeground} />
                  </Pressable>
                ) : null}
              </View>
              {recipe ? (
                <View style={styles.plannedMeal}>
                  <Image source={recipe.image} style={styles.mealImage} />
                  <View style={styles.mealCopy}>
                    <Text
                      numberOfLines={2}
                      style={[styles.recipeTitle, { color: colors.foreground }]}
                    >
                      {recipe.title}
                    </Text>
                    <Text
                      style={[
                        styles.recipeMeta,
                        { color: colors.mutedForeground },
                      ]}
                    >
                      {recipe.timeMinutes} min · {recipe.calories} cal
                    </Text>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Change ${slot.toLowerCase()} meal`}
                    onPress={() => openPicker(null, slot)}
                  >
                    <Feather
                      name="edit-2"
                      size={16}
                      color={colors.mutedForeground}
                    />
                  </Pressable>
                </View>
              ) : (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Add a ${slot.toLowerCase()} recipe`}
                  testID={`add-${slot.toLowerCase()}-meal`}
                  onPress={() => openPicker(null, slot)}
                  style={[
                    styles.emptyMeal,
                    {
                      backgroundColor: colors.paleSage,
                      borderBottomColor: colors.sage,
                    },
                    liftedSurface(colors.forest),
                    slightPerspective,
                  ]}
                >
                  <View
                    style={[
                      styles.addIcon,
                      { backgroundColor: colors.card },
                    ]}
                  >
                    <Feather name="plus" size={17} color={colors.primary} />
                  </View>
                  <View style={styles.emptyMealCopy}>
                    <Text
                      style={[
                        styles.emptyMealTitle,
                        { color: colors.foreground },
                      ]}
                    >
                      Add a {slot.toLowerCase()} recipe
                    </Text>
                    <Text
                      style={[
                        styles.emptyMealText,
                        { color: colors.mutedForeground },
                      ]}
                    >
                      A little planning goes a long way
                    </Text>
                  </View>
                  <Feather
                    name="chevron-right"
                    size={18}
                    color={colors.primary}
                  />
                </Pressable>
              )}
            </View>
          );
        })}

        <View
          style={[
            styles.tip,
            {
              backgroundColor: colors.butter,
              borderColor: colors.butter,
              borderBottomColor: colors.accent,
            },
            liftedSurface(colors.forest),
          ]}
        >
          <Feather name="shopping-bag" size={18} color={colors.tomato} />
          <Text style={[styles.tipText, { color: colors.foreground }]}>
            Your grocery list updates as you add meals.
          </Text>
        </View>
      </ScrollView>

      {modalVisible ? (
        <AddToPlanModal
          key={`${selectedRecipe?.id ?? 'picker'}-${pickerSlot}`}
          visible
          recipe={selectedRecipe}
          defaultSlot={pickerSlot}
          onClose={() => setModalVisible(false)}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { paddingHorizontal: 21, paddingTop: 14, paddingBottom: 122 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 21,
  },
  eyebrow: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 9,
    letterSpacing: 1.1,
    marginBottom: 5,
  },
  title: { fontFamily: 'serif', fontSize: 28 },
  countBadge: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 18,
    borderWidth: 1,
    borderBottomWidth: 3,
  },
  count: { fontFamily: 'Inter_600SemiBold', fontSize: 11 },
  dateHeadline: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 17,
    marginBottom: 12,
  },
  weekRow: { gap: 8, paddingBottom: 25, paddingRight: 10 },
  dayButton: {
    width: 57,
    height: 75,
    borderWidth: 1,
    borderBottomWidth: 4,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayName: { fontFamily: 'Inter_500Medium', fontSize: 10 },
  dayNumber: { fontFamily: 'Inter_600SemiBold', fontSize: 18, marginTop: 4 },
  mealDot: { width: 4, height: 4, borderRadius: 2, marginTop: 5 },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 17 },
  syncing: { fontFamily: 'Inter_400Regular', fontSize: 11 },
  mealCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 14,
    marginBottom: 11,
  },
  mealTopline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 11,
  },
  slotTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    letterSpacing: 0.4,
  },
  plannedMeal: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  mealImage: {
    width: 64,
    height: 64,
    borderRadius: 15,
  },
  mealCopy: { flex: 1 },
  recipeTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 13, lineHeight: 18 },
  recipeMeta: { fontFamily: 'Inter_400Regular', fontSize: 10, marginTop: 5 },
  emptyMeal: {
    minHeight: 73,
    borderBottomWidth: 4,
    borderRadius: 16,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  addIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  emptyMealCopy: { flex: 1 },
  emptyMealTitle: { fontFamily: 'Inter_500Medium', fontSize: 12 },
  emptyMealText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    marginTop: 4,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    marginTop: 10,
  },
  tipText: { flex: 1, fontFamily: 'Inter_500Medium', fontSize: 11 },
});
