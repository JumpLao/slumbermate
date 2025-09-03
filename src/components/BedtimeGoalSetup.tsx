import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../constants/theme';

interface BedtimeGoalSetupProps {
  onComplete: (bedtime: string) => void;
  onSkip?: () => void;
}

const { width } = Dimensions.get('window');

const BEDTIME_OPTIONS = [
  { label: '9:00 PM', value: '21:00' },
  { label: '9:30 PM', value: '21:30' },
  { label: '10:00 PM', value: '22:00' },
  { label: '10:30 PM', value: '22:30' },
  { label: '11:00 PM', value: '23:00' },
  { label: '11:30 PM', value: '23:30' },
  { label: '12:00 AM', value: '00:00' },
];

export const BedtimeGoalSetupComponent: React.FC<BedtimeGoalSetupProps> = ({
  onComplete,
  onSkip,
}) => {
  const [selectedBedtime, setSelectedBedtime] = useState<string>('22:00');

  const handleComplete = () => {
    onComplete(selectedBedtime);
  };

  const formatTime = (timeValue: string): string => {
    const [hours, minutes] = timeValue.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Set Your Bedtime Goal</Text>
        <Text style={styles.subtitle}>
          Choose your target bedtime to track sleep consistency and improve your sleep habits.
        </Text>
      </View>

      <View style={styles.timeOptionsContainer}>
        <Text style={styles.sectionTitle}>Select Bedtime:</Text>
        <View style={styles.timeGrid}>
          {BEDTIME_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.timeOption,
                selectedBedtime === option.value && styles.selectedTimeOption,
              ]}
              onPress={() => setSelectedBedtime(option.value)}
            >
              <Text
                style={[
                  styles.timeOptionText,
                  selectedBedtime === option.value && styles.selectedTimeOptionText,
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.selectedTimeDisplay}>
        <Text style={styles.selectedTimeLabel}>Your bedtime goal:</Text>
        <Text style={styles.selectedTimeValue}>
          {formatTime(selectedBedtime)}
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.completeButton} onPress={handleComplete}>
          <Text style={styles.completeButtonText}>Set Goal</Text>
        </TouchableOpacity>

        {onSkip && (
          <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
            <Text style={styles.skipButtonText}>Skip for now</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  title: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: SPACING.md,
  },
  timeOptionsContainer: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: SPACING.md,
  },
  timeOption: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.surfaceSecondary,
    minWidth: (width - SPACING.lg * 2 - SPACING.md * 2) / 3,
    alignItems: 'center',
  },
  selectedTimeOption: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  timeOptionText: {
    ...TYPOGRAPHY.bodyBold,
    color: COLORS.textSecondary,
  },
  selectedTimeOptionText: {
    color: COLORS.textPrimary,
  },
  selectedTimeDisplay: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
    paddingVertical: SPACING.lg,
    backgroundColor: COLORS.surfaceSecondary,
    borderRadius: BORDER_RADIUS.md,
  },
  selectedTimeLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textTertiary,
    marginBottom: SPACING.sm,
  },
  selectedTimeValue: {
    ...TYPOGRAPHY.h2,
    color: COLORS.primary,
  },
  actions: {
    alignItems: 'center',
  },
  completeButton: {
    backgroundColor: COLORS.success,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.md,
    minWidth: width * 0.7,
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  completeButtonText: {
    ...TYPOGRAPHY.bodyBold,
    color: COLORS.textPrimary,
  },
  skipButton: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  skipButtonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textTertiary,
  },
});
