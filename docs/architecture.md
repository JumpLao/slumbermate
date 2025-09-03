# Architecture Design — Sleep Tracking Mobile App (v1.3)

> อัปเดตการตัดสินใจ Open Design Decisions ตามที่ยืนยันแล้ว:
> - Local DB: **SQLite**
> - Ads provider: **AdMob**
> - Snore detection: **CoreML** (on-device ML model)
> - Companion app (Apple Watch): **Full dashboard** (ไม่ใช่แค่ haptic alarm)

---

## 1. High-Level Architecture Overview
- **Mobile App (React Native, iOS-first)**
  - Core UI: React Native (TypeScript)
  - Native Modules (Swift): HealthKit integration, audio session (snore detection with CoreML), notifications, IAP handling
  - Ads SDK: **AdMob** (banner + interstitial)

- **Apple Watch Companion App (Phase 2)**
  - **SwiftUI-based full dashboard** (sleep score, HR, snore index)
  - Haptic feedback (smart alarm)
  - Sync via HealthKit → iPhone app

- **Backend: Firebase**
  - Auth: Sign in with Apple, Email/Password
  - Firestore: users, purchases, configs
  - Cloud Functions: IAP receipt validation, entitlement update
  - Remote Config: feature flags, ads frequency, A/B testing
  - Analytics & Crash Reporting: Firebase Analytics + Crashlytics

- **Data Storage**
  - **SQLite** (via RN bridge) → cache SleepDay + SnoreEventSummary
  - **HealthKit** → source of truth (sleep, HR, HRV, SpO₂)
  - **No raw audio stored** → CoreML inference outputs only

---

## 2. Database Schema (Firestore)

### users
```json
{
  "userId": string,
  "authMethod": "apple" | "email",
  "removeAds": boolean,
  "settings": {
    "bedtimeGoal": string,
    "notificationsEnabled": boolean,
    "snoreDetectionEnabled": boolean
  },
  "createdAt": timestamp,
  "updatedAt": timestamp
}
```

### purchases
```json
{
  "purchaseId": string,
  "userId": string,
  "productId": string,
  "receipt": string,
  "entitlementActive": boolean,
  "purchasedAt": timestamp,
  "updatedAt": timestamp
}
```

### configs
```json
{
  "configId": string,
  "adsEnabled": boolean,
  "adsFrequency": number,
  "featureFlags": { "snoreML": true, "wearOS": boolean }
}
```

---

## 3. Data Flow (Mermaid)
```mermaid
flowchart TD
    A[Apple Watch] -->|Sync| B[HealthKit]
    B -->|Read data| C[HealthKitManager]
    C --> D[SQLite DB]
    D --> E[Dashboard (iPhone)]
    E -->|Show| G[User]

    subgraph iPhone App
      C
      D
      E
    end

    F[SnoreDetectionManager + CoreML] -->|snore metrics| D

    subgraph Apple Watch App
      W1[Dashboard (SwiftUI)]
      W2[Smart Alarm]
    end
    B --> W1

    H[Firebase Auth] --> I[users]
    J[Firebase Functions] --> K[purchases]
    L[Remote Config] --> App[RN App]
```

---

## 4. ER Diagram (Mermaid)
```mermaid
erDiagram
    USERS ||--o{ PURCHASES : has

    USERS {
      string userId PK
      string authMethod
      boolean removeAds
      string bedtimeGoal
      boolean notificationsEnabled
      boolean snoreDetectionEnabled
      timestamp createdAt
      timestamp updatedAt
    }

    PURCHASES {
      string purchaseId PK
      string userId FK
      string productId
      string receipt
      boolean entitlementActive
      timestamp purchasedAt
      timestamp updatedAt
    }

    CONFIGS {
      string configId PK
      boolean adsEnabled
      number adsFrequency
      json featureFlags
    }
```

---

## 5. Non-Functional Architecture
- **Security**: Firebase Auth, Firestore rules (row-level security)
- **Privacy**: Health data local-first, CoreML snore detection, no audio upload
- **Performance**: Dashboard ≤ 1.5s load, Snore detection (CoreML) optimized ≤ 8% battery drain overnight
- **Offline**: SQLite caching
- **Scalability**: Firebase auto-scale
- **Compliance**: GDPR/PDPA, disclaimers (non-medical)

---

## 6. CI/CD Pipeline
- GitHub Actions (build/test RN + Swift)
- Fastlane → TestFlight / App Store
- Firebase Crashlytics for crash reporting
- Firebase Analytics for metrics

---

## 7. Finalized Design Decisions
1. **Local DB** → SQLite
2. **Ads provider** → AdMob
3. **Snore detection** → CoreML on-device ML model
4. **Apple Watch companion app** → Full dashboard (not just haptics)

---

**สถานะเอกสาร:** v1.3 — พร้อมใช้สร้าง "UX Design" (Step 4)

