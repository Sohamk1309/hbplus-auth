
import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
    useWindowDimensions,
} from 'react-native';

import { BrandColors, MaxContentWidth } from '@/constants/theme';

const moods = [
  { label: 'Great', symbol: '😊' },
  { label: 'Good', symbol: '🙂' },
  { label: 'Okay', symbol: '😐' },
  { label: 'Low', symbol: '😔' },
  { label: 'Stressed', symbol: '😣' },
];

export default function WellbeingScreen() {
  const { width } = useWindowDimensions();
  const isCompact = width < 480;
  const isNarrow = width < 760;
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View
        style={[
          styles.container,
          { maxWidth: MaxContentWidth },
          isCompact && styles.containerCompact,
        ]}
      >
        {/* Page introduction */}
        <View style={styles.intro}>
          <Text style={styles.eyebrow}>YOUR WELLBEING</Text>
          <Text style={[styles.heading, isCompact && styles.headingCompact]}>
            Take a moment for yourself.
          </Text>
          <Text style={styles.subtitle}>
            Small habits, better recovery, and a healthier everyday routine.
          </Text>
        </View>

        {/* Sample data notice */}
        <View style={styles.sampleNotice}>
          <View style={styles.sampleDot} />
          <Text style={styles.sampleText}>
            Preview data · Not connected to a health device
          </Text>
        </View>

        {/* Sleep section */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionEyebrow}>REST & ROUTINE</Text>
              <Text style={styles.sectionTitle}>Sleep</Text>
            </View>
            <Text style={styles.sectionNote}>Last night · Sample</Text>
          </View>

          <View style={[styles.card, styles.sleepCard]}>
            <View style={styles.sleepTop}>
              <View>
                <Text style={styles.cardLabel}>TIME ASLEEP</Text>
                <Text style={styles.sleepValue}>7h 35m</Text>
                <Text style={styles.cardDescription}>
                  A good foundation for recovery.
                </Text>
              </View>

              <View style={styles.sleepIcon}>
                <Text style={styles.sleepEmoji}>☾</Text>
              </View>
            </View>

            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: '95%' }]} />
            </View>

            <View style={styles.sleepFooter}>
              <Text style={styles.mutedText}>Sleep goal: 8 hours</Text>
              <Text style={styles.progressText}>95% of goal</Text>
            </View>

            <View style={styles.sleepDetails}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>BEDTIME</Text>
                <Text style={styles.detailValue}>10:45 PM</Text>
              </View>
              <View style={styles.detailDivider} />
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>WAKE UP</Text>
                <Text style={styles.detailValue}>6:20 AM</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Recovery section */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionEyebrow}>LISTEN TO YOUR BODY</Text>
              <Text style={styles.sectionTitle}>Recovery</Text>
            </View>
          </View>

          <View style={[styles.card, styles.recoveryCard]}>
            <View style={styles.recoveryHeader}>
              <View style={styles.recoveryIcon}>
                <Text style={styles.recoveryEmoji}>↗</Text>
              </View>
              <View style={styles.recoveryHeading}>
                <Text style={styles.cardTitle}>Your recovery routine</Text>
                <Text style={styles.cardDescription}>
                  A few simple habits can make a difference.
                </Text>
              </View>
            </View>

            <View style={styles.habitList}>
              <View style={styles.habitRow}>
                <Text style={styles.habitName}>Gentle stretching</Text>
                <Text style={styles.habitDuration}>10 min</Text>
              </View>
              <View style={styles.habitRow}>
                <Text style={styles.habitName}>Hydration reminder</Text>
                <Text style={styles.habitDuration}>Throughout day</Text>
              </View>
              <View style={styles.habitRow}>
                <Text style={styles.habitName}>Rest between workouts</Text>
                <Text style={styles.habitDuration}>As needed</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Mindfulness section */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionEyebrow}>PAUSE & RESET</Text>
              <Text style={styles.sectionTitle}>Mindfulness</Text>
            </View>
          </View>

          <View style={[styles.card, styles.mindfulnessCard]}>
            <View style={styles.mindfulnessTop}>
              <View style={styles.mindfulnessIcon}>
                <Text style={styles.mindfulnessEmoji}>◎</Text>
              </View>
              <View style={styles.mindfulnessContent}>
                <Text style={styles.cardTitle}>Make space to breathe.</Text>
                <Text style={styles.cardDescription}>
                  Take a short break from your day. Slow down, reset, and
                  bring your attention back to the present.
                </Text>
              </View>
            </View>

            <View style={styles.mindfulnessSuggestion}>
              <Text style={styles.suggestionLabel}>A SIMPLE DAILY PRACTICE</Text>
              <Text style={styles.suggestionText}>
                Try 5 minutes of quiet breathing today.
              </Text>
            </View>
          </View>
        </View>

        {/* Daily check-in */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionEyebrow}>HOW ARE YOU FEELING?</Text>
              <Text style={styles.sectionTitle}>Daily check-in</Text>
            </View>
          </View>

          <View style={[styles.card, styles.checkInCard]}>
            <Text style={styles.checkInQuestion}>
              How would you describe your day so far?
            </Text>
            <Text style={styles.checkInDescription}>
              There is no right or wrong answer. Take a moment to check in
              with yourself.
            </Text>

            <View style={styles.moodList}>
              {moods.map((mood) => {
                const isSelected = selectedMood === mood.label;

                return (
                  <Text
                    key={mood.label}
                    onPress={() => setSelectedMood(mood.label)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    style={[
                      styles.moodOption,
                      isSelected && styles.moodOptionSelected,
                    ]}
                  >
                    <Text style={styles.moodSymbol}>{mood.symbol}</Text>
                    {'\n'}
                    <Text
                      style={[
                        styles.moodLabel,
                        isSelected && styles.moodLabelSelected,
                      ]}
                    >
                      {mood.label}
                    </Text>
                  </Text>
                );
              })}
            </View>

            {selectedMood && (
              <View style={styles.checkInConfirmation}>
                <Text style={styles.confirmationText}>
                  Today's check-in: {selectedMood}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>A healthier you, one day at a time.</Text>
          <Text style={styles.footerText}>
            Your wellbeing journey is personal. Progress comes from
            consistency, not perfection.
          </Text>
          <Text style={styles.disclaimer}>
            Sample content for interface preview. No health measurements
            are currently being collected.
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
    alignSelf: 'center',
  },
  containerCompact: {
    paddingHorizontal: 0,
  },
  intro: {
    marginBottom: 22,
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
    lineHeight: 42,
  },
  headingCompact: {
    fontSize: 29,
    lineHeight: 36,
  },
  subtitle: {
    color: BrandColors.muted,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 10,
    maxWidth: 560,
  },
  sampleNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.sage,
    borderRadius: 8,
    paddingVertical: 11,
    paddingHorizontal: 14,
    marginBottom: 34,
  },
  sampleDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: BrandColors.teal,
    marginRight: 9,
  },
  sampleText: {
    color: BrandColors.petrol,
    fontSize: 12,
    fontWeight: '500',
  },
  section: {
    marginBottom: 32,
  },
  sectionHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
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
  sectionNote: {
    color: BrandColors.muted,
    fontSize: 11,
    marginBottom: 4,
  },
  card: {
    backgroundColor: BrandColors.white,
    borderColor: BrandColors.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 22,
  },
  sleepCard: {
    backgroundColor: BrandColors.petrol,
    borderColor: BrandColors.petrol,
  },
  sleepTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardLabel: {
    color: '#C4D1CD',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  sleepValue: {
    color: BrandColors.white,
    fontSize: 36,
    fontWeight: '600',
    letterSpacing: -1,
    marginTop: 7,
  },
  cardDescription: {
    color: BrandColors.muted,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
  },
  sleepIcon: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#35565C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sleepEmoji: {
    color: BrandColors.white,
    fontSize: 30,
  },
  progressTrack: {
    height: 7,
    backgroundColor: '#49636A',
    borderRadius: 5,
    overflow: 'hidden',
    marginTop: 26,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#A9C9BB',
    borderRadius: 5,
  },
  sleepFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  mutedText: {
    color: '#C4D1CD',
    fontSize: 11,
  },
  progressText: {
    color: '#D8E8DE',
    fontSize: 11,
    fontWeight: '600',
  },
  sleepDetails: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#49636A',
    marginTop: 22,
    paddingTop: 18,
  },
  detailItem: {
    flex: 1,
  },
  detailDivider: {
    width: 1,
    backgroundColor: '#49636A',
    marginHorizontal: 18,
  },
  detailLabel: {
    color: '#C4D1CD',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  detailValue: {
    color: BrandColors.white,
    fontSize: 15,
    fontWeight: '600',
    marginTop: 6,
  },
  recoveryCard: {
    padding: 22,
  },
  recoveryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recoveryIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: BrandColors.sage,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  recoveryEmoji: {
    color: BrandColors.petrol,
    fontSize: 25,
  },
  recoveryHeading: {
    flex: 1,
  },
  cardTitle: {
    color: BrandColors.petrol,
    fontSize: 16,
    fontWeight: '600',
  },
  habitList: {
    marginTop: 22,
    borderTopWidth: 1,
    borderTopColor: BrandColors.border,
  },
  habitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: BrandColors.border,
  },
  habitName: {
    color: BrandColors.charcoal,
    fontSize: 13,
    flexShrink: 1,
  },
  habitDuration: {
    color: BrandColors.muted,
    fontSize: 12,
    marginLeft: 12,
  },
  mindfulnessCard: {
    backgroundColor: '#EAF0E9',
    borderColor: '#DCE6DD',
  },
  mindfulnessTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  mindfulnessIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: BrandColors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  mindfulnessEmoji: {
    color: BrandColors.teal,
    fontSize: 27,
  },
  mindfulnessContent: {
    flex: 1,
  },
  mindfulnessSuggestion: {
    borderTopWidth: 1,
    borderTopColor: '#D2DFD5',
    marginTop: 20,
    paddingTop: 16,
  },
  suggestionLabel: {
    color: BrandColors.teal,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.3,
  },
  suggestionText: {
    color: BrandColors.petrol,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 7,
  },
  checkInCard: {
    padding: 22,
  },
  checkInQuestion: {
    color: BrandColors.petrol,
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 24,
  },
  checkInDescription: {
    color: BrandColors.muted,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 7,
  },
  moodList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 22,
  },
  moodOption: {
    width: '18%',
    minWidth: 52,
    textAlign: 'center',
    backgroundColor: BrandColors.ivory,
    borderWidth: 1,
    borderColor: BrandColors.border,
    borderRadius: 9,
    paddingVertical: 12,
    marginBottom: 8,
    color: BrandColors.charcoal,
    fontSize: 12,
  },
  moodOptionSelected: {
    backgroundColor: BrandColors.sage,
    borderColor: BrandColors.teal,
  },
  moodSymbol: {
    fontSize: 22,
  },
  moodLabel: {
    color: BrandColors.muted,
    fontSize: 10,
    fontWeight: '500',
  },
  moodLabelSelected: {
    color: BrandColors.petrol,
    fontWeight: '700',
  },
  checkInConfirmation: {
    backgroundColor: BrandColors.sage,
    borderRadius: 7,
    padding: 11,
    marginTop: 12,
  },
  confirmationText: {
    color: BrandColors.petrol,
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: BrandColors.border,
    paddingTop: 24,
    marginTop: 4,
    marginBottom: 20,
  },
  footerTitle: {
    color: BrandColors.petrol,
    fontSize: 17,
    fontWeight: '600',
  },
  footerText: {
    color: BrandColors.muted,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 7,
  },
  disclaimer: {
    color: BrandColors.muted,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 15,
  },
});
