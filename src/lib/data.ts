// filepath: src/lib/data.ts
import { NutritionModule, ModuleCategory, MacroTargets, UserProfile } from './types';

export const proteins: NutritionModule[] = [
  { id: 'p1', name: 'Grilled Chicken', category: 'protein', description: 'Lean grilled chicken breast', nutrition: { calories: 165, protein: 31, carbs: 0, fats: 3.6, fiber: 0 }, allergens: [], icon: '🍗' },
  { id: 'p2', name: 'Tempeh', category: 'protein', description: 'Fermented soy protein', nutrition: { calories: 192, protein: 20, carbs: 9, fats: 11, fiber: 0 }, allergens: ['soy'], icon: '🫘' },
  { id: 'p3', name: 'Salmon', category: 'protein', description: 'Wild-caught Atlantic salmon', nutrition: { calories: 208, protein: 20, carbs: 0, fats: 13, fiber: 0 }, allergens: ['fish'], icon: '🐟' },
  { id: 'p4', name: 'Lean Beef', category: 'protein', description: 'Grass-fed lean ground beef', nutrition: { calories: 250, protein: 26, carbs: 0, fats: 15, fiber: 0 }, allergens: [], icon: '🥩' },
  { id: 'p5', name: 'Tofu', category: 'protein', description: 'Firm silken tofu', nutrition: { calories: 144, protein: 17, carbs: 3, fats: 8, fiber: 2 }, allergens: ['soy'], icon: '🧈' },
];

export const carbs: NutritionModule[] = [
  { id: 'c1', name: 'Quinoa', category: 'carb', description: 'Organic tri-color quinoa', nutrition: { calories: 222, protein: 8, carbs: 39, fats: 4, fiber: 5 }, allergens: [], icon: '🌾' },
  { id: 'c2', name: 'Brown Rice', category: 'carb', description: 'Whole grain brown rice', nutrition: { calories: 216, protein: 5, carbs: 45, fats: 2, fiber: 4 }, allergens: [], icon: '🍚' },
  { id: 'c3', name: 'Sweet Potato', category: 'carb', description: 'Roasted sweet potato', nutrition: { calories: 180, protein: 4, carbs: 41, fats: 0, fiber: 6 }, allergens: [], icon: '🍠' },
  { id: 'c4', name: 'Cauliflower Rice', category: 'carb', description: 'Low-carb cauliflower rice', nutrition: { calories: 40, protein: 3, carbs: 8, fats: 0, fiber: 4 }, allergens: [], icon: '🥬' },
];

export const veggies: NutritionModule[] = [
  { id: 'v1', name: 'Roasted Broccoli', category: 'veggie', description: 'Crispy roasted broccoli', nutrition: { calories: 55, protein: 4, carbs: 11, fats: 0, fiber: 5 }, allergens: [], icon: '🥦' },
  { id: 'v2', name: 'Sautéed Spinach', category: 'veggie', description: 'Garlic sautéed spinach', nutrition: { calories: 23, protein: 3, carbs: 4, fats: 0, fiber: 2 }, allergens: [], icon: '🥬' },
  { id: 'v3', name: 'Asparagus', category: 'veggie', description: 'Grilled asparagus spears', nutrition: { calories: 20, protein: 2, carbs: 4, fats: 0, fiber: 2 }, allergens: [], icon: '🌿' },
  { id: 'v4', name: 'Mixed Greens', category: 'veggie', description: 'Fresh spring mix greens', nutrition: { calories: 15, protein: 1, carbs: 3, fats: 0, fiber: 2 }, allergens: [], icon: '🥗' },
];

export const fats: NutritionModule[] = [
  { id: 'f1', name: 'Avocado', category: 'fat', description: 'Fresh sliced avocado', nutrition: { calories: 160, protein: 2, carbs: 9, fats: 15, fiber: 7 }, allergens: [], icon: '🥑' },
  { id: 'f2', name: 'Seeds/Nuts', category: 'fat', description: 'Mixed pumpkin and sunflower seeds', nutrition: { calories: 170, protein: 6, carbs: 7, fats: 15, fiber: 2 }, allergens: ['nuts'], icon: '🥜' },
  { id: 'f3', name: 'Olives', category: 'fat', description: 'Kalamata olives', nutrition: { calories: 115, protein: 1, carbs: 6, fats: 11, fiber: 3 }, allergens: [], icon: '🫒' },
];

export const sauces: NutritionModule[] = [
  { id: 's1', name: 'Pesto', category: 'sauce', description: 'Fresh basil pesto', nutrition: { calories: 120, protein: 3, carbs: 4, fats: 11, fiber: 1 }, allergens: ['nuts', 'dairy'], icon: '🫒' },
  { id: 's2', name: 'Miso-Ginger', category: 'sauce', description: 'Japanese miso ginger glaze', nutrition: { calories: 45, protein: 2, carbs: 8, fats: 1, fiber: 0 }, allergens: ['soy'], icon: '🍵' },
  { id: 's3', name: 'Tahini-Lemon', category: 'sauce', description: 'Creamy tahini lemon dressing', nutrition: { calories: 90, protein: 3, carbs: 5, fats: 7, fiber: 1 }, allergens: ['sesame'], icon: '🍋' },
  { id: 's4', name: 'Spicy Peanut', category: 'sauce', description: 'Thai spicy peanut sauce', nutrition: { calories: 100, protein: 4, carbs: 6, fats: 7, fiber: 1 }, allergens: ['peanuts'], icon: '🥜' },
];

export const allModules: Record<ModuleCategory, NutritionModule[]> = {
  protein: proteins,
  carb: carbs,
  veggie: veggies,
  fat: fats,
  sauce: sauces,
};

export function calculateMacros(profile: UserProfile): MacroTargets {
  const { weight, activityLevel, goalType } = profile;
  
  // Base calorie calculation using Mifflin-St Jeor
  let baseCalories = weight * 10;
  
  // Activity multiplier
  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };
  
  baseCalories *= activityMultipliers[activityLevel];
  
  // Goal adjustment
  const goalAdjustments = {
    weight_loss: 0.8,
    maintenance: 1.0,
    muscle_gain: 1.15,
    bulk: 1.25,
  };
  
  const targetCalories = Math.round(baseCalories * goalAdjustments[goalType]);
  
  // Macro split based on goal
  let proteinRatio, carbRatio, fatRatio;
  
  switch (goalType) {
    case 'weight_loss':
      proteinRatio = 0.40; carbRatio = 0.30; fatRatio = 0.30;
      break;
    case 'muscle_gain':
      proteinRatio = 0.35; carbRatio = 0.40; fatRatio = 0.25;
      break;
    case 'bulk':
      proteinRatio = 0.25; carbRatio = 0.50; fatRatio = 0.25;
      break;
    default:
      proteinRatio = 0.30; carbRatio = 0.40; fatRatio = 0.30;
  }
  
  return {
    calories: targetCalories,
    protein: Math.round((targetCalories * proteinRatio) / 4),
    carbs: Math.round((targetCalories * carbRatio) / 4),
    fats: Math.round((targetCalories * fatRatio) / 9),
  };
}

export function getModulesByCategory(category: ModuleCategory): NutritionModule[] {
  return allModules[category] || [];
}