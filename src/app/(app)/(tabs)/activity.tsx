
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
    useWindowDimensions,
} from 'react-native';
  
  import { BrandColors } from '@/constants/theme';
  
  const weeklyActivity = [
    { day: 'Mon', minutes: 28, height: 34 },
    { day: 'Tue', minutes: 42, height: 52 },
    { day: 'Wed', minutes: 18, height: 22 },
    { day: 'Thu', minutes: 55, height: 68 },
    { day: 'Fri', minutes: 32, height: 40 },
    { day: 'Sat', minutes: 47, height: 58 },
    { day: 'Sun', minutes: 0, height: 6 },
  ];
  
  const recentSessions = [
    {
      name: 'Strength training',
      category: 'Workout',
      duration: '45 min',
      date: 'Yesterday',
      number: '01',
    },
    {
      name: 'Morning walk',
      category: 'Walking',
      duration: '32 min',
      date: 'Monday',
      number: '02',
    },
  ];
  
  function MetricCard({
    label,
    value,
    description,
  }: {
    label: string;
    value: string;
    description: string;
  }) {
    return (
      <View style={styles.metricCard}>
        <Text style={styles.metricLabel}>{label}</Text>
        <Text style={styles.metricValue}>{value}</Text>
        <Text style={styles.metricDescription}>{description}</Text>
      </View>
    );
  }
  
  export default function ActivityScreen() {
    const { width } = useWindowDimensions();
    const isWideScreen = width >= 850;
    const isCompact = width < 480;
  
    return (
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.container, isCompact && styles.containerCompact,]}>
          {/* Page introduction */}
          <View style={styles.intro}>
            <Text style={styles.eyebrow}>YOUR MOVEMENT</Text>
  
            <Text style={[styles.heading, isCompact && styles.headingCompact,]}>
              Activity overview.
            </Text>
  
            <Text style={styles.description}>
              Every step counts. See how your movement and
              exercise are adding up this week.
            </Text>
          </View>
  
          {/* Weekly summary */}
          <View style={styles.section}>
            <View style={[styles.sectionHeading, isCompact && styles.sectionHeadingCompact,]}>
              <Text style={styles.sectionTitle}>
                YOUR WEEK AT A GLANCE
              </Text>
              <Text style={styles.periodLabel}>THIS WEEK</Text>
            </View>
  
            <View
              style={[
                styles.metricsGrid,
                isWideScreen && styles.metricsGridWide,
              ]}
            >
              <MetricCard
                label="Active minutes"
                value="222"
                description="Minutes this week"
              />
  
              <MetricCard
                label="Workouts"
                value="4"
                description="Sessions completed"
              />
  
              <MetricCard
                label="Active days"
                value="6"
                description="Days this week"
              />
  
              <MetricCard
                label="Weekly goal"
                value="74%"
                description="Of your 300-minute goal"
              />
            </View>
          </View>
  
          {/* Weekly movement chart */}
          <View style={styles.section}>
            <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>
                WEEKLY MOVEMENT
              </Text>
              <Text style={styles.periodLabel}>7 DAYS</Text>
            </View>
  
            <View style={styles.chartCard}>
              <Text style={styles.chartTitle}>
                Your activity through the week
              </Text>
  
              <Text style={styles.chartSubtitle}>
                Active minutes per day
              </Text>
  
              <View style={styles.chart}>
                {weeklyActivity.map((item, index) => (
                  <View key={`${item.day}-${index}`} style={styles.chartColumn}>
                    <Text style={styles.barValue}>
                      {item.minutes > 0 ? item.minutes : '–'}
                    </Text>
  
                    <View style={styles.barTrack}>
                      <View
                        style={[
                          styles.bar,
                          {
                            height: item.height,
                            backgroundColor:
                              index === 3
                                ? BrandColors.petrol
                                : BrandColors.teal,
                          },
                        ]}
                      />
                    </View>
  
                    <Text style={styles.dayLabel}>
                      {item.day}
                    </Text>
                  </View>
                ))}
              </View>
  
              <View style={styles.chartLegend}>
                <View style={styles.legendDot} />
                <Text style={styles.legendText}>
                  Daily active minutes
                </Text>
              </View>
            </View>
          </View>
  
          {/* Weekly goal */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              YOUR WEEKLY GOAL
            </Text>
  
            <View style={styles.goalCard}>
              <View style={[styles.goalHeader, isCompact && styles.goalHeaderCompact,]}>
                <View>
                  <Text style={styles.goalTitle}>
                    Keep moving forward
                  </Text>
                  <Text style={styles.goalSubtitle}>
                    Your weekly activity target
                  </Text>
                </View>
  
                <Text style={styles.goalPercentage}>74%</Text>
              </View>
  
              <View style={styles.progressTrack}>
                <View style={styles.progressFill} />
              </View>
  
              <View style={[styles.goalFooter, isCompact && styles.goalFooterCompact,]}>
                <Text style={styles.goalProgress}>
                  222 of 300 minutes
                </Text>
                <Text style={styles.goalRemaining}>
                  78 min to go
                </Text>
              </View>
            </View>
          </View>
  
          {/* Recent sessions */}
          <View style={styles.section}>
            <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>
                RECENT ACTIVITY
              </Text>
              <Text style={styles.periodLabel}>THIS WEEK</Text>
            </View>
  
            <View style={styles.sessionsCard}>
              {recentSessions.map((session, index) => (
                <View
                    key={`${session.category}-${session.date}-${index}`}
                    style={[
                    styles.session,
                    isCompact && styles.sessionCompact,
                    index === recentSessions.length - 1 &&
                        styles.lastSession,
                    ]}
                >
                  <View style={styles.sessionNumber}>
                    <Text style={styles.sessionNumberText}>
                      {session.number}
                    </Text>
                  </View>
  
                  <View style={styles.sessionDetails}>
                    <Text style={styles.sessionName}>
                      {session.name}
                    </Text>
                    <Text style={styles.sessionMeta}>
                      {session.category} · {session.date}
                    </Text>
                  </View>
  
                  <Text style={styles.sessionDuration}>
                    {session.duration}
                  </Text>
                </View>
              ))}
            </View>
          </View>
  
          {/* Sample data notice */}
          <Text style={styles.sampleNotice}>
            Illustrative activity data for design preview.
            Real activity tracking will be connected separately.
          </Text>
  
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
      paddingBottom: 125,
    },
  
    container: {
      width: '100%',
      maxWidth: 1100,
      paddingHorizontal: 28,
      paddingTop: 42,
    },
  
    intro: {
      paddingTop: 20,
      paddingBottom: 42,
    },
  
    eyebrow: {
      color: BrandColors.teal,
      fontSize: 12,
      fontWeight: '700',
      letterSpacing: 2,
      marginBottom: 15,
    },
  
    heading: {
      color: BrandColors.petrol,
      fontSize: 40,
      fontWeight: '700',
      marginBottom: 12,
    },
  
    description: {
      color: BrandColors.muted,
      fontSize: 16,
      lineHeight: 25,
      maxWidth: 560,
    },
  
    section: {
      marginBottom: 38,
    },
  
    sectionHeading: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 17,
    },
  
    sectionTitle: {
      color: BrandColors.petrol,
      fontSize: 12,
      fontWeight: '700',
      letterSpacing: 1.5,
      marginBottom: 16,
    },
  
    periodLabel: {
      color: BrandColors.muted,
      fontSize: 11,
      fontWeight: '600',
      letterSpacing: 1,
    },
  
    metricsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12,
    },
  
    metricsGridWide: {
      justifyContent: 'space-between',
    },
  
    metricCard: {
      width: '47%',
      flexGrow: 1,
      flexShrink: 1,
      minWidth: 0,
      backgroundColor: BrandColors.white,
      borderWidth: 1,
      borderColor: BrandColors.border,
      borderRadius: 8,
      padding: 20,
      minHeight: 125,
    },
  
    metricLabel: {
      color: BrandColors.muted,
      fontSize: 13,
      marginBottom: 12,
    },
  
    metricValue: {
      color: BrandColors.petrol,
      fontSize: 30,
      fontWeight: '700',
      marginBottom: 5,
    },
  
    metricDescription: {
      color: BrandColors.muted,
      fontSize: 12,
    },
  
    chartCard: {
      backgroundColor: BrandColors.white,
      borderWidth: 1,
      borderColor: BrandColors.border,
      borderRadius: 8,
      padding: 24,
    },
  
    chartTitle: {
      color: BrandColors.petrol,
      fontSize: 19,
      fontWeight: '700',
      marginBottom: 6,
    },
  
    chartSubtitle: {
      color: BrandColors.muted,
      fontSize: 13,
      marginBottom: 30,
    },
  
    chart: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      minHeight: 120,
    },
  
    chartColumn: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'flex-end',
    },
  
    barValue: {
      color: BrandColors.muted,
      fontSize: 11,
      marginBottom: 8,
    },
  
    barTrack: {
      height: 75,
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
  
    bar: {
      width: 22,
      borderRadius: 4,
    },
  
    dayLabel: {
      color: BrandColors.muted,
      fontSize: 11,
      marginTop: 10,
    },
  
    chartLegend: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 24,
      gap: 8,
    },
  
    legendDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: BrandColors.teal,
    },
  
    legendText: {
      color: BrandColors.muted,
      fontSize: 12,
    },
  
    goalCard: {
      backgroundColor: BrandColors.sage,
      borderRadius: 8,
      padding: 24,
    },
  
    goalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 24,
    },
  
    goalTitle: {
      color: BrandColors.petrol,
      fontSize: 18,
      fontWeight: '700',
      marginBottom: 6,
    },
  
    goalSubtitle: {
      color: BrandColors.muted,
      fontSize: 13,
    },
  
    goalPercentage: {
      color: BrandColors.petrol,
      fontSize: 27,
      fontWeight: '700',
    },
  
    progressTrack: {
      height: 9,
      backgroundColor: BrandColors.white,
      borderRadius: 5,
      overflow: 'hidden',
    },
  
    progressFill: {
      width: '74%',
      height: '100%',
      backgroundColor: BrandColors.petrol,
      borderRadius: 5,
    },
  
    goalFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 13,
    },
  
    goalProgress: {
      color: BrandColors.petrol,
      fontSize: 12,
      fontWeight: '600',
    },
  
    goalRemaining: {
      color: BrandColors.muted,
      fontSize: 12,
    },
  
    sessionsCard: {
      backgroundColor: BrandColors.white,
      borderWidth: 1,
      borderColor: BrandColors.border,
      borderRadius: 8,
      paddingHorizontal: 20,
    },
  
    session: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 20,
      borderBottomWidth: 1,
      borderBottomColor: BrandColors.border,
      gap: 14,
    },
  
    lastSession: {
      borderBottomWidth: 0,
    },
  
    sessionNumber: {
      width: 38,
      height: 38,
      borderRadius: 6,
      backgroundColor: BrandColors.sage,
      alignItems: 'center',
      justifyContent: 'center',
    },
  
    sessionNumberText: {
      color: BrandColors.petrol,
      fontSize: 12,
      fontWeight: '700',
    },
  
    sessionDetails: {
      flex: 1,
    },
  
    sessionName: {
      color: BrandColors.petrol,
      fontSize: 14,
      fontWeight: '700',
      marginBottom: 5,
    },
  
    sessionMeta: {
      color: BrandColors.muted,
      fontSize: 12,
    },
  
    sessionDuration: {
        color: BrandColors.petrol,
        fontSize: 13,
        fontWeight: '700',
        flexShrink: 1,
    },
  
    sampleNotice: {
      color: BrandColors.muted,
      fontSize: 11,
      lineHeight: 18,
      textAlign: 'center',
      marginTop: 4,
      marginBottom: 28,
    },
  
    footer: {
      color: BrandColors.muted,
      fontSize: 11,
      letterSpacing: 1.2,
      textAlign: 'center',
      paddingBottom: 20,
    },

    containerCompact: {
        paddingHorizontal: 20,
        paddingTop: 28,
    },
      
    headingCompact: {
        fontSize: 32,
        lineHeight: 39,
    },
    
    sectionHeadingCompact: {
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 4,
    },

    goalHeaderCompact: {
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 14,
    },

    goalFooterCompact: {
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 6,
    }, 

    sessionCompact: {
        gap: 9,
        paddingVertical: 16,
    },

  });
  