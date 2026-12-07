import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';

import { type UserRole } from '@/constants/auth';
import { BrandColors } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';
import {
  listAllUsers,
  updateUserRole,
  type UserProfile,
} from '@/lib/user-service';

/**
 * Admin-only screen. Protected twice:
 *  1. Route level: `Stack.Protected guard={isAdmin}` in (app)/_layout.tsx
 *  2. Data level: firestore.rules only let admins list users / change roles.
 */
export default function AdminScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const [members, setMembers] = useState<UserProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingUid, setUpdatingUid] = useState<string | null>(null);

  const loadMembers = useCallback(async () => {
    try {
      setError(null);
      setIsLoading(true);
      setMembers(await listAllUsers());
    } catch (loadError) {
      console.error('Failed to load members:', loadError);
      setError('Unable to load members. You may not have admin access.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMembers();
  }, [loadMembers]);

  const handleRoleChange = async (member: UserProfile) => {
    const nextRole: UserRole = member.role === 'admin' ? 'user' : 'admin';

    try {
      setError(null);
      setUpdatingUid(member.uid);
      await updateUserRole(member.uid, nextRole);
      setMembers((current) =>
        current.map((m) =>
          m.uid === member.uid ? { ...m, role: nextRole } : m
        )
      );
    } catch (updateError) {
      console.error('Failed to update role:', updateError);
      setError('Unable to update this role. Please try again.');
    } finally {
      setUpdatingUid(null);
    }
  };

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const adminCount = members.filter((m) => m.role === 'admin').length;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable
            onPress={goBack}
            accessibilityRole="button"
            accessibilityLabel="Back to dashboard"
            style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
          >
            <Text style={styles.backText}>← Dashboard</Text>
          </Pressable>

          <View style={styles.adminBadge}>
            <Text style={styles.adminBadgeText}>ADMIN</Text>
          </View>
        </View>

        <View style={styles.intro}>
          <Text style={styles.eyebrow}>ADMINISTRATION</Text>
          <Text style={styles.heading}>Members.</Text>
          <Text style={styles.description}>
            Everyone who has signed in with an official HB+ account.
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{members.length}</Text>
            <Text style={styles.statLabel}>TOTAL MEMBERS</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{adminCount}</Text>
            <Text style={styles.statLabel}>ADMINS</Text>
          </View>
        </View>

        {error ? (
          <View style={styles.errorBox} accessibilityRole="alert">
            <Text style={styles.errorText}>{error}</Text>
            <Pressable onPress={loadMembers}>
              <Text style={styles.retryText}>Retry</Text>
            </Pressable>
          </View>
        ) : null}

        {isLoading ? (
          <View style={styles.loading}>
            <ActivityIndicator color={BrandColors.petrol} />
          </View>
        ) : (
          <View style={styles.list}>
            {members.map((member) => {
              const isSelf = member.uid === user?.uid;
              const isAdminMember = member.role === 'admin';

              return (
                <View key={member.uid} style={styles.memberRow}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                      {member.displayName.charAt(0).toUpperCase()}
                    </Text>
                  </View>

                  <View style={styles.memberInfo}>
                    <Text style={styles.memberName} numberOfLines={1}>
                      {member.displayName}
                      {isSelf ? '  (you)' : ''}
                    </Text>
                    <Text style={styles.memberEmail} numberOfLines={1}>
                      {member.email}
                    </Text>
                    <Text style={styles.memberMeta}>
                      Last login:{' '}
                      {member.lastLoginAt
                        ? member.lastLoginAt.toLocaleString()
                        : '—'}
                    </Text>
                  </View>

                  <View style={styles.memberActions}>
                    <View
                      style={[
                        styles.roleBadge,
                        isAdminMember && styles.roleBadgeAdmin,
                      ]}
                    >
                      <Text
                        style={[
                          styles.roleText,
                          isAdminMember && styles.roleTextAdmin,
                        ]}
                      >
                        {member.role.toUpperCase()}
                      </Text>
                    </View>

                    {!isSelf ? (
                      <Pressable
                        onPress={() => handleRoleChange(member)}
                        disabled={updatingUid === member.uid}
                        accessibilityRole="button"
                        style={({ pressed }) => [
                          styles.roleButton,
                          pressed && styles.pressed,
                        ]}
                      >
                        {updatingUid === member.uid ? (
                          <ActivityIndicator
                            size="small"
                            color={BrandColors.petrol}
                          />
                        ) : (
                          <Text style={styles.roleButtonText}>
                            {isAdminMember ? 'Make user' : 'Make admin'}
                          </Text>
                        )}
                      </Pressable>
                    ) : null}
                  </View>
                </View>
              );
            })}
          </View>
        )}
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
    paddingBottom: 64,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: BrandColors.border,
  },
  backButton: {
    paddingVertical: 8,
  },
  backText: {
    color: BrandColors.petrol,
    fontSize: 14,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.7,
  },
  adminBadge: {
    backgroundColor: BrandColors.petrol,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  adminBadgeText: {
    color: BrandColors.white,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  intro: {
    paddingTop: 48,
    paddingBottom: 32,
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
  statsRow: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    backgroundColor: BrandColors.white,
    borderWidth: 1,
    borderColor: BrandColors.border,
    borderRadius: 8,
    padding: 20,
  },
  statValue: {
    color: BrandColors.petrol,
    fontSize: 30,
    fontWeight: '700',
  },
  statLabel: {
    color: BrandColors.muted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginTop: 6,
  },
  errorBox: {
    backgroundColor: BrandColors.errorBackground,
    borderLeftWidth: 3,
    borderLeftColor: BrandColors.errorText,
    padding: 14,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  errorText: {
    color: BrandColors.errorText,
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  retryText: {
    color: BrandColors.errorText,
    fontSize: 13,
    fontWeight: '800',
    textDecorationLine: 'underline',
  },
  loading: {
    paddingVertical: 48,
    alignItems: 'center',
  },
  list: {
    backgroundColor: BrandColors.white,
    borderWidth: 1,
    borderColor: BrandColors.border,
    borderRadius: 8,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: BrandColors.border,
    flexWrap: 'wrap',
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: BrandColors.sage,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: BrandColors.petrol,
    fontSize: 16,
    fontWeight: '700',
  },
  memberInfo: {
    flex: 1,
    minWidth: 180,
    gap: 3,
  },
  memberName: {
    color: BrandColors.petrol,
    fontSize: 15,
    fontWeight: '700',
  },
  memberEmail: {
    color: BrandColors.charcoal,
    fontSize: 13,
  },
  memberMeta: {
    color: BrandColors.muted,
    fontSize: 11,
  },
  memberActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  roleBadge: {
    backgroundColor: BrandColors.sage,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 4,
  },
  roleBadgeAdmin: {
    backgroundColor: BrandColors.petrol,
  },
  roleText: {
    color: BrandColors.petrol,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  roleTextAdmin: {
    color: BrandColors.white,
  },
  roleButton: {
    borderWidth: 1,
    borderColor: BrandColors.border,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    minWidth: 96,
    alignItems: 'center',
  },
  roleButtonText: {
    color: BrandColors.petrol,
    fontSize: 12,
    fontWeight: '700',
  },
});
