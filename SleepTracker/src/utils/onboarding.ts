import { storageManager, STORAGE_KEYS } from './storage';
import { ONBOARDING_STEPS } from '../constants/onboarding';
import { OnboardingStep } from '../types';

export class OnboardingManager {
  private static instance: OnboardingManager;
  private currentStepIndex: number = 0;

  private constructor() {}

  public static getInstance(): OnboardingManager {
    if (!OnboardingManager.instance) {
      OnboardingManager.instance = new OnboardingManager();
    }
    return OnboardingManager.instance;
  }

  async initialize(): Promise<void> {
    const isComplete = await this.isOnboardingComplete();
    if (!isComplete) {
      await this.loadCurrentStep();
    }
  }

  async isOnboardingComplete(): Promise<boolean> {
    const complete = await storageManager.getItem<boolean>(STORAGE_KEYS.ONBOARDING_COMPLETE);
    return complete === true;
  }

  async markOnboardingComplete(): Promise<void> {
    await storageManager.setItem(STORAGE_KEYS.ONBOARDING_COMPLETE, true);
  }

  async getCurrentStep(): Promise<OnboardingStep> {
    const stepIndex = await this.getCurrentStepIndex();
    return ONBOARDING_STEPS[stepIndex];
  }

  async getCurrentStepIndex(): Promise<number> {
    const stored = await storageManager.getItem<number>('current_step_index');
    return stored || 0;
  }

  private async loadCurrentStep(): Promise<void> {
    this.currentStepIndex = await this.getCurrentStepIndex();
  }

  async getNextStep(): Promise<OnboardingStep | null> {
    const nextIndex = this.currentStepIndex + 1;
    if (nextIndex < ONBOARDING_STEPS.length) {
      return ONBOARDING_STEPS[nextIndex];
    }
    return null;
  }

  async getPreviousStep(): Promise<OnboardingStep | null> {
    const prevIndex = this.currentStepIndex - 1;
    if (prevIndex >= 0) {
      return ONBOARDING_STEPS[prevIndex];
    }
    return null;
  }

  async goToNextStep(): Promise<OnboardingStep | null> {
    const nextStep = await this.getNextStep();
    if (nextStep) {
      this.currentStepIndex++;
      await this.saveCurrentStepIndex();
    }
    return nextStep;
  }

  async goToPreviousStep(): Promise<OnboardingStep | null> {
    const prevStep = await this.getPreviousStep();
    if (prevStep) {
      this.currentStepIndex--;
      await this.saveCurrentStepIndex();
    }
    return prevStep;
  }

  async goToStep(stepIndex: number): Promise<OnboardingStep | null> {
    if (stepIndex >= 0 && stepIndex < ONBOARDING_STEPS.length) {
      this.currentStepIndex = stepIndex;
      await this.saveCurrentStepIndex();
      return ONBOARDING_STEPS[stepIndex];
    }
    return null;
  }

  private async saveCurrentStepIndex(): Promise<void> {
    await storageManager.setItem('current_step_index', this.currentStepIndex);
  }

  async getProgress(): Promise<number> {
    return ((this.currentStepIndex + 1) / ONBOARDING_STEPS.length) * 100;
  }

  async resetOnboarding(): Promise<void> {
    this.currentStepIndex = 0;
    await storageManager.removeItem(STORAGE_KEYS.ONBOARDING_COMPLETE);
    await storageManager.removeItem('current_step_index');
  }

  getAllSteps(): OnboardingStep[] {
    return [...ONBOARDING_STEPS];
  }

  getTotalSteps(): number {
    return ONBOARDING_STEPS.length;
  }
}

export const onboardingManager = OnboardingManager.getInstance();
