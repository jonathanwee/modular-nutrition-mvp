'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/lib/context';
import OnboardingFlow from '@/components/onboarding/OnboardingFlow';
import Link from 'next/link';

export default function Home() {
  const { userState } = useApp();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (showOnboarding) {
    return <OnboardingFlow onComplete={() => setShowOnboarding(false)} />;
  }

  if (!userState.profile) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
            🥗 Modular Nutrition
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl mx-auto">
            Build your perfect meal plan with customizable nutrition modules. 
            Track calories, macros, and micronutrients with ease.
          </p>
          <button
            onClick={() => setShowOnboarding(true)}
            className="px-8 py-4 bg-emerald-600 text-white text-lg rounded-full font-medium hover:bg-emerald-700 transition-all"
          >
            Get Started
          </button>
        </div>
      </div>
    );
  }

  const { profile } = userState;
  const targetMacros = profile?.targetMacros;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Welcome Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
            Welcome back, {profile.name}!
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            Your personalized nutrition journey continues
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm">
            <div className="text-2xl font-bold text-emerald-600">{targetMacros.calories}</div>
            <div className="text-sm text-zinc-500">Daily Calories</div>
          </div>
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm">
            <div className="text-2xl font-bold text-blue-600">{targetMacros.protein}g</div>
            <div className="text-sm text-zinc-500">Protein Target</div>
          </div>
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm">
            <div className="text-2xl font-bold text-amber-600">{targetMacros.carbs}g</div>
            <div className="text-sm text-zinc-500">Carbs Target</div>
          </div>
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm">
            <div className="text-2xl font-bold text-pink-600">{targetMacros.fats}g</div>
            <div className="text-sm text-zinc-500">Fats Target</div>
          </div>
        </div>

        {/* Main Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/builder"
            className="bg-white dark:bg-zinc-900 rounded-xl p-8 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="text-4xl mb-4">🥗</div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2 group-hover:text-emerald-600 transition-colors">
              Build Your Meal
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              Create a custom meal by selecting from our modular menu. 
              Real-time macro tracking as you build.
            </p>
          </Link>

          <Link
            href="/subscription"
            className="bg-white dark:bg-zinc-900 rounded-xl p-8 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="text-4xl mb-4">📦</div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2 group-hover:text-emerald-600 transition-colors">
              Subscription
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              Manage your delivery schedule, swap modules, 
              and pause or cancel your plan.
            </p>
          </Link>

          <button
            onClick={() => setShowOnboarding(true)}
            className="bg-white dark:bg-zinc-900 rounded-xl p-8 shadow-sm hover:shadow-md transition-all group text-left"
          >
            <div className="text-4xl mb-4">⚙️</div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2 group-hover:text-emerald-600 transition-colors">
              Update Profile
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              Change your goals, activity level, or dietary preferences. 
              Your macros will recalculate automatically.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
