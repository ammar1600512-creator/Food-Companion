import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { recipes } from '@/data/recipes';
import { useColors } from '@/hooks/useColors';
import { usePlanner } from '@/context/PlannerContext';
import { getNextSevenDays } from '@/utils/dates';
import {
  gentlePerspective,
  liftedSurface,
  slightPerspective,
} from '@/constants/dimensional';

export default function HomeScreen() {
  const colors = useColors();
  const router = useRouter();
  const { plan, isReady } = usePlanner();
  const featured = recipes[0];
  const today = getNextSevenDays()[0];
  const plannedToday = Object.values(plan[today.key] ?? {}).filter(Boolean)
    .length;
  const weekCount = getNextSevenDays().reduce(
    (total, day) =>
      total + Object.values(plan[day.key] ?? {}).filter(Boolean).length,
    0,
  );

  const goToRecipe = () =>
    router.push({
      pathname: '/recipe/[id]',
      params: { id: featured.id },
    });

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.topline}>
          <View>
            <Text style={[styles.brand, { color: colors.primary }]}>
              the good table
            </Text>
            <Text style={[styles.greeting, { color: colors.foreground }]}>
              A little more delicious.
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Find a recipe"
            testID="home-search"
            onPress={() => router.push('/recipes')}
            style={[
              styles.searchButton,
              { backgroundColor: colors.card, borderColor: colors.border },
              liftedSurface(colors.forest),
            ]}
          >
            <Feather name="search" size={19} color={colors.foreground} />
          </Pressable>
        </View>

        <View
          style={[
            styles.featuredDeck,
            liftedSurface(colors.forest, 'strong'),
            gentlePerspective,
          ]}
        >
          <View
            pointerEvents="none"
            style={[styles.featuredEdge, { backgroundColor: colors.sage }]}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`View featured recipe ${featured.title}`}
            testID="featured-recipe"
            onPress={goToRecipe}
            style={styles.featured}
          >
            <Image source={featured.image} style={styles.featureImage} />
            <View
              style={[styles.featureScrim, { backgroundColor: colors.overlay }]}
            />
            <View style={styles.featureTop}>
              <View style={[styles.featureLabel, { backgroundColor: colors.card }]}>
                <Text style={[styles.featureLabelText, { color: colors.forest }]}>
                  THIS WEEK&apos;S PICK
                </Text>
              </View>
              <View
                style={[
                  styles.featureTime,
                  { backgroundColor: colors.overlayStrong },
                ]}
              >
                <Feather name="clock" size={13} color={colors.primaryForeground} />
                <Text
                  style={[
                    styles.featureTimeText,
                    { color: colors.primaryForeground },
                  ]}
                >
                  {featured.timeMinutes} min
                </Text>
              </View>
            </View>
            <View style={styles.featureCopy}>
              <Text
                numberOfLines={2}
                style={[styles.featureTitle, { color: colors.primaryForeground }]}
              >
                {featured.title}
              </Text>
              <Text
                numberOfLines={1}
                style={[
                  styles.featureSubtitle,
                  { color: colors.primaryForeground },
                ]}
              >
                {featured.subtitle}
              </Text>
              <View
                style={[
                  styles.featureAction,
                  { backgroundColor: colors.butter },
                ]}
              >
                <Text style={[styles.featureActionText, { color: colors.forest }]}>
                  Make it tonight
                </Text>
                <Feather name="arrow-up-right" size={16} color={colors.forest} />
              </View>
            </View>
          </Pressable>
        </View>

        <View style={styles.sectionHeading}>
          <View>
            <Text style={[styles.eyebrow, { color: colors.tomato }]}>
              YOUR WEEK, AT A GLANCE
            </Text>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              A plan that feels good
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open weekly meal plan"
            onPress={() => router.push('/plan')}
            hitSlop={8}
          >
            <Feather name="arrow-right" size={20} color={colors.primary} />
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          testID="open-meal-plan"
          onPress={() => router.push('/plan')}
          style={[
            styles.weekCard,
              {
                backgroundColor: colors.paleSage,
                borderColor: colors.sage,
                borderBottomColor: colors.sage,
              },
              liftedSurface(colors.forest),
              slightPerspective,
          ]}
        >
          <View style={[styles.weekIcon, { backgroundColor: colors.card }]}>
            <Feather name="calendar" size={20} color={colors.primary} />
          </View>
          <View style={styles.weekCopy}>
            <Text style={[styles.weekTitle, { color: colors.foreground }]}>
              {isReady ? `${weekCount} meals planned` : 'Getting your week ready'}
            </Text>
            <Text style={[styles.weekSubtitle, { color: colors.mutedForeground }]}>
              {plannedToday > 0
                ? `${plannedToday} on the menu today`
                : 'Your next good meal is one tap away'}
            </Text>
          </View>
          <Feather name="chevron-right" size={19} color={colors.primary} />
        </Pressable>

        <View style={styles.sectionHeading}>
          <View>
            <Text style={[styles.eyebrow, { color: colors.tomato }]}>
              GOOD FOOD, NO FUSS
            </Text>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              Start with a craving
            </Text>
          </View>
        </View>

        <View style={styles.shortcutRow}>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/recipes')}
            style={[
              styles.shortcut,
              {
                backgroundColor: colors.butter,
                borderColor: colors.butter,
                borderBottomColor: colors.accent,
              },
              liftedSurface(colors.forest),
              slightPerspective,
            ]}
          >
            <View
              style={[
                styles.shortcutIcon,
                { backgroundColor: colors.card },
                liftedSurface(colors.forest),
              ]}
            >
              <Feather name="book-open" size={18} color={colors.tomato} />
            </View>
            <Text style={[styles.shortcutTitle, { color: colors.foreground }]}>
              Find a recipe
            </Text>
            <Text
              style={[styles.shortcutSubtitle, { color: colors.mutedForeground }]}
            >
              Eight kitchen favorites
            </Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/grocery')}
            style={[
              styles.shortcut,
              {
                backgroundColor: colors.sage,
                borderColor: colors.sage,
                borderBottomColor: colors.primary,
              },
              liftedSurface(colors.forest),
              slightPerspective,
            ]}
          >
            <View
              style={[
                styles.shortcutIcon,
                { backgroundColor: colors.card },
                liftedSurface(colors.forest),
              ]}
            >
              <Feather name="shopping-bag" size={18} color={colors.primary} />
            </View>
            <Text style={[styles.shortcutTitle, { color: colors.foreground }]}>
              Shop smarter
            </Text>
            <Text
              style={[styles.shortcutSubtitle, { color: colors.mutedForeground }]}
            >
              Your list, all in one place
            </Text>
          </Pressable>
        </View>

        <View style={styles.bottomNote}>
          <Feather name="heart" size={14} color={colors.tomato} />
          <Text style={[styles.noteText, { color: colors.mutedForeground }]}>
            Made for real life and second helpings.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { paddingHorizontal: 21, paddingTop: 12, paddingBottom: 116 },
  topline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 21,
  },
  brand: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  greeting: {
    fontFamily: 'serif',
    fontSize: 21,
    marginTop: 5,
  },
  searchButton: {
    width: 44,
    height: 44,
    borderWidth: 1,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredDeck: {
    height: 369,
    marginBottom: 30,
    position: 'relative',
    overflow: 'visible',
  },
  featuredEdge: {
    ...StyleSheet.absoluteFill,
    top: 8,
    left: 3,
    borderRadius: 28,
  },
  featured: {
    height: 356,
    borderRadius: 26,
    overflow: 'hidden',
  },
  featureImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  featureScrim: { ...StyleSheet.absoluteFill },
  featureTop: {
    position: 'absolute',
    top: 15,
    left: 15,
    right: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  featureLabel: {
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 30,
  },
  featureLabelText: {
    fontSize: 9,
    letterSpacing: 1,
    fontFamily: 'Inter_700Bold',
  },
  featureTime: {
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  featureTimeText: {
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
  },
  featureCopy: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 18,
  },
  featureTitle: {
    fontFamily: 'serif',
    fontSize: 27,
    lineHeight: 32,
    maxWidth: 285,
  },
  featureSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    marginTop: 6,
    opacity: 0.94,
  },
  featureAction: {
    marginTop: 15,
    minHeight: 42,
    borderRadius: 14,
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  featureActionText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
  },
  sectionHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 14,
  },
  eyebrow: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 9,
    letterSpacing: 1.1,
    marginBottom: 5,
  },
  sectionTitle: {
    fontFamily: 'serif',
    fontSize: 19,
  },
  weekCard: {
    minHeight: 84,
    borderWidth: 1,
    borderBottomWidth: 5,
    borderRadius: 21,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  weekIcon: {
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  weekCopy: { flex: 1 },
  weekTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
  },
  weekSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    marginTop: 4,
  },
  shortcutRow: {
    flexDirection: 'row',
    gap: 12,
  },
  shortcut: {
    flex: 1,
    minHeight: 144,
    borderRadius: 21,
    borderWidth: 1,
    borderBottomWidth: 5,
    padding: 14,
  },
  shortcutIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  shortcutTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
  },
  shortcutSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    lineHeight: 15,
    marginTop: 5,
  },
  bottomNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginTop: 27,
  },
  noteText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
  },
});
