import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../constants/theme';
import { PERMISSION_TYPES, PERMISSION_MESSAGES } from '../constants/permissions';
import { permissionManager } from '../utils/permissions';

interface PermissionRequestProps {
  permissionType: keyof typeof PERMISSION_TYPES;
  onPermissionGranted: () => void;
  onSkip?: () => void;
  showSkip?: boolean;
}

const { width } = Dimensions.get('window');

export const PermissionRequestComponent: React.FC<PermissionRequestProps> = ({
  permissionType,
  onPermissionGranted,
  onSkip,
  showSkip = false,
}) => {
  const [isRequesting, setIsRequesting] = useState(false);
  const permission = PERMISSION_TYPES[permissionType];
  const permissionInfo = PERMISSION_MESSAGES[permission];

  const handleRequestPermission = async () => {
    setIsRequesting(true);
    
    try {
      let granted = false;
      
      switch (permissionType) {
        case 'HEALTHKIT':
          granted = await permissionManager.requestHealthKitPermission();
          break;
        case 'MICROPHONE':
          granted = await permissionManager.requestMicrophonePermission();
          break;
        case 'NOTIFICATIONS':
          granted = await permissionManager.requestNotificationPermission();
          break;
        default:
          granted = false;
      }

      if (granted) {
        onPermissionGranted();
      } else {
        Alert.alert(
          'Permission Required',
          'This feature requires the requested permission to work properly. Please enable it in Settings.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Settings', onPress: () => {} }, // TODO: Open settings
          ]
        );
      }
    } catch (error) {
      console.error('Error requesting permission:', error);
      Alert.alert('Error', 'Failed to request permission. Please try again.');
    } finally {
      setIsRequesting(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        {/* TODO: Add appropriate icons for each permission type */}
        <View style={styles.iconPlaceholder}>
          <Text style={styles.iconText}>🔒</Text>
        </View>
      </View>

      <Text style={styles.title}>{permissionInfo.title}</Text>
      <Text style={styles.message}>{permissionInfo.message}</Text>

      <TouchableOpacity
        style={[styles.allowButton, isRequesting && styles.disabledButton]}
        onPress={handleRequestPermission}
        disabled={isRequesting}
      >
        <Text style={styles.allowButtonText}>
          {isRequesting ? 'Requesting...' : permissionInfo.buttonText}
        </Text>
      </TouchableOpacity>

      {showSkip && onSkip && (
        <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
          <Text style={styles.skipButtonText}>Skip for now</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: SPACING.xl,
  },
  iconPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.surfaceSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 40,
  },
  title: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  message: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.md,
  },
  allowButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.md,
    minWidth: width * 0.7,
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  disabledButton: {
    backgroundColor: COLORS.surfaceSecondary,
  },
  allowButtonText: {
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
