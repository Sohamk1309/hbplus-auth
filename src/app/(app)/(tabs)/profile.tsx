
import { useState } from 'react';
import {
    ActivityIndicator,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { BrandColors, MaxContentWidth } from '@/constants/theme';
import { ALLOWED_EMAIL_DOMAIN } from '@/constants/auth';
import { useAuth } from '@/contexts/auth-context';

export default function ProfileScreen() {
  const { user, role, signOutUser } = useAuth();

  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState<string | null>(null);

  const displayName = user?.displayName || 'HB+ Member';
  const email = user?.email || 'No email available';
  const initial = displayName.charAt(0).toUpperCase();
  const profilePhoto = user?.photoURL;

  const handleSignOut = async () => {
    try {
      setIsSigningOut(true);
      setSignOutError(null);
      await signOutUser();
    } catch (error) {
      console.error('Sign out failed:', error);
      setSignOutError('Unable to sign out. Please try again.');
      setIsSigningOut(false);
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        {/* Page introduction */}
        <View style={styles.intro}>
          <Text style={styles.eyebrow}>YOUR ACCOUNT</Text>
          <Text style={styles.heading}>Your profile.</Text>
          <Text style={styles.subtitle}>
            Your personal space within HB+.
          </Text>
        </View>

        {/* Profile header */}
        <View style={styles.profileCard}>
            <View style={styles.avatar}>
                {profilePhoto ? (
                    <Image
                    source={{ uri: profilePhoto }}
                    style={styles.avatarImage}
                    />
                ) : (
                    <Text style={styles.avatarText}>{initial}</Text>
                )}
            </View>

          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{displayName}</Text>
            <Text style={styles.profileEmail}>{email}</Text>

            <View style={styles.accountBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.accountBadgeText}>
                {role === 'admin' ? 'Signed in · Admin' : 'Signed in · User'}
              </Text>
            </View>
          </View>
        </View>

        {/* Account information */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionEyebrow}>PERSONAL DETAILS</Text>
            <Text style={styles.sectionTitle}>Account information</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Display name</Text>
              <Text style={styles.detailValue}>{displayName}</Text>
            </View>

            <View style={styles.rowDivider} />

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Email address</Text>
              <Text style={styles.detailValue}>{email}</Text>
            </View>

            <View style={styles.rowDivider} />

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Account domain</Text>
              <Text style={styles.domainValue}>
                {`@${ALLOWED_EMAIL_DOMAIN}`}
              </Text>
            </View>
          </View>
        </View>

        {/* Account access */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionEyebrow}>ACCOUNT ACCESS</Text>
            <Text style={styles.sectionTitle}>Your HB+ account</Text>
          </View>

          <View style={styles.accessCard}>
            <View style={styles.accessIcon}>
              <Text style={styles.accessIconText}>✓</Text>
            </View>

            <View style={styles.accessContent}>
              <Text style={styles.accessTitle}>Official domain access</Text>
                <Text style={styles.accessDescription}>
                    Your account is signed in using the official HB+ email domain.
                </Text>
            </View>
          </View>
        </View>

        {/* Preferences */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionEyebrow}>MAKE IT YOURS</Text>
            <Text style={styles.sectionTitle}>Preferences</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.preferenceTitle}>Personalise your experience</Text>
            <Text style={styles.preferenceDescription}>
              App preferences and notification settings will be available here
              in a future update.
            </Text>
          </View>
        </View>

        {/* Sign out */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionEyebrow}>ACCOUNT ACTIONS</Text>
            <Text style={styles.sectionTitle}>Sign out</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.signOutDescription}>
              Sign out of your HB+ account on this device.
            </Text>

            <Pressable
              onPress={handleSignOut}
              disabled={isSigningOut}
              style={({ pressed }) => [
                styles.signOutButton,
                pressed && styles.buttonPressed,
                isSigningOut && styles.buttonDisabled,
              ]}
            >
              {isSigningOut ? (
                <ActivityIndicator color={BrandColors.white} />
              ) : (
                <Text style={styles.signOutButtonText}>Sign out</Text>
              )}
            </Pressable>

            {signOutError && (
              <Text style={styles.errorText}>{signOutError}</Text>
            )}
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerBrand}>HB+</Text>
          <Text style={styles.footerText}>
            Your wellbeing journey, thoughtfully supported.
          </Text>
          <Text style={styles.footerNote}>
            Account information is provided by Firebase Authentication.
          </Text>
        </View>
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
    paddingHorizontal: 24,
    paddingTop: 42,
    paddingBottom: 120,
    alignItems: 'center',
  },

  container: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },

  intro: {
    marginBottom: 28,
  },

  eyebrow: {
    color: BrandColors.teal,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 12,
  },

  heading: {
    color: BrandColors.petrol,
    fontSize: 34,
    fontWeight: '600',
    letterSpacing: -1,
  },

  subtitle: {
    color: BrandColors.muted,
    fontSize: 14,
    marginTop: 10,
  },

  profileCard: {
    backgroundColor: BrandColors.petrol,
    borderRadius: 12,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 36,
  },

  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#35565C',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 18,
  },

  avatarText: {
    color: BrandColors.white,
    fontSize: 27,
    fontWeight: '600',
  },

  profileInfo: {
    flex: 1,
    minWidth: 0,
  },

  profileName: {
    color: BrandColors.white,
    fontSize: 20,
    fontWeight: '600',
  },

  profileEmail: {
    color: '#C4D1CD',
    fontSize: 12,
    marginTop: 5,
  },

  accountBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#35565C',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 12,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#A9C9BB',
    marginRight: 7,
  },

  accountBadgeText: {
    color: '#D8E8DE',
    fontSize: 10,
    fontWeight: '600',
  },

  section: {
    marginBottom: 32,
  },

  sectionHeading: {
    marginBottom: 14,
  },

  sectionEyebrow: {
    color: BrandColors.teal,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.7,
    marginBottom: 5,
  },

  sectionTitle: {
    color: BrandColors.petrol,
    fontSize: 23,
    fontWeight: '600',
  },

  card: {
    backgroundColor: BrandColors.white,
    borderColor: BrandColors.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 22,
  },

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
    gap: 12,
  },

  detailLabel: {
    color: BrandColors.muted,
    fontSize: 12,
    flexShrink: 0,
  },

  detailValue: {
    color: BrandColors.charcoal,
    fontSize: 12,
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
  },

  domainValue: {
    color: BrandColors.teal,
    fontSize: 12,
    fontWeight: '700',
  },

  rowDivider: {
    height: 1,
    backgroundColor: BrandColors.border,
  },

  accessCard: {
    backgroundColor: BrandColors.sage,
    borderColor: '#D2DFD5',
    borderWidth: 1,
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },

  accessIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: BrandColors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  accessIconText: {
    color: BrandColors.teal,
    fontSize: 22,
    fontWeight: '700',
  },

  accessContent: {
    flex: 1,
  },

  accessTitle: {
    color: BrandColors.petrol,
    fontSize: 14,
    fontWeight: '600',
  },

  accessDescription: {
    color: BrandColors.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 5,
  },

  preferenceTitle: {
    color: BrandColors.petrol,
    fontSize: 15,
    fontWeight: '600',
  },

  preferenceDescription: {
    color: BrandColors.muted,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 7,
  },

  signOutDescription: {
    color: BrandColors.muted,
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 18,
  },

  signOutButton: {
    backgroundColor: BrandColors.petrol,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  signOutButtonText: {
    color: BrandColors.white,
    fontSize: 13,
    fontWeight: '600',
  },

  buttonPressed: {
    opacity: 0.8,
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  errorText: {
    color: BrandColors.errorText,
    fontSize: 12,
    marginTop: 12,
  },

  footer: {
    borderTopWidth: 1,
    borderTopColor: BrandColors.border,
    paddingTop: 24,
    marginTop: 4,
    marginBottom: 20,
  },

  footerBrand: {
    color: BrandColors.petrol,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 1,
  },

  footerText: {
    color: BrandColors.charcoal,
    fontSize: 12,
    marginTop: 7,
  },

  footerNote: {
    color: BrandColors.muted,
    fontSize: 10,
    marginTop: 14,
  },

  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 34,
  },
});
