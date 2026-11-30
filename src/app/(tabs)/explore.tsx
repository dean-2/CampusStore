import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.eyebrow}>NEXT MILESTONE</Text>
          <Text style={styles.title}>Explore</Text>
          <Text style={styles.subtitle}>
            Category browsing, item details, and live search results will live here in upcoming
            milestones.
          </Text>
        </View>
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
    justifyContent: 'center',
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 20,
    gap: 8,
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
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: Colors.muted,
  },
});
