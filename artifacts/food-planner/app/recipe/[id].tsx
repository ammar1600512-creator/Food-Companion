import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useLocalSearchParams, useRouter } from 'expo-router';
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
import { useState } from 'react';
import { gentlePerspective, liftedSurface } from '@/constants/dimensional';

export default function RecipeDetailScreen() {
  const colors = useColors();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const recipe = recipes.find((item) => item.id === id);
  const { favorites, toggleFavorite } = usePlanner();
  const [plannerOpen, setPlannerOpen] = useState(false);

  if (!recipe) {
    return (
      <SafeAreaView
        style={[
          styles.missing,
          { backgroundColor: colors.background },
        ]}
      >
        <Text style={[styles.missingTitle, { color: colors.foreground }]}>
          This recipe is not here.
        </Text>
        <Pressable accessibilityRole="button" onPress={() => router.back()}>
          <Text style={[styles.backLink, { color: colors.primary }]}>
            Go back
          </Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const saved = favorites.includes(recipe.id);

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      <View style={styles.nav}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          testID="recipe-back"
          onPress={() => router.back()}
          style={[
            styles.navButton,
            { backgroundColor: colors.card, borderColor: colors.border },
            liftedSurface(colors.forest),
          ]}
        >
          <Feather name="arrow-left" size={19} color={colors.foreground} />
        </Pressable>
        <Text style={[styles.navTitle, { color: colors.primary }]}>
          THE GOOD TABLE
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={saved ? 'Remove saved recipe' : 'Save recipe'}
          testID="recipe-detail-favorite"
          onPress={() => {
            toggleFavorite(recipe.id);
            void Haptics.selectionAsync();
          }}
          style={[
            styles.navButton,
            { backgroundColor: colors.card, borderColor: colors.border },
            liftedSurface(colors.forest),
          ]}
        >
          <Feather
            name="heart"
            size={19}
            color={saved ? colors.tomato : colors.foreground}
            fill={saved ? colors.tomato : 'transparent'}
          />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View
          style={[
            styles.heroDeck,
            liftedSurface(colors.forest, 'strong'),
            gentlePerspective,
          ]}
        >
          <View
            pointerEvents="none"
            style={[styles.heroEdge, { backgroundColor: colors.sage }]}
          />
          <View style={styles.hero}>
            <Image source={recipe.image} style={styles.heroImage} />
            <View style={[styles.heroPill, { backgroundColor: colors.card }]}>
              <Text style={[styles.heroPillText, { color: colors.forest }]}>
                {recipe.category}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.intro}>
          <Text style={[styles.title, { color: colors.foreground }]}>
            {recipe.title}
          </Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
            {recipe.subtitle}
          </Text>
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Feather name="clock" size={15} color={colors.primary} />
              <Text style={[styles.metaText, { color: colors.foreground }]}>
                {recipe.timeMinutes} min
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Feather name="user" size={15} color={colors.primary} />
              <Text style={[styles.metaText, { color: colors.foreground }]}>
                Serves {recipe.servings}
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Feather name="activity" size={15} color={colors.primary} />
              <Text style={[styles.metaText, { color: colors.foreground }]}>
                {recipe.calories} cal
              </Text>
            </View>
          </View>
          <Pressable
            accessibilityRole="button"
            testID="detail-add-to-plan"
            onPress={() => setPlannerOpen(true)}
            style={[
              styles.planButton,
              {
                backgroundColor: colors.primary,
                borderBottomColor: colors.forest,
              },
              liftedSurface(colors.forest),
            ]}
          >
            <Feather
              name="calendar"
              size={17}
              color={colors.primaryForeground}
            />
            <Text
              style={[styles.planButtonText, { color: colors.primaryForeground }]}
            >
              Add to meal plan
            </Text>
            <Feather
              name="arrow-right"
              size={17}
              color={colors.primaryForeground}
            />
          </Pressable>
        </View>

        <View
          style={[
            styles.detailCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              borderBottomColor: colors.sage,
            },
            liftedSurface(colors.forest),
          ]}
        >
          <View style={styles.sectionHeader}>
            <View>
              <Text style={[styles.eyebrow, { color: colors.tomato }]}>
                GET EVERYTHING READY
              </Text>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
                Ingredients
              </Text>
            </View>
            <Text style={[styles.smallNote, { color: colors.mutedForeground }]}>
              {recipe.ingredients.length} items
            </Text>
          </View>
          {recipe.ingredients.map((ingredient, index) => (
            <View
              key={`${ingredient}-${index}`}
              style={[
                styles.ingredientRow,
                index < recipe.ingredients.length - 1 && {
                  borderBottomWidth: StyleSheet.hairlineWidth,
                  borderBottomColor: colors.border,
                },
              ]}
            >
              <View style={[styles.ingredientDot, { backgroundColor: colors.sage }]} />
              <Text style={[styles.ingredientText, { color: colors.foreground }]}>
                {ingredient}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.methodHeading}>
          <Text style={[styles.eyebrow, { color: colors.tomato }]}>
            ONE STEP AT A TIME
          </Text>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Let&apos;s make it
          </Text>
        </View>
        {recipe.steps.map((step, index) => (
          <View key={`${step}-${index}`} style={styles.stepRow}>
            <View
              style={[
                styles.stepNumber,
                { backgroundColor: colors.paleSage },
                liftedSurface(colors.forest),
              ]}
            >
              <Text style={[styles.stepNumberText, { color: colors.primary }]}>
                {index + 1}
              </Text>
            </View>
            <Text style={[styles.stepText, { color: colors.foreground }]}>
              {step}
            </Text>
          </View>
        ))}
        <View style={styles.endNote}>
          <Feather name="heart" size={15} color={colors.tomato} />
          <Text style={[styles.endText, { color: colors.mutedForeground }]}>
            Best served warm, shared with someone.
          </Text>
        </View>
      </ScrollView>

      {plannerOpen ? (
        <AddToPlanModal
          visible
          recipe={recipe}
          onClose={() => setPlannerOpen(false)}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  nav: {
    minHeight: 53,
    paddingHorizontal: 19,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navButton: {
    width: 39,
    height: 39,
    borderWidth: 1,
    borderBottomWidth: 3,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    letterSpacing: 1.1,
  },
  content: { paddingHorizontal: 20, paddingBottom: 45 },
  heroDeck: {
    height: 290,
    position: 'relative',
    marginTop: 8,
    marginBottom: 8,
  },
  heroEdge: {
    ...StyleSheet.absoluteFill,
    top: 8,
    left: 3,
    borderRadius: 28,
  },
  hero: {
    height: 280,
    borderRadius: 25,
    overflow: 'hidden',
  },
  heroImage: { width: '100%', height: '100%' },
  heroPill: {
    position: 'absolute',
    top: 14,
    left: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 25,
  },
  heroPillText: { fontFamily: 'Inter_600SemiBold', fontSize: 10 },
  intro: { paddingTop: 21, paddingBottom: 24 },
  title: { fontFamily: 'serif', fontSize: 26, lineHeight: 32 },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 7,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 17,
    marginTop: 17,
    marginBottom: 19,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaText: { fontFamily: 'Inter_500Medium', fontSize: 10 },
  planButton: {
    minHeight: 52,
    borderRadius: 16,
    borderBottomWidth: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  planButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 13 },
  detailCard: {
    borderWidth: 1,
    borderBottomWidth: 5,
    borderRadius: 22,
    paddingHorizontal: 17,
    paddingTop: 18,
    paddingBottom: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  eyebrow: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 9,
    letterSpacing: 1.1,
    marginBottom: 5,
  },
  sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18 },
  smallNote: { fontFamily: 'Inter_400Regular', fontSize: 10, marginBottom: 2 },
  ingredientRow: {
    minHeight: 43,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  ingredientDot: { width: 7, height: 7, borderRadius: 3.5 },
  ingredientText: { fontFamily: 'Inter_400Regular', fontSize: 12 },
  methodHeading: { marginTop: 26, marginBottom: 14 },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 18,
  },
  stepNumber: {
    width: 31,
    height: 31,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  stepText: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 20,
    paddingTop: 4,
  },
  endNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginTop: 13,
    marginBottom: 12,
  },
  endText: { fontFamily: 'Inter_400Regular', fontSize: 10 },
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
  missingTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 17 },
  backLink: { fontFamily: 'Inter_500Medium', fontSize: 13 },
});
