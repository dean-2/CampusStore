import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';
import { categories } from '@/data/categories';

export default function CategoryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const category = categories.find((item) => item.id === id);

  function handleBackToHome() {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace('/');
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <View style={styles.container}>
        {category ? (
          <>
            <View style={styles.categoryCard}>
              <View style={styles.imageWrapper}>
                <Image
                  source={{ uri: category.image }}
                  style={styles.image}
                  resizeMode="cover"
                />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.eyebrow}>CAMPUS CATEGORY</Text>
                <Text style={styles.title}>{category.name}</Text>
                <Text style={styles.locationText}>North Block · Main Campus</Text>
              </View>
            </View>

            <View style={styles.placeholderCard}>
              <Text style={styles.placeholderHeading}>Products coming next</Text>
              <Text style={styles.placeholderBody}>
                Items for {category.name} will load here in the next milestone so you can check
                stock and pricing before picking up at North Block.
              </Text>
            </View>
          </>
        ) : (
          <View style={styles.notFoundCard}>
            <Text style={styles.eyebrow}>NOT FOUND</Text>
            <Text style={styles.title}>Category not found</Text>
            <Text style={styles.placeholderBody}>
              No campus category matches &ldquo;{id ?? 'unknown'}&rdquo;. Head back to Home to
              choose an available aisle.
            </Text>
            <Pressable
              style={({ pressed }) => [
                styles.backButton,
                pressed && styles.backButtonPressed,
              ]}
              onPress={handleBackToHome}
              accessibilityRole="button"
              accessibilityLabel="Back to Home">
              <Text style={styles.backButtonText}>Back to Home</Text>
            </Pressable>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
  categoryCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  imageWrapper: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: Colors.border,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  cardBody: {
    padding: 20,
    gap: 6,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.accent,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.ink,
  },
  locationText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.muted,
  },
  placeholderCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 20,
    gap: 8,
  },
  placeholderHeading: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.ink,
  },
  placeholderBody: {
    fontSize: 15,
    lineHeight: 22,
    color: Colors.muted,
  },
  notFoundCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 24,
    gap: 10,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginTop: 6,
    backgroundColor: Colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 10,
  },
  backButtonPressed: {
    opacity: 0.85,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.surface,
  },
});
