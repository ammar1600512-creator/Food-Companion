import { Feather } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { recipes } from '@/data/recipes';
import { usePlanner } from '@/context/PlannerContext';
import { useColors } from '@/hooks/useColors';
import { getNextSevenDays } from '@/utils/dates';
import { liftedSurface } from '@/constants/dimensional';

interface GroceryLine {
  id: string;
  label: string;
  source: string;
}

export default function GroceryScreen() {
  const colors = useColors();
  const {
    plan,
    checkedGrocery,
    customGroceryItems,
    toggleGroceryItem,
    addCustomGroceryItem,
    removeCustomGroceryItem,
  } = usePlanner();
  const [newItem, setNewItem] = useState('');
  const plannedLines = useMemo<GroceryLine[]>(() => {
    const lines: GroceryLine[] = [];
    getNextSevenDays().forEach((day) => {
      Object.entries(plan[day.key] ?? {}).forEach(([slot, recipeId]) => {
        const recipe = recipes.find((item) => item.id === recipeId);
        if (!recipe) return;
        recipe.ingredients.forEach((ingredient, index) => {
          lines.push({
            id: `${day.key}-${slot}-${recipe.id}-${index}`,
            label: ingredient,
            source: recipe.title,
          });
        });
      });
    });
    return lines;
  }, [plan]);

  const completedCount =
    plannedLines.filter((line) => checkedGrocery.includes(line.id)).length +
    customGroceryItems.filter((item) => checkedGrocery.includes(item.id)).length;
  const totalCount = plannedLines.length + customGroceryItems.length;

  const submitItem = () => {
    if (!newItem.trim()) return;
    addCustomGroceryItem(newItem);
    setNewItem('');
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <View style={styles.header}>
            <View>
              <Text style={[styles.eyebrow, { color: colors.tomato }]}>
                READY WHEN YOU ARE
              </Text>
              <Text style={[styles.title, { color: colors.foreground }]}>
                Grocery list
              </Text>
            </View>
            <View
              style={[
                styles.basketIcon,
                { backgroundColor: colors.paleSage },
                liftedSurface(colors.forest),
              ]}
            >
              <Feather name="shopping-bag" size={20} color={colors.primary} />
            </View>
          </View>

          <View
            style={[
              styles.progressCard,
              {
                backgroundColor: colors.forest,
                borderColor: colors.forest,
                borderBottomColor: colors.primary,
              },
              liftedSurface(colors.forest, 'strong'),
            ]}
          >
            <View style={styles.progressTop}>
              <Text style={[styles.progressTitle, { color: colors.card }]}>
                {totalCount === 0
                  ? 'A fresh start'
                  : `${completedCount} of ${totalCount} picked up`}
              </Text>
              <Text style={[styles.progressPercent, { color: colors.butter }]}>
                {totalCount > 0
                  ? `${Math.round((completedCount / totalCount) * 100)}%`
                  : '0%'}
              </Text>
            </View>
            <View
              style={[
                styles.progressTrack,
                { backgroundColor: colors.progressTrack },
              ]}
            >
              <View
                style={[
                  styles.progressFill,
                  {
                    backgroundColor: colors.butter,
                    width:
                      totalCount > 0
                        ? `${(completedCount / totalCount) * 100}%`
                        : '0%',
                  },
                ]}
              />
            </View>
            <Text style={[styles.progressText, { color: colors.sage }]}>
              {plannedLines.length > 0
                ? 'Ingredients from your planned meals are here.'
                : 'Plan a meal and its ingredients will show up here.'}
            </Text>
          </View>

          <View
            style={[
              styles.addItemBox,
              { backgroundColor: colors.card, borderColor: colors.border },
              liftedSurface(colors.forest),
            ]}
          >
            <Feather name="plus" size={19} color={colors.primary} />
            <TextInput
              accessibilityLabel="Add grocery item"
              testID="grocery-add-input"
              value={newItem}
              onChangeText={setNewItem}
              onSubmitEditing={submitItem}
              placeholder="Add something to the list"
              placeholderTextColor={colors.mutedForeground}
              returnKeyType="done"
              style={[styles.input, { color: colors.foreground }]}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Add grocery item"
              testID="grocery-add-button"
              disabled={!newItem.trim()}
              onPress={submitItem}
              style={[
                styles.addButton,
                {
                  backgroundColor: newItem.trim()
                    ? colors.primary
                    : colors.muted,
                  borderBottomColor: newItem.trim()
                    ? colors.forest
                    : colors.border,
                },
                liftedSurface(colors.forest),
              ]}
            >
              <Feather
                name="arrow-up"
                size={17}
                color={
                  newItem.trim()
                    ? colors.primaryForeground
                    : colors.mutedForeground
                }
              />
            </Pressable>
          </View>

          {plannedLines.length === 0 && customGroceryItems.length === 0 ? (
            <View style={styles.empty}>
              <View
                style={[
                  styles.emptyIcon,
                  { backgroundColor: colors.butter },
                ]}
              >
                <Feather name="shopping-cart" size={22} color={colors.tomato} />
              </View>
              <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
                Your list is waiting
              </Text>
              <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
                Add a recipe to your plan or write in something you need.
              </Text>
            </View>
          ) : null}

          {plannedLines.length > 0 ? (
            <>
              <View style={styles.sectionHeading}>
                <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
                  From your meal plan
                </Text>
                <Text style={[styles.itemCount, { color: colors.mutedForeground }]}>
                  {plannedLines.length} items
                </Text>
              </View>
              <View
                style={[
                  styles.listCard,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    borderBottomColor: colors.sage,
                  },
                  liftedSurface(colors.forest),
                ]}
              >
                {plannedLines.map((item, index) => {
                  const checked = checkedGrocery.includes(item.id);
                  return (
                    <Pressable
                      key={item.id}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked }}
                      accessibilityLabel={item.label}
                      testID={`grocery-item-${index}`}
                      onPress={() => toggleGroceryItem(item.id)}
                      style={[
                        styles.groceryLine,
                        index < plannedLines.length - 1 && {
                          borderBottomColor: colors.border,
                          borderBottomWidth: StyleSheet.hairlineWidth,
                        },
                      ]}
                    >
                      <View
                        style={[
                          styles.checkbox,
                          {
                            backgroundColor: checked
                              ? colors.primary
                              : 'transparent',
                            borderColor: checked
                              ? colors.primary
                              : colors.border,
                          },
                        ]}
                      >
                        {checked ? (
                          <Feather
                            name="check"
                            size={13}
                            color={colors.primaryForeground}
                          />
                        ) : null}
                      </View>
                      <View style={styles.lineCopy}>
                        <Text
                          style={[
                            styles.lineLabel,
                            {
                              color: checked
                                ? colors.mutedForeground
                                : colors.foreground,
                              textDecorationLine: checked
                                ? 'line-through'
                                : 'none',
                            },
                          ]}
                        >
                          {item.label}
                        </Text>
                        <Text
                          style={[
                            styles.lineSource,
                            { color: colors.mutedForeground },
                          ]}
                        >
                          {item.source}
                        </Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </>
          ) : null}

          {customGroceryItems.length > 0 ? (
            <>
              <View style={styles.sectionHeading}>
                <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
                  Added by you
                </Text>
                <Text style={[styles.itemCount, { color: colors.mutedForeground }]}>
                  {customGroceryItems.length} items
                </Text>
              </View>
              <View
                style={[
                  styles.listCard,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    borderBottomColor: colors.sage,
                  },
                  liftedSurface(colors.forest),
                ]}
              >
                {customGroceryItems.map((item, index) => {
                  const checked = checkedGrocery.includes(item.id);
                  return (
                    <View
                      key={item.id}
                      style={[
                        styles.groceryLine,
                        index < customGroceryItems.length - 1 && {
                          borderBottomColor: colors.border,
                          borderBottomWidth: StyleSheet.hairlineWidth,
                        },
                      ]}
                    >
                      <Pressable
                        accessibilityRole="checkbox"
                        accessibilityState={{ checked }}
                        accessibilityLabel={item.label}
                        onPress={() => toggleGroceryItem(item.id)}
                        style={styles.customCheckRow}
                      >
                        <View
                          style={[
                            styles.checkbox,
                            {
                              backgroundColor: checked
                                ? colors.primary
                                : 'transparent',
                              borderColor: checked
                                ? colors.primary
                                : colors.border,
                            },
                          ]}
                        >
                          {checked ? (
                            <Feather
                              name="check"
                              size={13}
                              color={colors.primaryForeground}
                            />
                          ) : null}
                        </View>
                        <Text
                          style={[
                            styles.lineLabel,
                            {
                              color: checked
                                ? colors.mutedForeground
                                : colors.foreground,
                              textDecorationLine: checked
                                ? 'line-through'
                                : 'none',
                            },
                          ]}
                        >
                          {item.label}
                        </Text>
                      </Pressable>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Remove ${item.label}`}
                        onPress={() => removeCustomGroceryItem(item.id)}
                        hitSlop={8}
                      >
                        <Feather name="x" size={17} color={colors.mutedForeground} />
                      </Pressable>
                    </View>
                  );
                })}
              </View>
            </>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  flex: { flex: 1 },
  content: { paddingHorizontal: 21, paddingTop: 14, paddingBottom: 120 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  eyebrow: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 9,
    letterSpacing: 1.1,
    marginBottom: 5,
  },
  title: { fontFamily: 'serif', fontSize: 28 },
  basketIcon: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressCard: {
    padding: 17,
    borderWidth: 1,
    borderBottomWidth: 5,
    borderRadius: 21,
    marginBottom: 15,
  },
  progressTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 14 },
  progressPercent: { fontFamily: 'Inter_600SemiBold', fontSize: 13 },
  progressTrack: {
    height: 6,
    borderRadius: 6,
    overflow: 'hidden',
    marginTop: 13,
  },
  progressFill: { height: '100%', borderRadius: 6 },
  progressText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    marginTop: 10,
  },
  addItemBox: {
    minHeight: 56,
    borderWidth: 1,
    borderBottomWidth: 4,
    borderRadius: 17,
    paddingLeft: 14,
    paddingRight: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 22,
  },
  input: {
    flex: 1,
    paddingVertical: 13,
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 13,
    borderBottomWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  empty: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 38,
    paddingBottom: 42,
  },
  emptyIcon: {
    width: 55,
    height: 55,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },
  emptyTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 15 },
  emptyText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    lineHeight: 17,
    textAlign: 'center',
    marginTop: 6,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    marginTop: 7,
  },
  sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 15 },
  itemCount: { fontFamily: 'Inter_400Regular', fontSize: 10 },
  listCard: {
    borderWidth: 1,
    borderBottomWidth: 5,
    borderRadius: 19,
    paddingHorizontal: 14,
    marginBottom: 18,
  },
  groceryLine: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    paddingVertical: 9,
  },
  checkbox: {
    width: 21,
    height: 21,
    borderWidth: 1.5,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lineCopy: { flex: 1 },
  lineLabel: { fontFamily: 'Inter_500Medium', fontSize: 12 },
  lineSource: { fontFamily: 'Inter_400Regular', fontSize: 9, marginTop: 3 },
  customCheckRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    minHeight: 44,
  },
});
