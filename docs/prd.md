# Software Requirement — Sleep Tracking Mobile App (v1.0)

> สร้างจาก Project Brief (v0.1) + ข้อสรุปล่าสุดจากผู้ถือหุ้นโครงการ
> - Tech: **React Native** (มือถือ), โฟกัส **Apple Watch** ก่อน
> - ภาษา: **English only** ใน MVP
> - โมเดลรายได้: **Free + Ads**, จ่ายเงิน **Remove Ads (IAP)**
> - ฟีเจอร์สำคัญ MVP: **Sleep tracking (via HealthKit & Apple Watch first), Snore detection**, Dashboard + Notification, ดีไซน์แนว **Apple Health**
> - ตัดออกจาก MVP: Export PDF, รายงานขั้นสูง

---

## 1. Objectives & Success Metrics
- **OBJ-1**: ผู้ใช้เชื่อมต่อ Health data ได้สำเร็จภายใน ≤ 3 ขั้นตอน
- **OBJ-2**: ผู้ใช้เห็นภาพรวมการนอน (duration, efficiency/score, HR trend) ได้ในหน้า Dashboard เดียว
- **OBJ-3**: Snore detection ทำงานได้เมื่อผู้ใช้เปิดโหมดติดตามการนอนตอนก่อนนอน และแสดงสรุปหลังตื่น
- **OBJ-4**: อัตรา Watch connect rate ≥ 60% ในกลุ่ม iOS
- **OBJ-5**: D7 retention ≥ 25%; 5 คืนต่อสัปดาห์ที่มีการบันทึก

**Key KPIs**: D1/D7/D30 retention, Watch connect rate, Avg nights/week, Ad impressions/session (ไม่ลด UX), IAP conversion (Remove Ads)

---

## 2. In Scope (MVP)
1. **Account & Consent**: ไม่บังคับสร้างบัญชีใน MVP (optional) / แสดง Privacy Consent + Health permissions
2. **Health Integrations (iOS-first)**: อ่านข้อมูลจาก **HealthKit**: sleep analysis (inBed/asleep), heartRate, HRV, respiratoryRate (ถ้ามี), oxygenSaturation (ถ้ามี)
3. **Apple Watch Focus**:
   - ขั้นแรก: ดึงข้อมูลที่ซิงค์เข้ามาใน HealthKit จาก Apple Watch (ไม่ต้องมี watchOS app ในสปรินท์แรก หากเวลาไม่พอ)
   - ขั้นต่อไป (Phase 2 ภายใน MVP หากเวลาเหลือ): **Companion app บน watchOS** เพื่อ smart alarm/haptics และ background tasks
4. **Sleep Session Orchestration**: ผู้ใช้กด “Start Sleep” ก่อนนอน (optional) เพื่อเปิด **snore detection** และตั้งปลุก; หากไม่กด ให้ใช้ข้อมูลจาก HealthKit เป็นหลัก
5. **Snore Detection (มือถือ)**:
   - ใช้ไมโครโฟนของ iPhone ระหว่าง session (foreground → background with audio recording permissions) เพื่อ detect snore ภายในอุปกรณ์ (on-device)
   - บันทึกเฉพาะ **events/metrics** (เช่น snore count, durations, loudness index) **ไม่เก็บไฟล์เสียงดิบ** โดยค่าเริ่มต้น เพื่อความเป็นส่วนตัว (ให้ผู้ใช้เปิดเก็บคลิปเสียงสั้นได้ในอนาคตถ้าต้องการ)
   - ข้อจำกัด: การตรวจจับบน Apple Watch แบบ real-time **ไม่อยู่ใน MVP** (ขึ้นกับข้อจำกัด background audio/watchOS)
6. **Dashboard (Apple Health-like)**: การ์ดสรุปวันนี้ + 7 วัน + 30 วัน: duration, bedtime/wake time, sleep score, HR/HRV trend (ถ้ามี), snore index
7. **Notifications**: Bedtime reminder, pre-sleep routine tips (สั้น), morning summary; opt-in/out ได้
8. **Ads + IAP Remove Ads**: แสดงโฆษณาแบบ banner/interstitial อย่างปลอดภัย ไม่รบกวนการเริ่ม/หยุด sleep session; IAP แบบ one-time “Remove Ads”
9. **Settings**: Permissions, Notifications, Bedtime schedule, Units/format, Privacy controls (delete local data, reset)
10. **Localization**: English only (MVP) พร้อมโครงสร้างรองรับ i18n สำหรับ Thai ในเฟสถัดไป
11. **Design**: โทน **Apple Health** / dark-first, typography/spacing สะอาด, การ์ดข้อมูลชัด ใช้ไอคอนเรียบง่าย

---

## 3. Out of Scope (MVP)
- รายงาน PDF/แชร์ผลเป็นเอกสาร
- Coaching ขั้นสูง/ML personal plan
- Direct integrations อื่น ๆ (Fitbit/Garmin/Wear OS) — พิจารณาหลัง iOS-first เสถียร
- Medical claims/diagnostics (OSA screening เชิงคลินิก)

---

## 4. Functional Requirements
> เลขอ้างอิง: FR-XX

### 4.1 Onboarding & Permissions
- **FR-01**: แสดง intro screens 2–3 หน้า อธิบายคุณค่า, privacy-first, และขั้นตอนการเชื่อมต่อ Health
- **FR-02**: ขอสิทธิ์ **HealthKit read** scopes ที่จำเป็นแบบ granular พร้อมคำอธิบายเป็นมิตร
- **FR-03**: ขอสิทธิ์ **Microphone** เมื่อผู้ใช้เปิด Snore detection ครั้งแรก พร้อมคำอธิบายว่าจะไม่เก็บเสียงดิบโดยค่าเริ่มต้น
- **FR-04**: ขอสิทธิ์ **Notifications** สำหรับ bedtime/morning summary

### 4.2 Data Ingestion & Processing
- **FR-05**: อ่าน sleep analysis จาก HealthKit แยกช่วง **inBed/asleep** และ stage ถ้ามี (core/light/REM/deep)
- **FR-06**: อ่าน **heartRate, HRV** และ **respiratoryRate/SpO₂** ถ้าผู้ใช้อนุญาตและมีอุปกรณ์ที่บันทึกได้
- **FR-07**: Normalize/aggregate ค่าเป็นวัน (local timezone) และสัปดาห์/เดือนสำหรับกราฟเทรนด์
- **FR-08**: คำนวณ **Sleep Score** (สูตรเบื้องต้น): duration vs goal, sleep efficiency, regularity, HR variation, snore index (weighted)

### 4.3 Snore Detection Session (On-Device)
- **FR-09**: เมื่อผู้ใช้กด **Start Sleep**, แอปเข้าสู่โหมด background audio capture + lightweight on-device inference เพื่อนับ **snore events**
- **FR-10**: เมื่อสิ้นสุด session (ผู้ใช้กด Stop หรือถึงเวลาปลุก) ให้สรุป **snore count, total snore duration, peak loudness index**, และบันทึก (local-first)
- **FR-11**: หากผู้ใช้ไม่ได้กด Start, ระบบยังคงดึงข้อมูลนอนจาก HealthKit ได้ แต่ **snore index = N/A**
- **FR-12**: โหมดประหยัดพลังงาน: แจ้งเตือนผู้ใช้ให้วางโทรศัพท์ชาร์จ/คว่ำหน้าจอเพื่อเพิ่มความแม่นยำและลดการรบกวน

### 4.4 Dashboard & Insights
- **FR-13**: หน้า **Today**: sleep duration, bedtime/wake time, sleep score, HR trend mini-sparkline, snore index
- **FR-14**: หน้า **Trends**: 7/30 วัน พร้อม filters และ average/variance
- **FR-15**: Tap เข้ารายละเอียดวันเพื่อดู stage timeline (ถ้ามีจาก HealthKit) และ event ของ snore เป็นเวลาโดยประมาณ

### 4.5 Notifications
- **FR-16**: **Bedtime reminder** ตามตารางผู้ใช้ ตั้งเลื่อน/skip ได้
- **FR-17**: **Morning summary** สรุปคะแนน, duration, snore index, tips สั้น ๆ (≤ 120 อักษร)
- **FR-18**: กรณีไม่ได้เปิด session ให้แจ้งเตือนเบา ๆ เพื่อชวนเชื่อม Health

### 4.6 Ads & Monetization
- **FR-19**: แสดง **banner ad** ในหน้า Dashboard/Trends โดยไม่บดบังข้อมูลสำคัญ
- **FR-20**: ใช้ **interstitial** อย่างจำกัด (ไม่ระหว่างเริ่ม/หยุด sleep และไม่ทับ morning summary)
- **FR-21**: **IAP: Remove Ads** (one-time purchase) ปิด ads ทุกตำแหน่งทันทีหลังซื้อสำเร็จ และ restore purchase ได้

### 4.7 Settings & Privacy
- **FR-22**: เปิด/ปิด Snore detection, Notifications, เป้าหมายเวลานอน (goal)
- **FR-23**: Privacy: ล้างข้อมูลโลคัลทั้งหมด/รีเซ็ตค่าเริ่มต้นได้
- **FR-24**: Data export API (ภายในแอป) **ไม่รวม PDF** ใน MVP

---

## 5. Non-Functional Requirements (NFR)
- **NFR-01 Performance**: โหลด Dashboard ≤ 1.5s อุปกรณ์กลาง ๆ; การประมวลผล snore on-device ไม่ทำให้แบตลดผิดปกติ (กำหนด upper bound ~5–8%/คืน)
- **NFR-02 Reliability**: Crash-free sessions ≥ 99.5%; Snore session ไม่ถูก system kill โดยทั่วไป (ให้คำแนะนำผู้ใช้เรื่องชาร์จ/โหมดเครื่อง)
- **NFR-03 Privacy & Security**: ข้อมูลสุขภาพเก็บแบบ **local-first**; เข้ารหัส **in transit/at rest** หากมีแบ็กเอนด์; ไม่มีการส่งเสียงดิบออกนอกอุปกรณ์โดยค่าเริ่มต้น
- **NFR-04 Accessibility**: รองรับ Dynamic Type, VoiceOver เบื้องต้น, contrast เหมาะสม
- **NFR-05 Observability**: ติดตั้ง crash/analytics, event logs ที่ไม่แตะข้อมูลสุขภาพดิบ

---

## 6. Platforms & Tech Stack
- **Mobile App**: **React Native** (iOS/Android codebase เดียว แต่ **iOS-first** สำหรับ MVP)
- **Native Bridges**: iOS (Swift) สำหรับ HealthKit, audio session, background; Android (Kotlin) สำหรับ parity ภายหลัง
- **Watch (Phase within/after MVP)**: watchOS companion (SwiftUI) สำหรับ haptic alarm & glance complications (อาจเป็น Phase 2)
- **Backend**: Minimal/no-backend สำหรับ MVP (local + HealthKit). หากต้องมี: Supabase/Firebase สำหรับ auth/IAP receipt & remote config/feature flags
- **Ads/IAP**: โครงสร้างรองรับ Ad SDK และ StoreKit (iOS) + Revenue restore flow
- **CI/CD**: Fastlane + GitHub Actions

---

## 7. Data Model (High-level)
- **User**: anonId / authId (optional), settings (bedtime, notifications on/off, removeAds)
- **SleepDay**: date, duration, inBedRange, stages[], score, hrAvg, hrvAvg, respRateAvg, spO2Avg (optional), snoreIndex
- **SnoreEvent (aggregated)**: count, totalDuration, loudnessIndex (0–100), timelineBuckets[] (coarse)
- **Consent**: timestamps for permissions granted (HealthKit, Mic, Notifications)
- **Purchase**: removeAds {purchasedAt, platformReceipt}

---

## 8. UX & UI Requirements
- **UX-01**: ดีไซน์สไตล์ **Apple Health**: การ์ดเรียบ สเปซกว้าง ไทโปชัด ชาร์ตเรียบง่าย (bar/line)
- **UX-02**: Dark mode-first; ใช้สีเน้นน้อย; vibration/haptics บางจุด
- **UX-03**: Onboarding ≤ 2 นาที, Watch connect ≤ 3 ขั้นตอน
- **UX-04**: Empty states ที่ชัดเจน พร้อม CTA เชื่อมต่อ Health/เริ่ม session

---

## 9. Telemetry & Analytics
- Event สำคัญ: onboarding_completed, health_permission_granted, watch_connected, snore_session_started/ended, ad_impression, iap_purchase_success, bedtime_reminder_sent, morning_summary_viewed
- ไม่เก็บข้อมูลสุขภาพดิบใน analytics; ใช้ค่าอนุมาน/ตัวชี้วัดรวมเท่านั้น

---

## 10. Constraints & Assumptions
- ข้อจำกัด background audio/watchOS ทำให้ **snore detection** ทำบน iPhone เป็นหลักใน MVP
- ความแม่นยำ snore detection ต้อง benchmark ภายใน; ระยะแรกใช้ heuristic+DSP (energy/zero-crossing/bandpass) ก่อน โมเดล ML เป็น optional spike
- ผู้ใช้ iOS+Apple Watch เป็นกลุ่มหลักในระยะแรก

---

## 11. Acceptance Criteria (ตัวอย่าง)
- **AC-01**: ผู้ใช้ใหม่สามารถอนุญาต HealthKit + Mic + Notifications ใน onboarding และเห็น Dashboard พร้อมข้อมูลจากคืนล่าสุด (ถ้ามีใน Health)
- **AC-02**: เมื่อเริ่ม **Start Sleep** และนอนอย่างน้อย 4 ชม. ระบบแสดง snore index (>0 หากมี) ใน morning summary
- **AC-03**: เมื่อซื้อ **Remove Ads**, โฆษณาหายจากทุกหน้าทันทีและคงอยู่หลังเปิดแอปใหม่; user สามารถ **Restore Purchase** ได้
- **AC-04**: Bedtime reminder ส่งก่อนเวลานอนที่ตั้งไว้ 30–45 นาที (ค่าเริ่มต้น 30 นาที)
- **AC-05**: โหลด Dashboard ≤ 1.5s บนอุปกรณ์ iPhone กลาง ๆ พร้อมข้อมูลจริง ≥ 30 วันที่ผ่านมา (ถ้ามี)

---

## 12. Risks & Mitigations
- **R-01**: ความแม่นยำ snore detection ต่ำในห้องเสียงดัง → ให้คำแนะนำ placement/charging, noise gating, sensitivity settings
- **R-02**: ผู้ใช้ไม่ให้สิทธิ์ Health/Mic → UX alternative states + education + granular opt-in
- **R-03**: โฆษณารบกวน → วางตำแหน่ง/ความถี่อย่างระมัดระวัง + QA scenario รายละเอียด

---

## 13. Open Questions (ต้องยืนยัน)
1. ใช้ **watchOS companion** ใน MVP เลยหรือเก็บเป็น Phase 2 ภายหลังปล่อย iOS ก่อน?
2. เลือกผู้ให้บริการ **Ads** ใด (เพื่อการทดสอบ/นโยบายความเป็นส่วนตัว)?
3. ต้องการ on-device model สำหรับ snore หรือใช้ DSP heuristic ก่อน?
4. จะมีระบบบัญชี (email/Apple) ใน MVP หรือให้เป็น anonymous-only ก่อน?

---

**สถานะเอกสาร:** Ready for **Architecture Design** (Step 3)

