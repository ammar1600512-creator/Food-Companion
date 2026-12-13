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
import { RecipeCard } from '@/components/RecipeCard';
import { recipes } from '@/data/recipes';
import { useColors } from '@/hooks/useColors';
import type { RecipeCategory } from '@/types/food';
import { liftedSurface } from '@/constants/dimensional';

const filters: Array<'All' | RecipeCategory> = [
  'All',
  'Quick',
  'Vegetarian',
  'High protein',
  'Comfort food',
];

export default function RecipesScreen() {
  const colors = useColors();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('All');
  const filteredRecipes = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return recipes.filter((recipe) => {
      const matchesFilter =
        activeFilter === 'All' || recipe.category === activeFilter;
      const matchesQuery =
        !normalized ||
        `${recipe.title} ${recipe.subtitle} ${recipe.category}`
          .toLowerCase()
          .includes(normalized);
      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, query]);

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
                A LITTLE INSPIRATION
              </Text>
              <Text style={[styles.title, { color: colors.foreground }]}>
                Recipes
              </Text>
            </View>
            <Text style={[styles.count, { color: colors.mutedForeground }]}>
              {filteredRecipes.length} to try
            </Text>
          </View>

          <View
            style={[
              styles.searchBox,
              { backgroundColor: colors.card, borderColor: colors.border },
            liftedSurface(colors.forest),
            ]}
          >
            <Feather name="search" size={18} color={colors.mutedForeground} />
            <TextInput
              accessibilityLabel="Search recipes"
              testID="recipe-search-input"
              placeholder="Find something delicious"
              placeholderTextColor={colors.mutedForeground}
              value={query}
              onChangeText={setQuery}
              returnKeyType="search"
              style={[styles.input, { color: colors.foreground }]}
            />
            {query.length > 0 ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                onPress={() => setQuery('')}
                hitSlop={8}
              >
                <Feather name="x-circle" size={18} color={colors.mutedForeground} />
              </Pressable>
            ) : null}
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filters}
          >
            {filters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <Pressable
                  key={filter}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  testID={`filter-${filter.toLowerCase().replaceAll(' ', '-')}`}
                  onPress={() => setActiveFilter(filter)}
                  style={[
                    styles.filter,
                    {
                      backgroundColor: active ? colors.primary : colors.card,
                      borderColor: active ? colors.primary : colors.border,
                      borderBottomColor: active ? colors.forest : colors.sage,
                    },
                    liftedSurface(colors.forest),
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      {
                        color: active
                          ? colors.primaryForeground
                          : colors.mutedForeground,
                      },
                    ]}
                  >
                    {filter}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <View style={styles.list}>
            {filteredRecipes.length > 0 ? (
              filteredRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))
            ) : (
              <View
                style={[
                  styles.empty,
                    {
                      backgroundColor: colors.card,
                      borderColor: colors.border,
                      borderBottomColor: colors.sage,
                    },
                    liftedSurface(colors.forest),
                ]}
              >
                <View
                  style={[
                    styles.emptyIcon,
                    { backgroundColor: colors.paleSage },
                  ]}
                >
                  <Feather name="search" size={21} color={colors.primary} />
                </View>
                <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
                  Nothing on the menu yet
                </Text>
                <Text
                  style={[
                    styles.emptyText,
                    { color: colors.mutedForeground },
                  ]}
                >
                  Try another search or choose a different filter.
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  flex: { flex: 1 },
  content: { paddingHorizontal: 21, paddingTop: 14, paddingBottom: 116 },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 17,
  },
  eyebrow: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 9,
    letterSpacing: 1.15,
    marginBottom: 5,
  },
  title: { fontFamily: 'serif', fontSize: 29 },
  count: { fontFamily: 'Inter_500Medium', fontSize: 12, marginBottom: 5 },
  searchBox: {
    minHeight: 52,
    borderWidth: 1,
    borderBottomWidth: 4,
    borderRadius: 17,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
  },
  filters: {
    gap: 8,
    paddingVertical: 16,
    paddingRight: 12,
  },
  filter: {
    paddingHorizontal: 13,
    minHeight: 34,
    borderRadius: 20,
    borderWidth: 1,
    borderBottomWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterText: { fontFamily: 'Inter_500Medium', fontSize: 11 },
  list: { paddingTop: 1 },
  empty: {
    marginTop: 26,
    minHeight: 230,
    borderWidth: 1,
    borderBottomWidth: 5,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 26,
  },
  emptyIcon: {
    width: 48,
    height: 48,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  emptyTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 16 },
  emptyText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: 6,
  },
});
