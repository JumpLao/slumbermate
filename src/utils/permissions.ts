import AsyncStorage from '@react-native-async-storage/async-storage';
import { PermissionStatus } from '../types';
import { PERMISSION_TYPES } from '../constants/permissions';

export class PermissionManager {
  private static instance: PermissionManager;
  private permissionStatus: PermissionStatus = {
    healthKit: false,
    microphone: false,
    notifications: false,
  };

  private constructor() {}

  public static getInstance(): PermissionManager {
    if (!PermissionManager.instance) {
      PermissionManager.instance = new PermissionManager();
    }
    return PermissionManager.instance;
  }

  async initialize(): Promise<void> {
    await this.loadPermissionStatus();
  }

  private async loadPermissionStatus(): Promise<void> {
    try {
      const stored = await AsyncStorage.getItem('permission_status');
      if (stored) {
        this.permissionStatus = JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error loading permission status:', error);
    }
  }

  private async savePermissionStatus(): Promise<void> {
    try {
      await AsyncStorage.setItem('permission_status', JSON.stringify(this.permissionStatus));
    } catch (error) {
      console.error('Error saving permission status:', error);
    }
  }

  async requestHealthKitPermission(): Promise<boolean> {
    // TODO: Implement actual HealthKit permission request
    // For now, simulate permission granted
    this.permissionStatus.healthKit = true;
    await this.savePermissionStatus();
    return true;
  }

  async requestMicrophonePermission(): Promise<boolean> {
    // TODO: Implement actual microphone permission request
    // For now, simulate permission granted
    this.permissionStatus.microphone = true;
    await this.savePermissionStatus();
    return true;
  }

  async requestNotificationPermission(): Promise<boolean> {
    // TODO: Implement actual notification permission request
    // For now, simulate permission granted
    this.permissionStatus.notifications = true;
    await this.savePermissionStatus();
    return true;
  }

  getPermissionStatus(): PermissionStatus {
    return { ...this.permissionStatus };
  }

  async resetPermissions(): Promise<void> {
    this.permissionStatus = {
      healthKit: false,
      microphone: false,
      notifications: false,
    };
    await this.savePermissionStatus();
  }

  isAllPermissionsGranted(): boolean {
    return Object.values(this.permissionStatus).every(status => status);
  }
}

export const permissionManager = PermissionManager.getInstance();
