# UX Design — Sleep Tracking Mobile App (v1.1)

> อัปเดตตามคำตอบ Open Questions:
> - Dashboard เน้น **Sleep Score** เป็นตัวหลัก (visual focus)
> - Snore detection summary แสดง **จำนวนครั้ง, ระยะเวลา, และ Snore Index**
> - เพิ่ม **Weekly Coaching Tip card** ใน MVP

---

## 1. Design Principles
- **Apple Health-inspired**: clean, minimal, card-based UI
- **One-glance insights**: ผู้ใช้เห็นข้อมูลสำคัญได้ทันที (sleep score, duration, snore index, HR trend)
- **Dark mode-first**: ลดแสงรบกวนสายตาตอนกลางคืน
- **Low friction**: Onboarding ≤ 2 นาที, เชื่อม Apple Watch ≤ 3 ขั้นตอน
- **Accessible**: รองรับ dynamic text, screen readers, high contrast

---

## 2. User Journeys

### 2.1 Onboarding Flow
1. Splash screen → brand identity (SlumberMate)
2. Intro screens (3 cards): value props (Track sleep, Snore detection, Privacy-first)
3. Permission requests:
   - HealthKit (sleep, HR, HRV, SpO₂)
   - Microphone (snore detection)
   - Notifications (bedtime reminder, morning summary)
4. Setup bedtime goal (optional)
5. Dashboard → first empty state with CTA: “Connect Apple Watch”

### 2.2 Daily Flow
1. Evening: bedtime reminder notification → option to **Start Sleep Session**
2. During sleep: iPhone mic + CoreML snore detection running in background
3. Morning: user ends session OR auto-detect wake → morning summary notification
4. Dashboard shows Today card (sleep score, duration, snore metrics)

### 2.3 Apple Watch Flow (Phase 2)
- Quick glance dashboard: sleep score, duration, snore index
- Haptic alarm (light sleep phase)
- Full dashboard on watch (Phase 2+)

---

## 3. Screen Designs (Wireframe-level)

### 3.1 Dashboard (Home)
- **Header**: Greeting (“Good Morning, Alex”) + date
- **Today Card** (primary focus):
  - Sleep Score (large number, color-coded)
  - Duration (hh:mm)
  - Snore Metrics: count, total duration, index (0–100)
- **Vitals Mini-cards**: HR avg, HRV trend, SpO₂ avg
- **Weekly Coaching Tip Card**: short actionable advice (refresh weekly)
- **Trends CTA**: “View 7-day trend”
- **Ad Banner**: bottom placement (hidden for Remove Ads users)

### 3.2 Trends Screen
- **Tabs**: 7-day / 30-day
- **Charts**: line graphs (duration, HRV, snore index)
- **Insights Box**: key messages (e.g., “Sleeping earlier improved REM by 15%”)

### 3.3 Sleep Diary
- **Pre-sleep questions**: caffeine intake, stress, alcohol
- **Post-sleep questions**: subjective restfulness, dream notes (optional)

### 3.4 Session Screen (Start Sleep)
- **Start button**: begins snore detection session
- **Reminder**: “Place phone near bed, charging recommended”
- **During session**: lock screen mode → shows elapsed time

### 3.5 Notifications
- **Bedtime Reminder**: “It’s time to prepare for bed” (CTA: Start Sleep)
- **Morning Summary**: Sleep Score + Duration + Snore summary (count, duration, index)

### 3.6 Settings
- Manage permissions (HealthKit, Mic, Notifications)
- Bedtime goal adjuster
- Toggle snore detection, notifications
- Remove Ads purchase + restore
- Privacy controls: delete/reset local data

---

## 4. UX Copy (Sample)
- Onboarding intro: “Track your sleep. Detect snoring. Wake up better.”
- Permission screen (HealthKit): “We only read your sleep & health data to show insights. Your data never leaves your device.”
- Morning summary: “You slept 6h 45m. Snoring: 18 times (12 min). Snore Index: 72. Sleep Score: 78.”
- Weekly tip card: “Try reducing caffeine after 2 PM — it may improve your deep sleep.”

---

## 5. Wireframe Concepts (Mermaid Diagrams)

### 5.1 Navigation Flow
```mermaid
flowchart TD
    A[Onboarding] --> B[Dashboard]
    B --> C[Trends]
    B --> D[Sleep Diary]
    B --> E[Session Screen]
    B --> F[Settings]
```

### 5.2 Dashboard Layout
```mermaid
flowchart TD
    H[Dashboard]
    H --> H1[Today Card: Sleep Score, Duration, Snore Metrics]
    H --> H2[Vitals Mini Cards: HR, HRV, SpO₂]
    H --> H3[Weekly Coaching Tip Card]
    H --> H4[Trends CTA]
    H --> H5[Ad Banner]
```

---

## 6. Accessibility Considerations
- Dynamic font scaling (iOS Accessibility)
- Color contrast ratios ≥ WCAG AA
- VoiceOver labels for charts and buttons
- Haptic feedback for key actions (Start Sleep, Purchase success)

---

## 7. Open Questions (UX)
- None (previous questions resolved)

---

**สถานะเอกสาร:** v1.1 — พร้อมใช้สร้าง "EPIC + User Stories + Tasks" (Step 5)

