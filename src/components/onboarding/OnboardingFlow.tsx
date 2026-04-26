// filepath: src/components/onboarding/OnboardingFlow.tsx
'use client';

import { useState } from 'react';
import { useApp } from '@/lib/context';
import { UserProfile, GoalType, DietaryRestriction } from '@/lib/types';

interface OnboardingFlowProps {
  onComplete: () => void;
}

export default function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const { setProfile, setOnboardingStep, userState } = useApp();
  const [step, setStep] = useState(userState.onboardingStep || 1);
  const [formData, setFormData] = useState({
    name: '',
    age: 30,
    weight: 150,
    activityLevel: 'moderate' as const,
    dietaryRestrictions: [] as DietaryRestriction[],
    goalType: 'maintenance' as GoalType,
  });

  const updateField = <K extends keyof typeof formData>(field: K, value: typeof formData[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleRestriction = (restriction: DietaryRestriction) => {
    setFormData(prev => ({
      ...prev,
      dietaryRestrictions: prev.dietaryRestrictions.includes(restriction)
        ? prev.dietaryRestrictions.filter(r => r !== restriction)
        : [...prev.dietaryRestrictions, restriction],
    }));
  };

  const handleComplete = () => {
    const profile: UserProfile = {
      id: crypto.randomUUID(),
      ...formData,
      targetMacros: { calories: 0, protein: 0, carbs: 0, fats: 0 },
    };
    setProfile(profile);
    onComplete();
  };

  const steps = [
    { title: 'Personal Info', number: 1 },
    { title: 'Activity Level', number: 2 },
    { title: 'Dietary Needs', number: 3 },
    { title: 'Your Goals', number: 4 },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress indicator */}
        <div className="flex justify-between mb-8">
          {steps.map((s, i) => (
            <div key={s.number} className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  step >= s.number
                    ? 'bg-emerald-600 text-white'
                    : 'bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                }`}
              >
                {s.number}
              </div>
              <span className="text-xs mt-2 text-zinc-600 dark:text-zinc-400">{s.title}</span>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg p-8">
          {/* Step 1: Personal Info */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Tell us about yourself</h2>
              
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => updateField('name', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
                  placeholder="Enter your name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Age
                  </label>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={e => updateField('age', parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Weight (lbs)
                  </label>
                  <input
                    type="number"
                    value={formData.weight}
                    onChange={e => updateField('weight', parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!formData.name}
                className="w-full py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
              </button>
            </div>
          )}

          {/* Step 2: Activity Level */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">How active are you?</h2>
              <p className="text-zinc-600 dark:text-zinc-400">This helps us calculate your calorie needs.</p>

              <div className="space-y-3">
                {[
                  { value: 'sedentary', label: 'Sedentary', desc: 'Little to no exercise' },
                  { value: 'light', label: 'Light', desc: 'Light exercise 1-3 days/week' },
                  { value: 'moderate', label: 'Moderate', desc: 'Exercise 3-5 days/week' },
                  { value: 'active', label: 'Active', desc: 'Hard exercise 6-7 days/week' },
                  { value: 'very_active', label: 'Very Active', desc: 'Intense daily exercise' },
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => updateField('activityLevel', option.value as any)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      formData.activityLevel === option.value
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20'
                        : 'border-zinc-200 dark:border-zinc-700 hover:border-zinc-300'
                    }`}
                  >
                    <div className="font-medium text-zinc-900 dark:text-zinc-100">{option.label}</div>
                    <div className="text-sm text-zinc-500">{option.desc}</div>
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-lg font-medium"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="flex-1 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Dietary Restrictions */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Any dietary restrictions?</h2>
              <p className="text-zinc-600 dark:text-zinc-400">Select all that apply.</p>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'gluten_free', label: 'Gluten-Free' },
                  { value: 'dairy_free', label: 'Dairy-Free' },
                  { value: 'vegan', label: 'Vegan' },
                  { value: 'vegetarian', label: 'Vegetarian' },
                  { value: 'keto', label: 'Keto' },
                  { value: 'paleo', label: 'Paleo' },
                  { value: 'nut_free', label: 'Nut-Free' },
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => toggleRestriction(option.value as DietaryRestriction)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      formData.dietaryRestrictions.includes(option.value as DietaryRestriction)
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20'
                        : 'border-zinc-200 dark:border-zinc-700'
                    }`}
                  >
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">{option.label}</span>
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 py-3 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-lg font-medium"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(4)}
                  className="flex-1 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Goals */}
          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">What are your goals?</h2>
              <p className="text-zinc-600 dark:text-zinc-400">This determines your macro targets.</p>

              <div className="space-y-3">
                {[
                  { value: 'weight_loss', label: 'Weight Loss', desc: 'Lose weight with a calorie deficit' },
                  { value: 'maintenance', label: 'Maintain', desc: 'Stay at current weight' },
                  { value: 'muscle_gain', label: 'Muscle Gain', desc: 'Build lean muscle' },
                  { value: 'bulk', label: 'Bulk', desc: 'Maximize muscle growth' },
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => updateField('goalType', option.value as GoalType)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      formData.goalType === option.value
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20'
                        : 'border-zinc-200 dark:border-zinc-700 hover:border-zinc-300'
                    }`}
                  >
                    <div className="font-medium text-zinc-900 dark:text-zinc-100">{option.label}</div>
                    <div className="text-sm text-zinc-500">{option.desc}</div>
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(3)}
                  className="flex-1 py-3 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-lg font-medium"
                >
                  Back
                </button>
                <button
                  onClick={handleComplete}
                  className="flex-1 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700"
                >
                  Complete Setup
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}