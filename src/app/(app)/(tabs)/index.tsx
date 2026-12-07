
import { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import { BrandColors } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
  const { user, isAdmin, signOutUser } = useAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const { width } = useWindowDimensions();

  const isWideScreen = width >= 850;

  const handleSignOut = async () => {
    try {
      setIsSigningOut(true);
      await signOutUser();
    } catch (error) {
      console.error('Sign out failed:', error);
      setIsSigningOut(false);
    }
  };

  const firstName = user?.displayName?.trim().split(' ')[0] || 'Member';

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logo}>HB+</Text>

          <Pressable
            onPress={handleSignOut}
            disabled={isSigningOut}
            accessibilityRole="button"
            accessibilityLabel="Log out"
            style={({ pressed }) => [
              styles.logoutButton,
              (pressed || isSigningOut) && styles.pressed,
            ]}
          >
            {isSigningOut ? (
              <ActivityIndicator size="small" color={BrandColors.petrol} />
            ) : (
              <Text style={styles.logoutText}>Log out</Text>
            )}
          </Pressable>
        </View>

        <View style={styles.intro}>
          <Text style={styles.eyebrow}>MEMBER DASHBOARD</Text>

          <Text style={styles.heading}>
            Welcome, {firstName}.
          </Text>

          <Text style={styles.description}>
            Your space for health, performance and wellbeing.
          </Text>
        </View>

        <View style={styles.membershipSection}>
          <Text style={styles.sectionLabel}>YOUR HB+ ACCOUNT</Text>

          <View style={styles.membershipCard}>
            <View style={styles.membershipTop}>
              <Text style={styles.membershipTitle}>HB+ Account</Text>

              <View style={styles.badgeRow}>
                <View style={styles.activeBadge}>
                  <Text style={styles.activeText}>SIGNED IN</Text>
                </View>

                <View
                  style={[styles.activeBadge, isAdmin && styles.adminBadge]}
                >
                  <Text
                    style={[styles.activeText, isAdmin && styles.adminText]}
                  >
                    {isAdmin ? 'ADMIN' : 'USER'}
                  </Text>
                </View>
              </View>
            </View>

            <Text style={styles.membershipDescription}>
              Your official HB+ account is verified and connected.
            </Text>

            <Text style={styles.memberEmail}>
              {user?.email}
            </Text>
          </View>
        </View>

        {isAdmin ? (
          <View style={styles.quickSection}>
            <Text style={styles.sectionLabel}>ADMINISTRATION</Text>

            <Pressable
              style={({ pressed }) => [
                styles.adminCard,
                pressed && styles.pressed,
              ]}
              onPress={() => router.push('/admin')}
              accessibilityRole="button"
            >
              <View style={styles.adminCardContent}>
                <Text style={styles.adminCardTitle}>Manage members</Text>
                <Text style={styles.adminCardDescription}>
                  View every HB+ member and manage their roles.
                </Text>
              </View>
              <Text style={styles.adminCardArrow}>→</Text>
            </Pressable>
          </View>
        ) : null}

        <View style={styles.quickSection}>
          <Text style={styles.sectionLabel}>YOUR SPACE</Text>

          <View
            style={[
              styles.quickGrid,
              isWideScreen && styles.quickGridWide,
            ]}
          >
            <Pressable
              style={styles.quickCard}
              onPress={() => router.navigate('/(app)/(tabs)/activity')}
            >
              <Text style={styles.quickNumber}>01</Text>
              <Text style={styles.quickTitle}>Activity</Text>
              <Text style={styles.quickDescription}>
                Your activity overview.
              </Text>
            </Pressable>

            <Pressable
              style={styles.quickCard}
              onPress={() => router.navigate('/(app)/(tabs)/profile')}
            >
              <Text style={styles.quickNumber}>02</Text>
              <Text style={styles.quickTitle}>Profile</Text>
              <Text style={styles.quickDescription}>
                Your personal information.
              </Text>
            </Pressable>

            <Pressable
              style={styles.quickCard}
              onPress={() => router.navigate('/(app)/(tabs)/wellbeing')}
            >
              <Text style={styles.quickNumber}>03</Text>
              <Text style={styles.quickTitle}>Wellbeing</Text>
              <Text style={styles.quickDescription}>
                Your health and wellbeing space.
              </Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.footer}>
          HB+  ·  BETTER HEALTH. BETTER POSSIBILITIES.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BrandColors.ivory,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
  },
  container: {
    width: '100%',
    maxWidth: 1100,
    paddingHorizontal: 28,
    paddingTop: 32,
    paddingBottom: 120,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: BrandColors.border,
  },
  logo: {
    fontSize: 28,
    fontWeight: '800',
    color: BrandColors.petrol,
  },
  intro: {
    paddingTop: 64,
    paddingBottom: 48,
  },
  eyebrow: {
    color: BrandColors.teal,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 16,
  },
  heading: {
    color: BrandColors.petrol,
    fontSize: 42,
    fontWeight: '700',
    marginBottom: 12,
  },
  description: {
    color: BrandColors.muted,
    fontSize: 16,
    lineHeight: 26,
  },
  membershipSection: {
    marginBottom: 44,
  },
  sectionLabel: {
    color: BrandColors.petrol,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  membershipCard: {
    backgroundColor: BrandColors.white,
    borderWidth: 1,
    borderColor: BrandColors.border,
    padding: 26,
    borderRadius: 8,
  },
  membershipTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  membershipTitle: {
    color: BrandColors.petrol,
    fontSize: 22,
    fontWeight: '700',
  },
  activeBadge: {
    backgroundColor: BrandColors.sage,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  activeText: {
    color: BrandColors.petrol,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  membershipDescription: {
    color: BrandColors.muted,
    fontSize: 14,
    marginTop: 16,
  },
  memberEmail: {
    color: BrandColors.charcoal,
    fontSize: 13,
    marginTop: 10,
  },
  logoutButton: {
    borderWidth: 1,
    borderColor: BrandColors.border,
    backgroundColor: BrandColors.white,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 6,
    minWidth: 84,
    alignItems: 'center',
  },
  logoutText: {
    color: BrandColors.petrol,
    fontSize: 13,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.7,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  adminBadge: {
    backgroundColor: BrandColors.petrol,
  },
  adminText: {
    color: BrandColors.white,
  },
  adminCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: BrandColors.petrol,
    padding: 24,
    borderRadius: 8,
  },
  adminCardContent: {
    flex: 1,
    gap: 6,
  },
  adminCardTitle: {
    color: BrandColors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  adminCardDescription: {
    color: '#C4D1CD',
    fontSize: 13,
    lineHeight: 20,
  },
  adminCardArrow: {
    color: BrandColors.white,
    fontSize: 22,
  },
  quickSection: {
    marginBottom: 56,
  },
  quickGrid: {
    gap: 14,
  },
  quickGridWide: {
    flexDirection: 'row',
  },
  quickCard: {
    flex: 1,
    minWidth: 0,
    backgroundColor: BrandColors.sage,
    padding: 22,
    borderRadius: 8,
    minHeight: 145,
  },
  quickNumber: {
    color: BrandColors.teal,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 20,
  },
  quickTitle: {
    color: BrandColors.petrol,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  quickDescription: {
    color: BrandColors.muted,
    fontSize: 13,
    lineHeight: 20,
  },
  footer: {
    color: BrandColors.muted,
    fontSize: 10,
    letterSpacing: 1.2,
    textAlign: 'center',
  },
});
