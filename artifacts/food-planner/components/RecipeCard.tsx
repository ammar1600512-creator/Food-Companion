import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { usePlanner } from '@/context/PlannerContext';
import type { Recipe } from '@/types/food';
import { liftedSurface, slightPerspective } from '@/constants/dimensional';

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  const colors = useColors();
  const router = useRouter();
  const { favorites, toggleFavorite } = usePlanner();
  const isFavorite = favorites.includes(recipe.id);

  return (
    <View
      style={[
        styles.cardShell,
        liftedSurface(colors.forest),
        slightPerspective,
      ]}
    >
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            borderBottomColor: colors.sage,
          },
        ]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Open ${recipe.title}`}
          testID={`recipe-card-${recipe.id}`}
          onPress={() =>
            router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })
          }
        >
          <View style={styles.imageWrap}>
            <Image source={recipe.image} style={styles.image} resizeMode="cover" />
            <View
              style={[
                styles.categoryPill,
                { backgroundColor: colors.card + 'E8' },
              ]}
            >
              <Text style={[styles.categoryText, { color: colors.forest }]}>
                {recipe.category}
              </Text>
            </View>
          </View>
        </Pressable>
        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Pressable
              style={styles.titlePressable}
              accessibilityRole="button"
              onPress={() =>
                router.push({
                  pathname: '/recipe/[id]',
                  params: { id: recipe.id },
                })
              }
            >
              <Text
                numberOfLines={1}
                style={[styles.title, { color: colors.foreground }]}
              >
                {recipe.title}
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                isFavorite ? 'Remove from saved recipes' : 'Save recipe'
              }
              testID={`favorite-${recipe.id}`}
              hitSlop={8}
              onPress={() => toggleFavorite(recipe.id)}
            >
              <Feather
                name={isFavorite ? 'heart' : 'heart'}
                size={19}
                color={isFavorite ? colors.tomato : colors.mutedForeground}
                fill={isFavorite ? colors.tomato : 'transparent'}
              />
            </Pressable>
          </View>
          <Text
            numberOfLines={2}
            style={[styles.subtitle, { color: colors.mutedForeground }]}
          >
            {recipe.subtitle}
          </Text>
          <View style={styles.metaRow}>
            <Feather name="clock" size={14} color={colors.primary} />
            <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
              {recipe.timeMinutes} min
            </Text>
            <View style={[styles.dot, { backgroundColor: colors.border }]} />
            <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
              {recipe.calories} cal
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardShell: {
    borderRadius: 22,
    marginBottom: 16,
  },
  card: {
    borderWidth: 1,
    borderBottomWidth: 5,
    borderRadius: 22,
    overflow: 'hidden',
  },
  imageWrap: {
    height: 176,
    position: 'relative',
    overflow: 'hidden',
    borderTopLeftRadius: 21,
    borderTopRightRadius: 21,
  },
  image: {
    height: '100%',
    width: '100%',
  },
  categoryPill: {
    position: 'absolute',
    left: 14,
    top: 14,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 30,
  },
  categoryText: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  titlePressable: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    lineHeight: 22,
    fontFamily: 'serif',
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    fontFamily: 'Inter_400Regular',
    marginTop: 5,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 7,
  },
  metaText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    marginHorizontal: 3,
  },
});
