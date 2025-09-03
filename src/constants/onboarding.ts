import { OnboardingStep } from '../types';

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to SlumberMate',
    description: 'Track your sleep. Detect snoring. Wake up better.',
    completed: false,
  },
  {
    id: 'healthkit',
    title: 'Connect Health Data',
    description: 'We only read your sleep & health data to show insights. Your data never leaves your device.',
    completed: false,
  },
  {
    id: 'microphone',
    title: 'Snore Detection',
    description: 'Enable microphone access to detect snoring patterns during sleep sessions.',
    completed: false,
  },
  {
    id: 'notifications',
    title: 'Stay Informed',
    description: 'Get bedtime reminders and morning summaries to maintain healthy sleep habits.',
    completed: false,
  },
  {
    id: 'bedtime',
    title: 'Set Your Goal',
    description: 'Choose your target bedtime to track sleep consistency.',
    completed: false,
  },
];

export const ONBOARDING_COMPLETE = 'onboarding_complete';
export const PERMISSIONS_GRANTED = 'permissions_granted';
