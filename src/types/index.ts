export interface User {
  id: string;
  authMethod: 'apple' | 'email' | 'anonymous';
  removeAds: boolean;
  settings: UserSettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserSettings {
  bedtimeGoal: string;
  notificationsEnabled: boolean;
  snoreDetectionEnabled: boolean;
}

export interface SleepDay {
  id: string;
  date: string;
  duration: number; // minutes
  inBedRange: {
    start: Date;
    end: Date;
  };
  stages: SleepStage[];
  score: number; // 0-100
  hrAvg: number;
  hrvAvg: number;
  respRateAvg?: number;
  spO2Avg?: number;
  snoreIndex: number;
}

export interface SleepStage {
  type: 'core' | 'light' | 'rem' | 'deep';
  start: Date;
  end: Date;
  duration: number;
}

export interface SnoreEvent {
  id: string;
  sleepDayId: string;
  count: number;
  totalDuration: number; // seconds
  loudnessIndex: number; // 0-100
  timelineBuckets: SnoreTimelineBucket[];
}

export interface SnoreTimelineBucket {
  time: string; // HH:mm
  count: number;
  avgLoudness: number;
}

export interface PermissionStatus {
  healthKit: boolean;
  microphone: boolean;
  notifications: boolean;
}

export interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}
