// filepath: src/lib/context.tsx
'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { UserState, UserProfile, MealSelection, Subscription, MacroTargets } from './types';
import { calculateMacros } from './data';

interface AppContextType {
  userState: UserState;
  setProfile: (profile: UserProfile) => void;
  updateMealSelection: (selection: Partial<MealSelection>) => void;
  setSubscription: (subscription: Subscription) => void;
  setOnboardingStep: (step: number) => void;
  resetMeal: () => void;
  getCurrentMealMacros: () => { calories: number; protein: number; carbs: number; fats: number };
}

const initialState: UserState = {
  profile: null,
  currentMeal: {
    protein: null,
    carb: null,
    veggie: null,
    fat: null,
    sauce: null,
  },
  subscription: null,
  onboardingStep: 0,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [userState, setUserState] = useState<UserState>(initialState);

  const setProfile = useCallback((profile: UserProfile) => {
    const targetMacros = calculateMacros(profile);
    setUserState(prev => ({
      ...prev,
      profile: { ...profile, targetMacros },
    }));
  }, []);

  const updateMealSelection = useCallback((selection: Partial<MealSelection>) => {
    setUserState(prev => ({
      ...prev,
      currentMeal: { ...prev.currentMeal, ...selection },
    }));
  }, []);

  const setSubscription = useCallback((subscription: Subscription) => {
    setUserState(prev => ({ ...prev, subscription }));
  }, []);

  const setOnboardingStep = useCallback((step: number) => {
    setUserState(prev => ({ ...prev, onboardingStep: step }));
  }, []);

  const resetMeal = useCallback(() => {
    setUserState(prev => ({
      ...prev,
      currentMeal: {
        protein: null,
        carb: null,
        veggie: null,
        fat: null,
        sauce: null,
      },
    }));
  }, []);

  const getCurrentMealMacros = useCallback(() => {
    const { currentMeal } = userState;
    const totals = { calories: 0, protein: 0, carbs: 0, fats: 0 };
    
    Object.values(currentMeal).forEach(module => {
      if (module) {
        totals.calories += module.nutrition.calories;
        totals.protein += module.nutrition.protein;
        totals.carbs += module.nutrition.carbs;
        totals.fats += module.nutrition.fats;
      }
    });
    
    return totals;
  }, [userState.currentMeal]);

  return (
    <AppContext.Provider
      value={{
        userState,
        setProfile,
        updateMealSelection,
        setSubscription,
        setOnboardingStep,
        resetMeal,
        getCurrentMealMacros,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}