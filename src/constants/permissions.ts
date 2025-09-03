export const PERMISSION_TYPES = {
  HEALTHKIT: 'healthkit',
  MICROPHONE: 'microphone',
  NOTIFICATIONS: 'notifications',
} as const;

export const PERMISSION_MESSAGES = {
  [PERMISSION_TYPES.HEALTHKIT]: {
    title: 'Health Data Access',
    message: 'SlumberMate needs access to your Health data to track sleep patterns and provide insights.',
    buttonText: 'Allow Health Access',
  },
  [PERMISSION_TYPES.MICROPHONE]: {
    title: 'Microphone Access',
    message: 'Enable microphone access to detect snoring patterns during sleep sessions. No audio is recorded or stored.',
    buttonText: 'Allow Microphone',
  },
  [PERMISSION_TYPES.NOTIFICATIONS]: {
    title: 'Notifications',
    message: 'Get bedtime reminders and morning summaries to maintain healthy sleep habits.',
    buttonText: 'Allow Notifications',
  },
};

export const PERMISSION_DESCRIPTIONS = {
  [PERMISSION_TYPES.HEALTHKIT]: 'We only read your sleep & health data to show insights. Your data never leaves your device.',
  [PERMISSION_TYPES.MICROPHONE]: 'Enable microphone access to detect snoring patterns during sleep sessions.',
  [PERMISSION_TYPES.NOTIFICATIONS]: 'Get bedtime reminders and morning summaries to maintain healthy sleep habits.',
};
