import React from 'react';
import MacroBar from './MacroBar';
import MealCard from './MealCard';

// Component to display the generated meal plan
const PlanDisplay = ({ profile, targets, meals, onBack, stepsAdjustment, onSwapMeal, swappingMeal }) => {
  // Calculate totals only if meals has data
  const totalCals = meals ? Object.values(meals).reduce((acc, meal) => acc + (meal.cals || 0), 0) : 0;
  const totalP    = meals ? Object.values(meals).reduce((acc, meal) => acc + (meal.p || 0), 0) : 0;
  const totalC    = meals ? Object.values(meals).reduce((acc, meal) => acc + (meal.c || 0), 0) : 0;
  const totalF    = meals ? Object.values(meals).reduce((acc, meal) => acc + (meal.f || 0), 0) : 0;

  return (
    <section id="plan-display">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-white">Your Plan</h2>
        <button onClick={onBack} className="text-sm text-amber-600 hover:text-white cursor-pointer">
          ← Back to Profile
        </button>
      </div>

      {/* Daily Targets */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-white mb-3">Daily Targets</h3>
        <div className="flex flex-wrap gap-2">
          <span className="bg-amber-800 text-amber-100 px-3 py-1 rounded-full text-sm">BMR: {targets.bmr} kcal</span>
          <span className="bg-indigo-800 text-indigo-100 px-3 py-1 rounded-full text-sm">Calories: {targets.calories} kcal</span>
          <span className="bg-green-800 text-green-100 px-3 py-1 rounded-full text-sm">Protein: {targets.protein} g</span>
          <span className="bg-pink-800 text-pink-100 px-3 py-1 rounded-full text-sm">Carbs: {targets.carbs} g</span>
          <span className="bg-yellow-800 text-yellow-100 px-3 py-1 rounded-full text-sm">Fat: {targets.fat} g</span>
        </div>
      </div>

      {/* Meal Plan */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-white mb-3">
          Plan for {new Date().toISOString().split('T')[0]}
        </h3>

        <div className="flex flex-wrap gap-2 mb-6">
          <span className="bg-amber-700 text-gray-100 px-3 py-1 rounded-full text-sm">
            {targets.goalName} calories
          </span>

          {profile.vegetarian && (
            <span className="bg-amber-700! text-gray-100 px-3 py-1 rounded-full text-sm">Vegetarian</span>
          )}

          {profile.jain && (
            <span className="bg-amber-700! text-gray-100 px-3 py-1 rounded-full text-sm">Jain</span>
          )}

          <span
            className={`px-3 py-1 rounded-full text-sm ${
              stepsAdjustment > 0 ? 'bg-green-800 text-green-100' : 'bg-amber-700 text-gray-100'
            }`}
          >
            Workout adjustment: {stepsAdjustment} kcal
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {meals &&
            Object.entries(meals).map(([mealType, details]) => (
              <MealCard
                key={mealType}
                mealType={mealType}
                details={details}
                onSwap={onSwapMeal}
                isSwapping={swappingMeal === mealType}
              />
            ))}

          {!meals && (
            <p className="text-white md:col-span-2 text-center">Generating your meal plan...</p>
          )}
        </div>
      </div>

      {/* Macro Bars */}
      {meals && (
        <div>
          <MacroBar label="Calories"   current={totalCals} target={targets.calories} colorClass="bg-pink-600" />
          <MacroBar label="Protein (g)" current={totalP}    target={targets.protein}  colorClass="bg-green-500" />
          <MacroBar label="Carbs (g)"   current={totalC}    target={targets.carbs}    colorClass="bg-blue-500" />
          <MacroBar label="Fat (g)"     current={totalF}    target={targets.fat}      colorClass="bg-yellow-500" />
        </div>
      )}
    </section>
  );
};

export default PlanDisplay;
