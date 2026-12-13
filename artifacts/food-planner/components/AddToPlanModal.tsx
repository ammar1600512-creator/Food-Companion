import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { usePlanner } from '@/context/PlannerContext';
import { recipes } from '@/data/recipes';
import { getNextSevenDays } from '@/utils/dates';
import type { MealSlot, Recipe } from '@/types/food';
import { liftedSurface, slightPerspective } from '@/constants/dimensional';

const slots: MealSlot[] = ['Breakfast', 'Lunch', 'Dinner'];

interface AddToPlanModalProps {
  visible: boolean;
  recipe: Recipe | null;
  defaultSlot?: MealSlot;
  onClose: () => void;
}

export function AddToPlanModal({
  visible,
  recipe,
  defaultSlot = 'Dinner',
  onClose,
}: AddToPlanModalProps) {
  const colors = useColors();
  const { plan, addToPlan } = usePlanner();
  const days = getNextSevenDays();
  const [selectedDay, setSelectedDay] = useState(days[0].key);
  const [selectedSlot, setSelectedSlot] = useState<MealSlot>(defaultSlot);
  const [selectedRecipeId, setSelectedRecipeId] = useState(recipes[0].id);
  const chosenRecipe =
    recipe ?? recipes.find((item) => item.id === selectedRecipeId) ?? null;

  const handleAdd = () => {
    if (!chosenRecipe) return;
    addToPlan(selectedDay, selectedSlot, chosenRecipe.id);
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={[styles.overlay, { backgroundColor: colors.overlayBackdrop }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close planner"
          style={StyleSheet.absoluteFill}
          onPress={onClose}
        />
        <View
          style={[
            styles.sheet,
            { backgroundColor: colors.background, borderColor: colors.border },
            liftedSurface(colors.forest, 'strong'),
          ]}
        >
          <View style={styles.handleWrap}>
            <View style={[styles.handle, { backgroundColor: colors.border }]} />
          </View>
          <View style={styles.header}>
            <View style={styles.headerCopy}>
              <Text style={[styles.eyebrow, { color: colors.tomato }]}>
                MAKE IT A PLAN
              </Text>
              <Text style={[styles.title, { color: colors.foreground }]}>
                Add to your week
              </Text>
              {chosenRecipe ? (
                <Text
                  numberOfLines={1}
                  style={[styles.subtitle, { color: colors.mutedForeground }]}
                >
                  {chosenRecipe.title}
                </Text>
              ) : null}
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close"
              hitSlop={8}
              onPress={onClose}
            >
              <Feather name="x" size={22} color={colors.foreground} />
            </Pressable>
          </View>

          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>
            Choose a day
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.dayRow}
          >
            {days.map((day) => {
              const selected = selectedDay === day.key;
              return (
                <Pressable
                  key={day.key}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  testID={`select-day-${day.key}`}
                  onPress={() => setSelectedDay(day.key)}
                  style={[
                    styles.dayChip,
                    {
                      backgroundColor: selected ? colors.primary : colors.card,
                      borderColor: selected ? colors.primary : colors.border,
                      borderBottomColor: selected ? colors.forest : colors.sage,
                    },
                    liftedSurface(colors.forest),
                    slightPerspective,
                  ]}
                >
                  <Text
                    style={[
                      styles.dayName,
                      {
                        color: selected
                          ? colors.primaryForeground
                          : colors.mutedForeground,
                      },
                    ]}
                  >
                    {day.shortLabel}
                  </Text>
                  <Text
                    style={[
                      styles.dayDate,
                      {
                        color: selected
                          ? colors.primaryForeground
                          : colors.foreground,
                      },
                    ]}
                  >
                    {day.date.getDate()}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {!recipe ? (
            <>
              <Text style={[styles.sectionLabel, { color: colors.foreground }]}>
                Choose a recipe
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.recipeRow}
              >
                {recipes.map((item) => {
                  const selected = selectedRecipeId === item.id;
                  return (
                    <Pressable
                      key={item.id}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      onPress={() => setSelectedRecipeId(item.id)}
                      style={[
                        styles.recipeChip,
                        {
                          backgroundColor: selected
                            ? colors.paleSage
                            : colors.card,
                          borderColor: selected ? colors.primary : colors.border,
                          borderBottomColor: colors.sage,
                        },
                        liftedSurface(colors.forest),
                      ]}
                    >
                      <Text
                        numberOfLines={1}
                        style={[
                          styles.recipeChipText,
                          {
                            color: selected
                              ? colors.primary
                              : colors.foreground,
                          },
                        ]}
                      >
                        {item.title}
                      </Text>
                      <Text
                        style={[
                          styles.recipeChipMeta,
                          { color: colors.mutedForeground },
                        ]}
                      >
                        {item.timeMinutes} min
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </>
          ) : null}

          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>
            Choose a meal
          </Text>
          <View style={styles.slotRow}>
            {slots.map((slot) => {
              const selected = selectedSlot === slot;
              const alreadyPlanned = Boolean(plan[selectedDay]?.[slot]);
              return (
                <Pressable
                  key={slot}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => setSelectedSlot(slot)}
                  style={[
                    styles.slotButton,
                    {
                      backgroundColor: selected ? colors.paleSage : colors.card,
                      borderColor: selected ? colors.primary : colors.border,
                      borderBottomColor: colors.sage,
                    },
                    liftedSurface(colors.forest),
                  ]}
                >
                  <Text
                    style={[
                      styles.slotText,
                      { color: selected ? colors.primary : colors.foreground },
                    ]}
                  >
                    {slot}
                  </Text>
                  {alreadyPlanned ? (
                    <Text
                      style={[
                        styles.replaceText,
                        { color: colors.mutedForeground },
                      ]}
                    >
                      Replace
                    </Text>
                  ) : null}
                </Pressable>
              );
            })}
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add meal to plan"
            testID="confirm-add-to-plan"
            onPress={handleAdd}
            disabled={!chosenRecipe}
            style={[
              styles.addButton,
              {
                backgroundColor: chosenRecipe ? colors.primary : colors.muted,
                borderBottomColor: chosenRecipe ? colors.forest : colors.border,
              },
              liftedSurface(colors.forest),
            ]}
          >
            <Text
              style={[
                styles.addButtonText,
                {
                  color: chosenRecipe
                    ? colors.primaryForeground
                    : colors.mutedForeground,
                },
              ]}
            >
              Add to plan
            </Text>
            <Feather
              name="arrow-right"
              size={17}
              color={
                chosenRecipe ? colors.primaryForeground : colors.mutedForeground
              }
            />
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderWidth: 1,
    borderBottomWidth: 5,
    paddingHorizontal: 22,
    paddingBottom: 32,
  },
  handleWrap: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 16,
  },
  handle: {
    width: 38,
    height: 4,
    borderRadius: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 23,
  },
  headerCopy: {
    flex: 1,
  },
  eyebrow: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    letterSpacing: 1.3,
    marginBottom: 6,
  },
  title: {
    fontFamily: 'serif',
    fontSize: 23,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    marginTop: 4,
  },
  sectionLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    marginBottom: 12,
  },
  dayRow: {
    gap: 8,
    paddingBottom: 22,
  },
  dayChip: {
    width: 53,
    height: 66,
    borderWidth: 1,
    borderBottomWidth: 3,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  dayName: {
    fontFamily: 'Inter_500Medium',
    fontSize: 10,
  },
  dayDate: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
  },
  recipeRow: {
    gap: 8,
    paddingBottom: 22,
    paddingRight: 12,
  },
  recipeChip: {
    width: 150,
    minHeight: 57,
    borderWidth: 1,
    borderBottomWidth: 3,
    borderRadius: 15,
    justifyContent: 'center',
    paddingHorizontal: 11,
    gap: 5,
  },
  recipeChipText: { fontFamily: 'Inter_500Medium', fontSize: 10 },
  recipeChipMeta: { fontFamily: 'Inter_400Regular', fontSize: 9 },
  slotRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 22,
  },
  slotButton: {
    flex: 1,
    minHeight: 54,
    borderWidth: 1,
    borderBottomWidth: 3,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  slotText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
  },
  replaceText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 9,
    marginTop: 2,
  },
  addButton: {
    minHeight: 54,
    borderRadius: 17,
    borderBottomWidth: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  addButtonText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
  },
});
