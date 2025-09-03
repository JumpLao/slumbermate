import Foundation
import HealthKit
import React

@objc(HealthKitManager)
class HealthKitManager: NSObject, RCTBridgeModule {
  private let healthStore = HKHealthStore()

  static func moduleName() -> String! {
    return "HealthKitManager"
  }

  static func requiresMainQueueSetup() -> Bool {
    return false
  }

  @objc
  func requestAuthorization(_ resolve: @escaping RCTPromiseResolveBlock,
                            rejecter reject: @escaping RCTPromiseRejectBlock) {
    let sleepType = HKObjectType.categoryType(forIdentifier: .sleepAnalysis)!
    let heartRateType = HKQuantityType.quantityType(forIdentifier: .heartRate)!
    let hrvType = HKQuantityType.quantityType(forIdentifier: .heartRateVariabilitySDNN)!
    let oxygenType = HKQuantityType.quantityType(forIdentifier: .oxygenSaturation)!
    let readTypes: Set<HKObjectType> = [sleepType, heartRateType, hrvType, oxygenType]
    healthStore.requestAuthorization(toShare: [], read: readTypes) { success, error in
      if let error = error {
        reject("auth_error", "HealthKit authorization failed", error)
      } else {
        resolve(success)
      }
    }
  }

  @objc
  func getLatestSleepDay(_ resolve: @escaping RCTPromiseResolveBlock,
                         rejecter reject: @escaping RCTPromiseRejectBlock) {
    // Placeholder implementation returning mock data
    let formatter = ISO8601DateFormatter()
    let start = Date().addingTimeInterval(-8 * 60 * 60)
    let end = Date()
    let data: [String: Any] = [
      "id": UUID().uuidString,
      "date": formatter.string(from: end),
      "duration": 480,
      "inBedRange": [
        "start": formatter.string(from: start),
        "end": formatter.string(from: end)
      ],
      "stages": [],
      "score": 0,
      "hrAvg": 60,
      "hrvAvg": 45,
      "spO2Avg": 98,
      "snoreIndex": 0
    ]
    resolve(data)
  }
}
