// filepath: src/components/subscription/SubscriptionDashboard.tsx
'use client';

import { useApp } from '@/lib/context';
import { useState } from 'react';

interface SubscriptionDashboardProps {
  onBack?: () => void;
}

export default function SubscriptionDashboard({ onBack }: SubscriptionDashboardProps) {
  const { userState, setSubscription } = useApp();
  const { profile, subscription, currentMeal } = userState;
  const [frequency, setFrequency] = useState<3 | 5 | 7>(subscription?.frequency || 5);
  const [isPaused, setIsPaused] = useState(subscription?.status === 'paused');

  const handleCreateSubscription = () => {
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    
    setSubscription({
      id: crypto.randomUUID(),
      userId: profile?.id || '',
      plan: 'custom',
      frequency,
      nextDeliveryDate: nextWeek.toISOString(),
      modules: currentMeal,
      status: 'active',
    });
    
    // Redirect to LinkedIn after creating subscription
    window.location.href = 'https://www.linkedin.com/in/jonwee/';
  };

  const handlePauseToggle = () => {
    if (subscription) {
      setSubscription({
        ...subscription,
        status: isPaused ? 'active' : 'paused',
      });
      setIsPaused(!isPaused);
    }
  };

  const handleCancel = () => {
    if (subscription) {
      setSubscription({
        ...subscription,
        status: 'cancelled',
      });
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          {onBack && (
            <button
              onClick={onBack}
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              ← Back
            </button>
          )}
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            Subscription Dashboard
          </h1>
        </div>

        {!subscription ? (
          /* Create Subscription Form */
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-8 shadow-lg">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-6">
              Create Your Plan
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">
                  Delivery Frequency
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {([3, 5, 7] as const).map(days => (
                    <button
                      key={days}
                      onClick={() => setFrequency(days)}
                      className={`p-4 rounded-lg border-2 text-center transition-all ${
                        frequency === days
                          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20'
                          : 'border-zinc-200 dark:border-zinc-700'
                      }`}
                    >
                      <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{days}</div>
                      <div className="text-sm text-zinc-500">days/week</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Current Meal Preview */}
              {currentMeal.protein && (
                <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                  <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">
                    Current Meal Selection
                  </h3>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {Object.entries(currentMeal).map(([key, module]) => (
                      <div key={key} className="flex justify-between">
                        <span className="text-zinc-500 capitalize">{key}:</span>
                        <span className="text-zinc-900 dark:text-zinc-100">{module?.name || '—'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={handleCreateSubscription}
                disabled={!currentMeal.protein}
                className="w-full py-4 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Start Subscription
              </button>
            </div>
          </div>
        ) : (
          /* Active Subscription Management */
          <div className="space-y-6">
            {/* Status Card */}
            <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                  Your Subscription
                </h2>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    subscription.status === 'active'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                      : subscription.status === 'paused'
                      ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                      : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                  }`}
                >
                  {subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1)}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                  <div className="text-sm text-zinc-500 mb-1">Plan</div>
                  <div className="font-medium text-zinc-900 dark:text-zinc-100">
                    {subscription.plan === 'macro_match' ? 'Macro-Match' : 'Custom'} Plan
                  </div>
                </div>
                <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                  <div className="text-sm text-zinc-500 mb-1">Frequency</div>
                  <div className="font-medium text-zinc-900 dark:text-zinc-100">
                    {subscription.frequency} days/week
                  </div>
                </div>
                <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                  <div className="text-sm text-zinc-500 mb-1">Next Delivery</div>
                  <div className="font-medium text-zinc-900 dark:text-zinc-100">
                    {formatDate(subscription.nextDeliveryDate)}
                  </div>
                </div>
              </div>
            </div>

            {/* Meal Selection */}
            <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                Your Weekly Modules
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {Object.entries(subscription.modules).map(([key, module]) => (
                  <div key={key} className="text-center p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                    <div className="text-sm text-zinc-500 capitalize mb-1">{key}</div>
                    <div className="font-medium text-zinc-900 dark:text-zinc-100 text-sm">
                      {module?.name || 'Not set'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handlePauseToggle}
                className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                  isPaused
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-amber-500 text-white hover:bg-amber-600'
                }`}
              >
                {isPaused ? 'Resume Subscription' : 'Pause Subscription'}
              </button>
              <button
                onClick={handleCancel}
                className="px-6 py-3 border border-red-300 text-red-600 dark:border-red-800 dark:text-red-400 rounded-lg font-medium hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}