import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import { Colors } from '@/constants/theme';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  function handleBackToHome() {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace('/');
  }

  function handleAddProduct(product: Product) {
    Alert.alert(
      'Cart Coming Soon',
      `${product.name} — cart functionality will be added in a future release.`
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={true}>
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
              <Text style={styles.locationText}>
                North Block · {categoryProducts.length} items ready
              </Text>
            </View>
          </View>

          <Text style={styles.sectionLabel}>AVAILABLE ITEMS</Text>

          <View style={styles.productList}>
            {categoryProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={handleAddProduct}
              />
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.notFoundContainer}>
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
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 32,
    gap: 14,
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
    height: 140,
    backgroundColor: Colors.border,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  cardBody: {
    padding: 16,
    gap: 4,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.accent,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.ink,
  },
  locationText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.muted,
  },
  sectionLabel: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.muted,
  },
  productList: {
    gap: 12,
  },
  notFoundContainer: {
    flex: 1,
    padding: 20,
  },
  notFoundCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 24,
    gap: 10,
  },
  placeholderBody: {
    fontSize: 15,
    lineHeight: 22,
    color: Colors.muted,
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
