import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      <View style={styles.details}>
        <View>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
          <Text style={styles.quantity}>{product.quantity}</Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.addButtonPressed,
            ]}
            onPress={() => onAdd(product)}
            hitSlop={4}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}>
            <Text style={styles.addButtonText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
    gap: 12,
  },
  imageWrapper: {
    width: 92,
    height: 92,
    borderRadius: 10,
    backgroundColor: Colors.border,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  details: {
    flex: 1,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 21,
    color: Colors.ink,
  },
  quantity: {
    marginTop: 3,
    fontSize: 13,
    color: Colors.muted,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    gap: 8,
  },
  price: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.ink,
  },
  addButton: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonPressed: {
    opacity: 0.85,
  },
  addButtonText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
    color: Colors.surface,
  },
});
