import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { storageManager, STORAGE_KEYS } from './src/utils/storage';

export default function App() {
  const [isOnboardingComplete, setIsOnboardingComplete] = useState<boolean | null>(null);

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      const complete = await storageManager.getItem<boolean>(STORAGE_KEYS.ONBOARDING_COMPLETE);
      setIsOnboardingComplete(complete === true);
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      setIsOnboardingComplete(false);
    }
  };

  const handleOnboardingComplete = () => {
    setIsOnboardingComplete(true);
  };

  if (isOnboardingComplete === null) {
    // Loading state
    return <View style={styles.container} />;
  }

  if (isOnboardingComplete) {
    return <DashboardScreen />;
  }

  return <OnboardingScreen onComplete={handleOnboardingComplete} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
});
