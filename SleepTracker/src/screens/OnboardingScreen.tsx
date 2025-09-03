import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { OnboardingStepComponent } from '../components/OnboardingStep';
import { PermissionRequestComponent } from '../components/PermissionRequest';
import { BedtimeGoalSetupComponent } from '../components/BedtimeGoalSetup';
import { onboardingManager } from '../utils/onboarding';
import { permissionManager } from '../utils/permissions';
import { storageManager, STORAGE_KEYS } from '../utils/storage';
import { OnboardingStep } from '../types';
import { PERMISSION_TYPES } from '../constants/permissions';

interface OnboardingScreenProps {
  onComplete: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  onComplete,
}) => {
  const [currentStep, setCurrentStep] = useState<OnboardingStep | null>(null);
  const [progress, setProgress] = useState(0);
  const [permissionsGranted, setPermissionsGranted] = useState({
    healthKit: false,
    microphone: false,
    notifications: false,
  });

  useEffect(() => {
    initializeOnboarding();
  }, []);

  const initializeOnboarding = async () => {
    await onboardingManager.initialize();
    await permissionManager.initialize();
    
    const step = await onboardingManager.getCurrentStep();
    const progress = await onboardingManager.getProgress();
    
    setCurrentStep(step);
    setProgress(progress);
    
    // Load current permission status
    const permissionStatus = permissionManager.getPermissionStatus();
    setPermissionsGranted(permissionStatus);
  };

  const handleNextStep = async () => {
    if (!currentStep) return;

    const nextStep = await onboardingManager.goToNextStep();
    
    if (nextStep) {
      setCurrentStep(nextStep);
      const newProgress = await onboardingManager.getProgress();
      setProgress(newProgress);
    } else {
      // Onboarding complete
      await onboardingManager.markOnboardingComplete();
      onComplete();
    }
  };

  const handlePreviousStep = async () => {
    const prevStep = await onboardingManager.goToPreviousStep();
    if (prevStep) {
      setCurrentStep(prevStep);
      const newProgress = await onboardingManager.getProgress();
      setProgress(newProgress);
    }
  };

  const handlePermissionGranted = (permissionType: keyof typeof PERMISSION_TYPES) => {
    setPermissionsGranted(prev => ({
      ...prev,
      [permissionType]: true,
    }));
    
    // Auto-advance to next step after permission granted
    setTimeout(() => {
      handleNextStep();
    }, 500);
  };

  const handleBedtimeGoalComplete = async (bedtime: string) => {
    // Save bedtime goal
    await storageManager.setItem(STORAGE_KEYS.BEDTIME_GOAL, bedtime);
    
    // Complete onboarding
    await onboardingManager.markOnboardingComplete();
    onComplete();
  };

  const handleBedtimeGoalSkip = async () => {
    // Complete onboarding without setting bedtime goal
    await onboardingManager.markOnboardingComplete();
    onComplete();
  };

  const renderCurrentStep = () => {
    if (!currentStep) return null;

    switch (currentStep.id) {
      case 'welcome':
        return (
          <OnboardingStepComponent
            step={currentStep}
            onNext={handleNextStep}
            progress={progress}
          />
        );

      case 'healthkit':
        return (
          <PermissionRequestComponent
            permissionType="HEALTHKIT"
            onPermissionGranted={() => handlePermissionGranted('HEALTHKIT')}
            onSkip={handleNextStep}
            showSkip={true}
          />
        );

      case 'microphone':
        return (
          <PermissionRequestComponent
            permissionType="MICROPHONE"
            onPermissionGranted={() => handlePermissionGranted('MICROPHONE')}
            onSkip={handleNextStep}
            showSkip={true}
          />
        );

      case 'notifications':
        return (
          <PermissionRequestComponent
            permissionType="NOTIFICATIONS"
            onPermissionGranted={() => handlePermissionGranted('NOTIFICATIONS')}
            onSkip={handleNextStep}
            showSkip={true}
          />
        );

      case 'bedtime':
        return (
          <BedtimeGoalSetupComponent
            onComplete={handleBedtimeGoalComplete}
            onSkip={handleBedtimeGoalSkip}
          />
        );

      default:
        return (
          <OnboardingStepComponent
            step={currentStep}
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
            progress={progress}
          />
        );
    }
  };

  return (
    <View style={styles.container}>
      {renderCurrentStep()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
});
