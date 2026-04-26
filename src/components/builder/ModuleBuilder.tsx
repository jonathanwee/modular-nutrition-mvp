// filepath: src/components/builder/ModuleBuilder.tsx
'use client';

import { useApp } from '@/lib/context';
import { allModules, getModulesByCategory } from '@/lib/data';
import { NutritionModule, ModuleCategory } from '@/lib/types';
import { useRouter } from 'next/navigation';

interface ModuleBuilderProps {
  onComplete?: () => void;
}

export default function ModuleBuilder({ onComplete }: ModuleBuilderProps) {
  const router = useRouter();
  const { userState, updateMealSelection, getCurrentMealMacros, resetMeal } = useApp();
  const { currentMeal, profile } = userState;
  const currentMacros = getCurrentMealMacros();
  const targetMacros = profile?.targetMacros;

  const categories: { key: ModuleCategory; label: string; icon: string }[] = [
    { key: 'protein', label: 'Protein', icon: '🥩' },
    { key: 'carb', label: 'Carb', icon: '🍚' },
    { key: 'veggie', label: 'Veggies', icon: '🥦' },
    { key: 'fat', label: 'Fats', icon: '🥑' },
    { key: 'sauce', label: 'Sauce', icon: '🫕' },
  ];

  const selectModule = (category: ModuleCategory, module: NutritionModule) => {
    updateMealSelection({ [category]: module });
  };

  const getSelectedModule = (category: ModuleCategory): NutritionModule | null => {
    return currentMeal[category];
  };

  const MacroBar = ({ current, target, label, color }: { current: number; target?: number; label: string; color: string }) => {
    const percentage = target ? Math.min((current / target) * 100, 100) : 0;
    return (
      <div className="space-y-1">
        <div className="flex justify-between text-sm">
          <span className="text-zinc-600 dark:text-zinc-400">{label}</span>
          <span className="font-medium text-zinc-900 dark:text-zinc-100">
            {current}{target ? ` / ${target}` : ''}g
          </span>
        </div>
        <div className="h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
          <div
            className={`h-full ${color} transition-all duration-300`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel - Module Selection */}
          <div className="lg:col-span-2 space-y-6">
            {/* Category Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map(cat => (
                <button
                  key={cat.key}
                  onClick={() => document.getElementById(`cat-${cat.key}`)?.scrollIntoView({ behavior: 'smooth' })}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                    getSelectedModule(cat.key)
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span className="font-medium">{cat.label}</span>
                  {getSelectedModule(cat.key) && (
                    <span className="w-2 h-2 bg-white rounded-full" />
                  )}
                </button>
              ))}
            </div>

            {/* Module Cards by Category */}
            {categories.map(cat => (
              <div key={cat.key} id={`cat-${cat.key}`} className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4 flex items-center gap-2">
                  <span className="text-2xl">{cat.icon}</span>
                  {cat.label}
                  {getSelectedModule(cat.key) && (
                    <span className="ml-auto text-sm text-emerald-600 font-normal">Selected</span>
                  )}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {getModulesByCategory(cat.key).map(module => (
                    <button
                      key={module.id}
                      onClick={() => selectModule(cat.key, module)}
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        getSelectedModule(cat.key)?.id === module.id
                          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20'
                          : 'border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{module.icon}</span>
                        <div>
                          <div className="font-medium text-zinc-900 dark:text-zinc-100">{module.name}</div>
                          <div className="text-sm text-zinc-500 mt-1">{module.description}</div>
                        </div>
                      </div>
                      <div className="mt-2 flex gap-3 text-sm text-zinc-600 dark:text-zinc-400">
                        <span>{module.nutrition.calories} cal</span>
                        <span>P: {module.nutrition.protein}g</span>
                        <span>C: {module.nutrition.carbs}g</span>
                        <span>F: {module.nutrition.fats}g</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={resetMeal}
                className="px-6 py-3 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-lg font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800"
              >
                Clear All
              </button>
              {onComplete && (
                <button
                  onClick={onComplete}
                  disabled={!currentMeal.protein || !currentMeal.carb}
                  className="flex-1 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Save Meal
                </button>
              )}
              <button
                onClick={() => router.push('/subscription')}
                disabled={!currentMeal.protein || !currentMeal.carb}
                className="px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-lg font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            </div>
          </div>

          {/* Right Panel - Nutrition Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-lg sticky top-4">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                Your Meal
              </h3>

              {/* Selected Modules */}
              <div className="space-y-3 mb-6">
                {categories.map(cat => {
                  const selected = getSelectedModule(cat.key);
                  return (
                    <div key={cat.key} className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-800">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{selected?.icon || cat.icon}</span>
                        <span className="text-sm text-zinc-600 dark:text-zinc-400">{cat.label}</span>
                      </div>
                      <span className="font-medium text-zinc-900 dark:text-zinc-100">
                        {selected?.name || '—'}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Macro Summary */}
              <div className="space-y-4">
                <div className="text-center pb-4 border-b border-zinc-100 dark:border-zinc-800">
                  <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                    {currentMacros.calories}
                  </div>
                  <div className="text-sm text-zinc-500">Total Calories</div>
                </div>

                <MacroBar
                  current={currentMacros.protein}
                  target={targetMacros?.protein}
                  label="Protein"
                  color="bg-blue-500"
                />
                <MacroBar
                  current={currentMacros.carbs}
                  target={targetMacros?.carbs}
                  label="Carbs"
                  color="bg-amber-500"
                />
                <MacroBar
                  current={currentMacros.fats}
                  target={targetMacros?.fats}
                  label="Fats"
                  color="bg-pink-500"
                />
              </div>

              {/* Target vs Actual */}
              {targetMacros && (
                <div className="mt-4 p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                  <div className="text-sm text-zinc-600 dark:text-zinc-400">
                    Daily Target: {targetMacros.calories} cal
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}