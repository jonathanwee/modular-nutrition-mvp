// filepath: src/lib/types.ts

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  weight: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  dietaryRestrictions: DietaryRestriction[];
  goalType: GoalType;
  targetMacros: MacroTargets;
}

export type DietaryRestriction = 'gluten_free' | 'dairy_free' | 'vegan' | 'vegetarian' | 'keto' | 'paleo' | 'nut_free';

export type GoalType = 'weight_loss' | 'maintenance' | 'muscle_gain' | 'bulk';

export interface MacroTargets {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface NutritionModule {
  id: string;
  name: string;
  category: ModuleCategory;
  description: string;
  nutrition: ModuleNutrition;
  allergens: string[];
  icon: string;
  image?: string;
}

export type ModuleCategory = 'protein' | 'carb' | 'veggie' | 'fat' | 'sauce';

export interface ModuleNutrition {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
}

export interface MealSelection {
  protein: NutritionModule | null;
  carb: NutritionModule | null;
  veggie: NutritionModule | null;
  fat: NutritionModule | null;
  sauce: NutritionModule | null;
}

export interface Subscription {
  id: string;
  userId: string;
  plan: SubscriptionPlan;
  frequency: 3 | 5 | 7;
  nextDeliveryDate: string;
  modules: MealSelection;
  status: 'active' | 'paused' | 'cancelled';
}

export type SubscriptionPlan = 'macro_match' | 'custom';

export interface UserState {
  profile: UserProfile | null;
  currentMeal: MealSelection;
  subscription: Subscription | null;
  onboardingStep: number;
}