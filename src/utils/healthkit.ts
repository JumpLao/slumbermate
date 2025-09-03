import { NativeModules, Platform } from 'react-native';
import { SleepDay } from '../types';

const { HealthKitManager } = NativeModules;

const requestAuthorization = async (): Promise<boolean> => {
  if (Platform.OS !== 'ios' || !HealthKitManager?.requestAuthorization) {
    return false;
  }
  try {
    return await HealthKitManager.requestAuthorization();
  } catch (error) {
    console.error('HealthKit authorization error', error);
    return false;
  }
};

const getLatestSleepDay = async (): Promise<SleepDay | null> => {
  if (Platform.OS !== 'ios' || !HealthKitManager?.getLatestSleepDay) {
    return null;
  }
  try {
    const data = await HealthKitManager.getLatestSleepDay();
    return data as SleepDay;
  } catch (error) {
    console.error('HealthKit getLatestSleepDay error', error);
    return null;
  }
};

export const healthKitManager = {
  requestAuthorization,
  getLatestSleepDay,
};
