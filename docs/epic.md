# 🗂 Epic, Story & Task — Sleep Tracking Mobile App (MVP)

## **Epic 1: Onboarding & Permissions**

**Story 1.1:** As a user, I want to complete onboarding within 2 minutes so I can start using the app quickly.

* [ ] Implement splash & intro screens (React Native)
* [ ] Implement HealthKit permission request (Swift bridge)
* [ ] Implement Microphone permission request for snore detection
* [ ] Implement Notifications permission request
* [ ] Implement bedtime goal setup (optional)

---

## **Epic 2: Health Data Integration**

**Story 2.1:** As a user, I want my sleep and vitals from Apple Watch to sync automatically into the app.

* [ ] Implement HealthKitManager in Swift
* [ ] Map HealthKit data → SleepDay model (SQLite cache)
* [ ] Aggregate daily/weekly/monthly trends
* [ ] Display vitals (HR, HRV, SpO₂) on Dashboard

---

## **Epic 3: Snore Detection**

**Story 3.1:** As a user, I want my snoring tracked so I can see how often it happens.

* [ ] Implement SnoreDetectionManager using iPhone mic
* [ ] Integrate CoreML model for snore inference
* [ ] Store only snore metrics (count, duration, index) in SQLite
* [ ] Optimize power usage (≤ 8%/night)

---

## **Epic 4: Dashboard & Insights**

**Story 4.1:** As a user, I want a Dashboard to see my daily sleep score and snore index at a glance.

* [ ] Implement Today Card: sleep score, duration, snore index
* [ ] Implement Vitals mini-cards (HR, HRV, SpO₂)
* [ ] Implement Weekly Coaching Tip card (refresh weekly)
* [ ] Implement Trends screen (7/30-day graphs)
* [ ] Drill-down to daily detail (timeline + snore events)

---

## **Epic 5: Notifications**

**Story 5.1:** As a user, I want reminders and summaries so I can maintain a healthy sleep routine.

* [ ] Implement bedtime reminder (30–45 mins before sleep)
* [ ] Implement morning summary (sleep score, snore summary)
* [ ] Allow user to opt-in/out notifications

---

## **Epic 6: Ads & Monetization**

**Story 6.1:** As a user, I want to remove ads with a purchase so I can enjoy an ad-free experience.

* [ ] Integrate AdMob SDK (banner + interstitial)
* [ ] Implement IAP (Remove Ads) with StoreKit
* [ ] Implement restore purchase flow
* [ ] Hide ads when Remove Ads active

---

## **Epic 7: Settings & Privacy**

**Story 7.1:** As a user, I want control over my privacy and preferences.

* [ ] Implement Settings screen (permissions, toggles)
* [ ] Implement privacy controls (delete/reset data)
* [ ] Store user settings in Firestore (if signed in)

---

## **Epic 8: Infrastructure & Quality**

**Story 8.1:** As a developer, I want automated builds & analytics so I can ensure app stability.

* [ ] Setup SQLite schema & migrations
* [ ] Setup Firebase Auth (Apple ID, Email optional)
* [ ] Setup Firebase Functions (IAP validation)
* [ ] Setup Firebase Analytics & Crashlytics
* [ ] Setup CI/CD pipeline with Fastlane + GitHub Actions

---


