import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import {
  Alert,
  FlatList,
  Image,
  Pressable,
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
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const categoryId = Array.isArray(id) ? id[0] : id;

  const category = categories.find((item) => item.id === categoryId);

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

  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.notFoundContainer}>
          <View style={styles.notFoundCard}>
            <Text style={styles.eyebrow}>NOT FOUND</Text>
            <Text style={styles.title}>Category not found</Text>
            <Text style={styles.messageBody}>
              No campus category matches &ldquo;{categoryId ?? 'unknown'}&rdquo;. Head back to
              Home to choose an available aisle.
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
      </SafeAreaView>
    );
  }

  const categoryProducts = products.filter(
    (product) => product.categoryId === category.id
  );
  const itemCountLabel =
    categoryProducts.length === 1
      ? '1 item available'
      : `${categoryProducts.length} items available`;

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Stack.Screen options={{ title: category.name }} />

      <FlatList
        data={categoryProducts}
        renderItem={({ item }) => (
          <ProductCard product={item} onAdd={handleAddProduct} />
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={
          categoryProducts.length > 0 ? styles.columnWrapper : undefined
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={true}
        ListHeaderComponent={
          <View style={styles.listHeader}>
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
                <Text style={styles.countText}>
                  {itemCountLabel} · North Block
                </Text>
              </View>
            </View>

            {categoryProducts.length > 0 && (
              <Text style={styles.sectionLabel}>AVAILABLE ITEMS</Text>
            )}
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.eyebrow}>SHELF RESTOCKING</Text>
            <Text style={styles.emptyTitle}>
              No products in {category.name} yet
            </Text>
            <Text style={styles.messageBody}>
              This aisle is open at North Block, and items are currently being restocked. Check
              back soon or browse another category from Home.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    padding: 20,
    paddingBottom: 32,
  },
  listHeader: {
    gap: 14,
    marginBottom: 12,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 12,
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
  countText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.muted,
  },
  sectionLabel: {
    marginTop: 2,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.muted,
  },
  emptyCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 24,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.ink,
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
  messageBody: {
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
