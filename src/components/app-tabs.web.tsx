
import {
  TabList,
  TabListProps,
  Tabs,
  TabSlot,
  TabTrigger,
  TabTriggerSlotProps,
} from 'expo-router/ui';

import {
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';

import type { ComponentRef, Ref } from 'react';

import {
  BrandColors,
  MaxContentWidth,
  Spacing,
} from '@/constants/theme';

import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />

      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="index" href="/" asChild>
            <TabButton>Home</TabButton>
          </TabTrigger>

          <TabTrigger name="activity" href="/activity" asChild>
            <TabButton>Activity</TabButton>
          </TabTrigger>

          <TabTrigger name="wellbeing" href="/wellbeing" asChild>
            <TabButton>Wellbeing</TabButton>
          </TabTrigger>

          <TabTrigger name="profile" href="/profile" asChild>
            <TabButton>Profile</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

export function TabButton({
  children,
  isFocused,
  ...props
}: TabTriggerSlotProps) {
  const { width } = useWindowDimensions();
  const isCompact = width < 480;

  return (
    <Pressable
      {...props}
      ref={props.ref as Ref<ComponentRef<typeof Pressable>>}
      style={({ pressed }) => [
        styles.tabButton,
        isCompact && styles.tabButtonCompact,
        pressed && styles.pressed,
      ]}
    >
      <ThemedView
        type={isFocused ? 'backgroundSelected' : 'backgroundElement'}
        style={[
          styles.tabButtonView,
          isCompact && styles.tabButtonViewCompact,
        ]}
      >
        <ThemedText
          type="small"
          themeColor={isFocused ? 'text' : 'textSecondary'}
        >
          {children}
        </ThemedText>
      </ThemedView>
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  const { width } = useWindowDimensions();
  const isCompact = width < 480;

  return (
    <View {...props} style={styles.tabListContainer}>
      <ThemedView
        type="backgroundElement"
        style={[
          styles.innerContainer,
          isCompact && styles.innerContainerCompact,
          { borderColor: BrandColors.border },
        ]}
      >
        {!isCompact && (
          <ThemedText type="smallBold" style={styles.brandText}>
            HB+
          </ThemedText>
        )}

        {props.children}
      </ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  tabListContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: Spacing.three,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },

  innerContainer: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.four,
    borderRadius: Spacing.four,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
    flexGrow: 1,
    maxWidth: MaxContentWidth,
  },

  innerContainerCompact: {
    paddingHorizontal: 8,
    gap: 3,
    width: '100%',
  },

  brandText: {
    marginRight: 'auto',
    color: '#19343B',
  },

  tabButton: {
    borderRadius: Spacing.three,
  },

  tabButtonCompact: {
    flex: 1,
    minWidth: 0,
  },

  tabButtonView: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
  },

  tabButtonViewCompact: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 4,
  },

  pressed: {
    opacity: 0.7,
  },
});
