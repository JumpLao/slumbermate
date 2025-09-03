# SlumberMate - Sleep Tracking Mobile App

A React Native mobile application for tracking sleep patterns and detecting snoring using Apple Watch and HealthKit integration.

## 🎯 Project Overview

SlumberMate is designed to help users track their sleep quality, detect snoring patterns, and improve sleep habits through data-driven insights. The app focuses on privacy-first design with local data processing and HealthKit integration.

## ✨ Features (MVP)

### Core Features
- **Sleep Tracking**: Integration with Apple HealthKit for sleep data
- **Snore Detection**: On-device snore detection using iPhone microphone + CoreML
- **Dashboard**: Apple Health-style interface showing sleep metrics
- **Notifications**: Bedtime reminders and morning summaries
- **Privacy**: Local-first data storage, no raw audio uploaded

### Onboarding Flow
- Welcome introduction
- HealthKit permission request
- Microphone permission for snore detection
- Notification permission setup
- Bedtime goal configuration

## 🏗 Architecture

- **Frontend**: React Native (iOS-first) with TypeScript
- **State Management**: Local state with React hooks
- **Storage**: AsyncStorage for local data, SQLite planned for sleep data
- **Permissions**: Custom permission management system
- **UI**: Dark mode-first, Apple Health-inspired design

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- React Native development environment
- iOS Simulator or device (for iOS testing)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd SleepTracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on iOS:
```bash
npm run ios
```

5. Run on Web (for testing):
```bash
npm run web
```

## 📱 Screens

### Onboarding Flow
1. **Welcome**: App introduction and value proposition
2. **HealthKit Permission**: Request access to health data
3. **Microphone Permission**: Enable snore detection
4. **Notification Permission**: Setup reminders
5. **Bedtime Goal**: Configure sleep schedule

### Dashboard (Coming Soon)
- Today's sleep summary
- Sleep score visualization
- Snore index metrics
- Weekly trends
- Health insights

## 🔧 Development Status

### ✅ Completed (Story 1.1)
- [x] Project structure setup
- [x] TypeScript types and interfaces
- [x] Theme and styling system
- [x] Permission management utilities
- [x] Storage management utilities
- [x] Onboarding flow components
- [x] Onboarding screen with step navigation
- [x] Permission request components
- [x] Bedtime goal setup component
- [x] TypeScript compilation successful

### 🚧 In Progress
- Dashboard implementation
- HealthKit integration
- Snore detection system

### 📋 Planned
- Apple Watch companion app
- Advanced analytics
- Export functionality
- Multi-language support

## 🎨 Design System

### Colors
- **Primary**: iOS Blue (#007AFF)
- **Background**: True Black (#000000)
- **Surface**: Dark Gray (#1C1C1E)
- **Text**: White to Gray scale

### Typography
- **H1**: 34pt Bold
- **H2**: 28pt Semibold
- **Body**: 17pt Regular
- **Caption**: 15pt Regular

### Spacing
- **XS**: 4px
- **SM**: 8px
- **MD**: 16px
- **LG**: 24px
- **XL**: 32px

## 📊 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── OnboardingStep.tsx
│   ├── PermissionRequest.tsx
│   └── BedtimeGoalSetup.tsx
├── screens/            # Screen components
│   ├── OnboardingScreen.tsx
│   └── DashboardScreen.tsx
├── constants/          # App constants and configuration
│   ├── onboarding.ts
│   ├── permissions.ts
│   └── theme.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions and managers
│   ├── onboarding.ts
│   ├── permissions.ts
│   └── storage.ts
└── index.ts            # Main exports
```

## 🔐 Permissions

The app requests the following permissions:
- **HealthKit**: Read sleep and health data
- **Microphone**: Snore detection during sleep sessions
- **Notifications**: Bedtime reminders and summaries

## 📈 Analytics & Privacy

- **Local Processing**: All health data processed on-device
- **No Raw Audio**: Only snore metrics stored, no audio files
- **Privacy First**: User data never leaves the device
- **Transparent**: Clear permission explanations and data usage

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is proprietary and confidential.

## 📞 Support

For questions or support, please contact the development team.

---

**Status**: MVP Development - Onboarding Complete ✅  
**Next Milestone**: Dashboard Implementation 🚧  
**TypeScript**: ✅ Compilation Successful
