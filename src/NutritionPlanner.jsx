import React, { useState } from 'react';
import ProfileForm from './ProfileForm';
import PlanDisplay from './PlanDisplay';
import { callGeminiJsonApi, mealSchema, fullPlanSchema } from './geminiApi';

function NutritionPlanner() {
  const [view, setView] = useState('profile'); // 'profile' or 'plan'
  const [profile, setProfile] = useState({
    name: 'You',
    sex: 'Male',
    age: 24,
    height: 175,
    weight: 70,
    activity: 1.375, // Light
    goal: 'maintain',
    vegetarian: true,
    jain: false,
    allergies: '',
    trainingType: 'None',
    trainingTime: 0
  });
  const [targets, setTargets] = useState({});
  const [meals, setMeals] = useState(null);
  const [stepsAdjustment, setStepsAdjustment] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [swappingMeal, setSwappingMeal] = useState(null);
  const [error, setError] = useState(null);

  // This is where all the calculation and AI logic happens
  const handleGeneratePlan = async () => {
    setIsGenerating(true);
    setError(null);
    setMeals(null);

    // 1) BMR (Mifflin–St Jeor)
    let bmr;
    const { weight, height, age, sex } = profile;
    if (weight <= 0 || height <= 0 || age <= 0) {
      setError('Please enter valid weight, height, and age.');
      setIsGenerating(false);
      return;
    }
    if (sex === 'Male') {
      bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
      bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }
    bmr = Math.round(bmr);

    // 2) TDEE
    const tdee = Math.round(bmr * profile.activity);

    // 3) Workout calories
    let workoutCals = 0;
    const trainingTime = profile.trainingTime || 0;
    if (profile.trainingType === 'Weightlifting') workoutCals = trainingTime * 3;
    else if (profile.trainingType === 'Cardio') workoutCals = trainingTime * 6;
    else if (profile.trainingType === 'Crossfit' || profile.trainingType === 'Sport') workoutCals = trainingTime * 8;
    else if (profile.trainingType === 'Steps') workoutCals = trainingTime * 2;
    workoutCals = Math.round(workoutCals);
    setStepsAdjustment(workoutCals);

    // 4) Goal adjustment
    let goalName = 'Maintenance';
    let targetCalories = tdee + workoutCals;
    if (profile.goal === 'lose') {
      targetCalories -= 400;
      goalName = 'Weight Loss';
    } else if (profile.goal === 'gain') {
      targetCalories += 400;
      goalName = 'Muscle Gain';
    }

    // 5) Macros
    let targetProtein;
    if (profile.goal === 'gain' || profile.goal === 'lose') targetProtein = Math.round(weight * 2.0);
    else targetProtein = Math.round(weight * 1.4);

    const targetFat = Math.round(weight * 0.8);
    const proteinCals = targetProtein * 4;
    const fatCals = targetFat * 9;
    const carbCals = targetCalories - proteinCals - fatCals;
    const targetCarbs = Math.round(carbCals / 4);

    const newTargets = {
      bmr,
      targetCalories,
      targetProtein,
      targetCarbs,
      targetFat,
      goalName,
      calories: targetCalories,
      protein: targetProtein,
      carbs: targetCarbs,
      fat: targetFat
    };
    setTargets(newTargets);

    // 6) Call AI for Meal Plan
    const dietaryPrefs = [
      (profile.vegetarian ? 'Vegetarian' : ''),
      (profile.jain ? 'Jain' : ''),
      (profile.allergies ? `Allergic to ${profile.allergies}` : '')
    ].filter(Boolean).join(', ');

    // --- UPDATED FOR INDIAN MEALS ---
    const systemPrompt = `
You are an expert nutritionist specializing in Indian cuisine.
Your task is to generate a complete, balanced meal plan (breakfast, lunch, dinner, snack)
based on a user's specific macro targets and dietary preferences.
You MUST respond only with a valid JSON object matching the provided schema.
Do not include any text, markdown, or explanations before or after the JSON object.
`.trim();

    const userPrompt = `
Generate a full-day Indian cuisine meal plan (e.g., poha, rajma chawal, dal, roti, paneer, etc.)
for the following targets: ${newTargets.calories} kcal, ${newTargets.protein}g Protein,
${newTargets.carbs}g Carbs, ${newTargets.fat}g Fat.
Dietary Preferences: ${dietaryPrefs || 'None'}.
For each meal (breakfast, lunch, dinner, snack), provide a name, cals (calories), p (protein), c (carbs), f (fat),
and a brief 'micros' string (e.g., 'Rich in Iron & Vitamin C').
Ensure the total macros of all meals add up approximately to the targets.
`.trim();
    // --- END OF UPDATE ---

    const payload = {
      contents: [{ parts: [{ text: userPrompt }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: fullPlanSchema
      }
    };

    try {
      const plan = await callGeminiJsonApi(payload);
      setMeals(plan);
      setView('plan');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  // --- New Function: Handle Meal Swap ---
  const handleSwapMeal = async (mealType, originalMeal) => {
    setSwappingMeal(mealType);

    const dietaryPrefs = [
      (profile.vegetarian ? 'Vegetarian' : ''),
      (profile.jain ? 'Jain' : ''),
      (profile.allergies ? `Allergic to ${profile.allergies}` : '')
    ].filter(Boolean).join(', ');

    // --- UPDATED FOR INDIAN MEALS ---
    const systemPrompt = `
You are an expert nutritionist specializing in Indian cuisine.
Your task is to generate a single replacement meal.
You MUST respond only with a valid JSON object matching the provided schema for one meal.
Do not include any text, markdown, or explanations before or after the JSON object.
`.trim();

    const userPrompt = `
Generate a new, unique Indian cuisine ${mealType} to replace "${originalMeal.name}".
The new meal should have similar macros to the original: approximately ${originalMeal.cals} kcal,
${originalMeal.p}g Protein, ${originalMeal.c}g Carbs, and ${originalMeal.f}g Fat.
Dietary Preferences: ${dietaryPrefs || 'None'}.
Provide a name, cals, p, c, f, and a 'micros' string (e.g., 'Rich in Zinc').
`.trim();
    // --- END OF UPDATE ---

    const payload = {
      contents: [{ parts: [{ text: userPrompt }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: mealSchema
      }
    };

    try {
      const newMeal = await callGeminiJsonApi(payload);
      setMeals(prev => ({ ...prev, [mealType]: newMeal }));
    } catch (err) {
      console.error(`Failed to swap ${mealType}:`, err);
    } finally {
      setSwappingMeal(null);
    }
  };

  const handleReset = () => {
    setView('profile');
    setError(null);
  };

  return (
    <div className="bg-orange-300 p-8 rounded-lg shadow-lg min-h-[600px]">
      {view === 'profile' ? (
        <ProfileForm
          profile={profile}
          setProfile={setProfile}
          onGenerate={handleGeneratePlan}
          isGenerating={isGenerating}
          error={error}
        />
      ) : (
        <PlanDisplay
          profile={profile}
          targets={targets}
          meals={meals}
          onBack={handleReset}
          stepsAdjustment={stepsAdjustment}
          onSwapMeal={handleSwapMeal}
          swappingMeal={swappingMeal}
        />
      )}
    </div>
  );
}

export default NutritionPlanner;
