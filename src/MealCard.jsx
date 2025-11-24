import React from 'react';
import Spinner from './Spinner'; // Simple path

// Component for a single Meal Card
const MealCard = ({ mealType, details, onSwap, isSwapping }) => {
    return (
        <div className="bg-amber-800 p-6 rounded-lg shadow-lg">
            <h4 className="text-xs font-semibold text-green-400 uppercase tracking-wider">{mealType.toUpperCase()}</h4>
            <h3 className="text-xl font-bold text-white my-2">{details.name || "Generating..."}</h3>
            <p className="text-amber-500 text-sm mb-2">
                Calories {details.cals || 0} &nbsp;•&nbsp; 
                P {details.p || 0}g &nbsp;•&nbsp; 
                C {details.c || 0}g &nbsp;•&nbsp; 
                F {details.f || 0}g
            </p>
            <p className="text-sm text-amber-400 mb-4 italic">{details.micros || ""}</p>
            <button 
                className="px-4 py-1.5 bg-green-600 text-gray-300 text-sm rounded-md hover:bg-green-700 flex items-center disabled:opacity-50"
                onClick={() => onSwap(mealType, details)}
                disabled={isSwapping}
            >
                {isSwapping ? <><Spinner className="w-4 h-4 mr-2" /> Swapping...</> : 'Swap'}
            </button>
        </div>
    );
};

export default MealCard;