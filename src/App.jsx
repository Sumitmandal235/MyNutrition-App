import React from 'react';
import NutritionPlanner from './NutritionPlanner'; // Simple path
import AiQa from './AiQa'; // Simple path
import HideOnScrollHeader from "./components/HideOnScrollHeader.jsx"; // <-- ADD THIS at top


// This is the component Vite runs.
function App() {
    // This handler scrolls to the profile form
    const handleTrackGoalsClick = (e) => {
        e.preventDefault();
        document.getElementById('profile-form')?.scrollIntoView({ behavior: 'smooth' });
    };
    const handleTrackGoalsClickagain = (e) => {
        e.preventDefault();
        document.getElementById('ai-qa')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        // These classNames are from Tailwind
        <div className= 'bg-green-600 text-gray-200 min-h-screen antialiased font-sans'>
            
            {/* Header */}
            <HideOnScrollHeader>
            <header>
                <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
                <h1 className="text-2xl font-bold text-orange-700">
                    Personalized Nutrition AI
                </h1>
                    <div className="max-w-3xl  flex items-center gap-10 px-6 py-4">
                    <a
                        href="#profile-form"
                        onClick={handleTrackGoalsClick}
                        className="px-4 py-2 bg-amber-600 text-gray-200! visited:text-gray-200! hover:text-gray-200! focus:text-gray-200! active:text-gray-200! no-underline rounded-md hover:bg-amber-700"
                        >
                        Track Goal
                    </a>
                    <a
                        href="#ai-qa"
                        onClick={handleTrackGoalsClickagain}
                        className="px-4 py-2 bg-amber-600 text-gray-200! visited:text-gray-200! hover:text-gray-200! focus:text-gray-200! active:text-gray-200! no-underline rounded-md hover:bg-amber-700"
                        >
                        Nutri AI
                    </a>
                    </div>
                </div>
            </header>
            </HideOnScrollHeader>


            {/* Main Content */}
            <main className="max-w-7xl mx-auto p-4 sm:px-6 lg:px-8 py-12">
                
                {/* Main Interactive Area */}
                <div className="grid grid-cols-1 lg:grid-cols-1 gap-12">
                    {/* Left Column: The new Planner */}
                    <NutritionPlanner />
                    
                    {/* Right Column: The AI Q&A */}
                    <AiQa />
                </div>
            </main>
        </div>
    );
}

export default App;