import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants/theme';
import { healthKitManager } from '../utils/healthkit';
import { SleepDay } from '../types';

export const DashboardScreen: React.FC = () => {
  const [sleepDay, setSleepDay] = useState<SleepDay | null>(null);

  useEffect(() => {
    const load = async () => {
      const granted = await healthKitManager.requestAuthorization();
      if (granted) {
        const latest = await healthKitManager.getLatestSleepDay();
        setSleepDay(latest);
      }
    };
    load();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      {sleepDay ? (
        <View style={styles.vitals}>
          <Text style={styles.subtitle}>Heart Rate: {sleepDay.hrAvg.toFixed(0)} bpm</Text>
          <Text style={styles.subtitle}>HRV: {sleepDay.hrvAvg.toFixed(0)} ms</Text>
          {sleepDay.spO2Avg && (
            <Text style={styles.subtitle}>SpO₂: {sleepDay.spO2Avg.toFixed(0)}%</Text>
          )}
        </View>
      ) : (
        <Text style={styles.subtitle}>Welcome to SlumberMate!</Text>
      )}
      <Text style={styles.description}>
        Your sleep tracking dashboard will appear here after onboarding is complete.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  vitals: {
    marginBottom: SPACING.lg,
    alignItems: 'center',
  },
  subtitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  description: {
    ...TYPOGRAPHY.body,
    color: COLORS.textTertiary,
    textAlign: 'center',
    lineHeight: 24,
  },
});
