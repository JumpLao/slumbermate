# Software Requirement — Sleep Tracking Mobile App (v1.1)

> อัปเดตตาม Project Brief (Draft v0.3)
> - Tech: **React Native** (iOS-first), โฟกัส **Apple Watch + HealthKit**
> - ภาษา: **English only (MVP)**
> - Monetization: **Free with Ads** + จ่ายเพื่อ Remove Ads (One-time/Subscription TBD)
> - ฟีเจอร์ MVP: Sleep tracking (Apple Watch via HealthKit), Snore detection, Dashboard, Notification, Apple Health style UI
> - Out-of-scope: Export PDF, advanced coaching, multi-device integrations (Fitbit/Garmin/Wear OS) จัดไว้ Phase 2+

---

## 1. Objectives & KPIs
- **OBJ-1**: ผู้ใช้เชื่อม Apple Watch + HealthKit ได้สำเร็จ ≤ 3 ขั้นตอน
- **OBJ-2**: Dashboard แสดง sleep duration, sleep score, HR/HRV, snore index ได้ชัดเจน
- **OBJ-3**: Snore detection ทำงานได้เมื่อผู้ใช้เปิดโหมดติดตามการนอน และสรุปผลหลังตื่น
- **OBJ-4**: Watch connect success rate ≥ 70%
- **OBJ-5**: Retention D1/D7/D30 ≥ 40%/25%/15%

---

## 2. In Scope (MVP)
1. **Authentication**: Apple ID sign-in (primary), Email optional
2. **Health Integrations**: ใช้ Apple HealthKit ดึงข้อมูล sleep stages, heartRate, HRV, SpO₂
3. **Apple Watch**: ดึงข้อมูลจาก HealthKit ที่ sync มาจาก Apple Watch (Phase 2: companion app)
4. **Snore Detection (iPhone)**: ใช้ไมค์ iPhone ระหว่าง session → detect snore count/duration/loudness summary (ไม่เก็บ raw audio)
5. **Dashboard**: Daily/Weekly view — duration, efficiency, HR/HRV, snore index, sleep score
6. **Sleep Diary**: แบบสอบถามสั้น pre/post sleep
7. **Notifications**: Bedtime reminder, morning summary
8. **Gamification**: Streak counter, weekly goal
9. **Ads**: Banner + interstitial (ไม่รบกวน session start/stop)
10. **Remove Ads (IAP)**: One-time or subscription (to be decided)
11. **Settings**: Privacy consent, delete data, notification toggle, snore detection toggle

---

## 3. Out of Scope (MVP)
- Advanced insights (chronotype, lifestyle factor correlation)
- Coaching/ML personalization
- Wear OS / Fitbit / Garmin integrations
- Export reports/PDF
- Smart alarm (haptics)

---

## 4. Functional Requirements (FR)
- **FR-01**: Onboarding intro + permissions (HealthKit, Mic, Notifications)
- **FR-02**: Read sleep analysis, HR, HRV, SpO₂ from HealthKit
- **FR-03**: Run snore detection on-device (summarized events only)
- **FR-04**: Show Dashboard (Today + 7-day trend)
- **FR-05**: Bedtime reminder, morning summary notification
- **FR-06**: Show ads (banner/interstitial) in non-critical screens
- **FR-07**: Remove Ads IAP disables all ads permanently + restore purchase
- **FR-08**: Privacy controls (delete/reset local data)

---

## 5. Non-Functional Requirements (NFR)
- **Performance**: Dashboard load ≤ 1.5s on iPhone mid-tier
- **Stability**: Crash-free sessions ≥ 99.5%
- **Battery**: Snore detection session ≤ 8% battery drain/night
- **Privacy**: Data local-first, encrypted at rest & transit, no raw audio saved
- **Accessibility**: Font scaling, screen reader, high contrast
- **Language**: English only for MVP (i18n ready)

---

## 6. Platforms & Tech Stack
- **Mobile**: React Native (iOS-first, Android later)
- **Native bridges**: Swift (HealthKit, Audio session, Notifications)
- **Backend**: Serverless (Firebase/Supabase) for IAP receipts, remote config, minimal storage
- **Ads SDK**: TBD (AdMob vs Apple Ads)
- **Analytics**: Firebase Analytics + Crashlytics
- **CI/CD**: Fastlane + GitHub Actions

---

## 7. Data Model (Simplified)
- **User**: anonId/authId, settings, removeAds status
- **SleepDay**: date, duration, efficiency, HR avg, HRV avg, SpO₂ avg, snore index, score
- **SnoreEvent Summary**: count, duration, loudness index
- **Consent**: permissions timestamps

---

## 8. UX & UI Requirements
- Apple Health style: clean, minimal, card-based UI
- One-glance insights: Today card shows all key metrics
- Dark mode-first
- Onboarding ≤ 2 min, Watch connect ≤ 3 steps
- Empty states with clear CTA

---

## 9. Analytics & Telemetry
- Track: onboarding_complete, health_permission_granted, watch_connected, snore_session_start/end, ad_impression, iap_purchase, bedtime_reminder_sent, morning_summary_viewed
- No raw health data in analytics, only aggregate events

---

## 10. Risks & Mitigations
- **Snore detection accuracy**: fallback to self-report if mic API restricted
- **Ad policy compliance**: verify App Store guidelines for ads in health apps
- **User permissions**: design transparent opt-ins, explain value clearly

---

## 11. Open Questions
1. Which ad network to use (AdMob vs Apple Ads)?
2. Snore detection granularity (summary only vs optional audio snippets)?
3. Pricing model for Remove Ads (one-time vs subscription)?
4. Timeline for Android/Wear OS expansion?

---

**สถานะเอกสาร:** v1.1 — Ready for Architecture Design (Step 3)

