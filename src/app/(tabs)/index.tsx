import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={styles.brandTextGroup}>
            <Text style={styles.appName}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <View style={styles.campusBadge}>
            <Text style={styles.campusBadgeText}>OPEN</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <View style={styles.locationDot} />
          <Text style={styles.locationText}>North Block · Main Campus</Text>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search notebooks, snacks, study gear..."
          placeholderTextColor={Colors.muted}
          returnKeyType="search"
          clearButtonMode="while-editing"
          accessibilityLabel="Search CampusStore items"
        />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={true}>
        <View style={styles.sectionPanel}>
          <Text style={styles.eyebrow}>CAMPUS ESSENTIALS</Text>
          <Text style={styles.sectionHeading}>Shop by Category</Text>
          <Text style={styles.sectionBody}>
            Browse everyday college essentials stocked steps away from your lecture halls—from
            ruled notebooks and lab supplies to quick snacks, cold drinks, and study desk gear.
          </Text>
          <Text style={styles.sectionBody}>
            Category sections will appear here next so you can jump straight to the aisle you need
            and check what is ready on the shelf before your next class starts.
          </Text>
        </View>

        <View style={styles.editorialSection}>
          <Text style={styles.infoHeading}>Pickup at North Block</Text>
          <Text style={styles.infoBody}>
            Skip the off-campus detour. Items stocked at CampusStore are kept ready for quick
            pickup at the North Block counter beside the main staircase.
          </Text>
          <View style={styles.hoursRow}>
            <Text style={styles.hoursLabel}>Store Hours</Text>
            <Text style={styles.hoursValue}>Mon – Sat · 8:00 AM – 8:00 PM</Text>
          </View>
        </View>

        <View style={styles.editorialSection}>
          <Text style={styles.infoHeading}>Stocked for Daily Classes</Text>
          <Text style={styles.infoBody}>
            Whether you need graph paper before a morning lab, an extra charging cable in the
            library, or a snack between afternoon lectures, the essentials stay close by.
          </Text>
        </View>

        <View style={styles.editorialSection}>
          <Text style={styles.infoHeading}>What Launches Next</Text>
          <Text style={styles.infoBody}>
            Interactive category shelves, live search filtering, item detail pages, and a pickup
            bag will roll out across the upcoming milestones.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  brandTextGroup: {
    flex: 1,
  },
  appName: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.ink,
    letterSpacing: -0.4,
  },
  tagline: {
    marginTop: 2,
    fontSize: 15,
    color: Colors.muted,
  },
  campusBadge: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    marginTop: 4,
  },
  campusBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.surface,
    letterSpacing: 0.6,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },
  locationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.accent,
  },
  locationText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.accent,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  searchInput: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 46,
    fontSize: 15,
    color: Colors.ink,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 36,
    gap: 20,
  },
  sectionPanel: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 20,
    gap: 10,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.accent,
  },
  sectionHeading: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.ink,
  },
  sectionBody: {
    fontSize: 15,
    lineHeight: 23,
    color: Colors.ink,
  },
  editorialSection: {
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: 8,
  },
  infoHeading: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.ink,
  },
  infoBody: {
    fontSize: 15,
    lineHeight: 23,
    color: Colors.muted,
  },
  hoursRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: Colors.surface,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  hoursLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.ink,
  },
  hoursValue: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.accent,
  },
});
