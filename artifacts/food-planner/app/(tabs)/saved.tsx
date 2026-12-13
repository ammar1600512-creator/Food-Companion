import { Feather } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RecipeCard } from '@/components/RecipeCard';
import { recipes } from '@/data/recipes';
import { usePlanner } from '@/context/PlannerContext';
import { useColors } from '@/hooks/useColors';
import { useRouter } from 'expo-router';
import { liftedSurface } from '@/constants/dimensional';

export default function SavedScreen() {
  const colors = useColors();
  const router = useRouter();
  const { favorites } = usePlanner();
  const savedRecipes = recipes.filter((recipe) => favorites.includes(recipe.id));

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
              KEEP THE GOOD ONES CLOSE
            </Text>
            <Text style={[styles.title, { color: colors.foreground }]}>
              Saved recipes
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
              {savedRecipes.length}
            </Text>
          </View>
        </View>

        {savedRecipes.length > 0 ? (
          savedRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))
        ) : (
          <View
            style={[
              styles.emptyCard,
                    {
                      backgroundColor: colors.card,
                      borderColor: colors.border,
                      borderBottomColor: colors.sage,
                    },
                    liftedSurface(colors.forest, 'strong'),
            ]}
          >
            <View
              style={[styles.emptyIcon, { backgroundColor: colors.butter }]}
            >
              <Feather name="heart" size={23} color={colors.tomato} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              Keep the ones you love
            </Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              Tap the heart on a recipe and it will be waiting here next time.
            </Text>
            <Pressable
              accessibilityRole="button"
              testID="browse-recipes-from-saved"
              onPress={() => router.push('/recipes')}
              style={[
                styles.browseButton,
                {
                  backgroundColor: colors.primary,
                  borderBottomColor: colors.forest,
                },
                liftedSurface(colors.forest),
              ]}
            >
              <Text
                style={[
                  styles.browseText,
                  { color: colors.primaryForeground },
                ]}
              >
                Browse recipes
              </Text>
              <Feather
                name="arrow-right"
                size={15}
                color={colors.primaryForeground}
              />
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { paddingHorizontal: 21, paddingTop: 14, paddingBottom: 120 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  eyebrow: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 9,
    letterSpacing: 1.1,
    marginBottom: 5,
  },
  title: { fontFamily: 'serif', fontSize: 28 },
  countBadge: {
    minWidth: 38,
    height: 38,
    borderRadius: 15,
    borderWidth: 1,
    borderBottomWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  count: { fontFamily: 'Inter_600SemiBold', fontSize: 13 },
  emptyCard: {
    borderWidth: 1,
    borderBottomWidth: 5,
    borderRadius: 23,
    padding: 25,
    alignItems: 'center',
    marginTop: 45,
  },
  emptyIcon: {
    width: 58,
    height: 58,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  emptyTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 17,
    textAlign: 'center',
  },
  emptyText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: 7,
    maxWidth: 260,
  },
  browseButton: {
    marginTop: 18,
    minHeight: 46,
    borderRadius: 15,
    borderBottomWidth: 4,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  browseText: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
});
