import React from 'react';
import Spinner from './Spinner'; // Simple path

// Component for the user profile input form
const ProfileForm = ({ profile, setProfile, onGenerate, isGenerating, error }) => {
    
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        // Ensure numeric inputs are stored as numbers
        const val = (type === 'number' && value !== '') ? parseFloat(value) : (type === 'checkbox' ? checked : value);
        setProfile(prev => ({
            ...prev,
            [name]: val
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onGenerate();
    };

    return (
        <section id="profile-form"> {/* <-- ID for header link */}
            <h2 className="text-3xl font-bold mb-6 text-orange-600">Your Profile</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Row 1: Name, Sex, Age */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-orange-700 mb-2">Name</label>
                        <input type="text" name="name" id="name" value={profile.name} onChange={handleChange} className="w-full px-3 py-2 bg-amber-800! text-white border border-amber-700! rounded-md shadow-sm focus:outline-none focus:ring-amber-500! focus:border-amber-500!"
                        />
                    </div>
                    <div>
                        <label htmlFor="sex" className="block text-sm font-medium text-orange-700 mb-2">Sex</label>
                        <select id="sex" name="sex" value={profile.sex} onChange={handleChange} className="w-full px-3 py- bg-amber-800! text-white border border-amber-700! rounded-md shadow-sm focus:outline-none focus:ring-amber-500! focus:border-amber-500!">
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="age" className="block text-sm font-medium text-orange-700 mb-2">Age</label>
                        <input type="number" name="age" id="age" value={profile.age} onChange={handleChange} className="w-full px-3 py-2  bg-amber-800! text-white border border-amber-700! rounded-md shadow-sm focus:outline-none focus:ring-amber-500! focus:border-amber-500!" />
                    </div>
                </div>

                {/* Row 2: Height, Weight, Activity */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label htmlFor="height" className="block text-sm font-medium text-orange-700 mb-2">Height (cm)</label>
                        <input type="number" name="height" id="height" value={profile.height} onChange={handleChange} className="w-full px-3 py-2  bg-amber-800! text-white border border-amber-700! rounded-md shadow-sm focus:outline-none focus:ring-amber-500! focus:border-amber-500!" />
                    </div>
                    <div>
                        <label htmlFor="weight" className="block text-sm font-medium text-orange-700 mb-2">Weight (kg)</label>
                        <input type="number" name="weight" id="weight" value={profile.weight} onChange={handleChange} className="w-full px-3 py-2  bg-amber-800! text-white border border-amber-700! rounded-md shadow-sm focus:outline-none focus:ring-amber-500! focus:border-amber-500!" />
                    </div>
                    <div>
                        <label htmlFor="activity" className="block text-sm font-medium text-orange-700 mb-2">Base Activity</label>
                        <select id="activity" name="activity" value={profile.activity} onChange={handleChange} className="w-full px-3 py-2  bg-amber-800! text-white border border-amber-700! rounded-md shadow-sm focus:outline-none focus:ring-amber-500! focus:border-amber-500!" title="Your general daily activity level, not including workouts.">
                            <option value="1.2">Sedentary (Office job)</option>
                            <option value="1.375">Light (Walks, etc.)</option>
                            <option value="1.55">Moderate (Active job)</option>
                            <option value="1.725">Active (Physical job)</option>
                        </select>
                    </div>
                </div>

                {/* Row 3: Goal, Vegetarian, Jain */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label htmlFor="goal" className="block text-sm font-medium text-orange-700 mb-2">Goal</label>
                        <select id="goal" name="goal" value={profile.goal} onChange={handleChange} className="w-full px-3 py-2  bg-amber-800! text-white border border-amber-700! rounded-md shadow-sm focus:outline-none focus:ring-amber-500! focus:border-amber-500!">
                            <option value="maintain">Maintain</option>
                            <option value="lose">Weight Loss</option>
                            <option value="gain">Muscle Gain</option>
                        </select>
                    </div>
                    <div className="md:col-span-2 flex items-end space-x-6">
                        <div className="flex items-center">
                            <input id="vegetarian" name="vegetarian" type="checkbox" checked={profile.vegetarian} onChange={handleChange} className="h-4 w-4 text-amber-600! focus:ring-amber-500! border-amber-600! rounded bg-amber-800!" />
                            <label htmlFor="vegetarian" className="ml-2 block text-sm text-orange-700">Vegetarian</label>
                        </div>
                        <div className="flex items-center">
                            <input id="jain" name="jain" type="checkbox" checked={profile.jain} onChange={handleChange} className="h-4 w-4 text-amber-600! focus:ring-amber-500! border-amber-600! rounded bg-amber-800!" />
                            <label htmlFor="jain" className="ml-2 block text-sm text-orange-700">Jain</label>
                        </div>
                    </div>
                </div>

                {/* Row 4: NEW Training Type & Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="trainingType" className="block text-sm font-medium text-orange-700 mb-2">Today's Training Type</label>
                        <select id="trainingType" name="trainingType" value={profile.trainingType} onChange={handleChange} className="w-full px-3 py-2  bg-amber-800! text-white border border-amber-700! rounded-md shadow-sm focus:outline-none focus:ring-amber-500! focus:border-amber-500!">
                            <option value="None">None</option>
                            <option value="Weightlifting">Weightlifting</option>
                            <option value="Cardio">Cardio</option>
                            <option value="Crossfit">Crossfit</option>
                            <option value="Steps">Steps (as main exercise)</option>
                            <option value="Sport">Sport (e.g., Football)</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="trainingTime" className="block text-sm font-medium text-orange-700 mb-2">Training Time (minutes)</label>
                        <input type="number" name="trainingTime" id="trainingTime" value={profile.trainingTime} onChange={handleChange} className="w-full px-3 py-2  bg-amber-800! text-white border border-amber-700! rounded-md shadow-sm focus:outline-none focus:ring-amber-500! focus:border-amber-500!" />
                    </div>
                </div>

                {/* Row 5: Allergies */}
                <div>
                    <label htmlFor="allergies" className="block text-sm font-medium text-orange-700 mb-2">Allergies/Avoid (comma separated)</label>
                    <input type="text" name="allergies" id="allergies" value={profile.allergies} onChange={handleChange} placeholder="e.g., peanut, gluten" className="w-full px-3 py-2  bg-amber-800! text-white border border-amber-700! rounded-md shadow-sm focus:outline-none focus:ring-amber-500! focus:border-amber-500!" />
                </div>

                {/* Row 6: Buttons & Error */}
                <div className="flex flex-col">
                    <div className="flex space-x-4">
                        <button 
                            type="submit" 
                            className="flex justify-center items-center px-6 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 hover:cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
                            disabled={isGenerating}
                        >
                            {isGenerating ? <><Spinner /> <span className="ml-2">Generating...</span></> : 'Save & Generate Plan'}
                        </button>
                        <button type="reset" className="bg-green-600 flex justify-center items-center px-6 py-2  text-base font-medium rounded-md shadow-sm text-white hover:bg-green-700 hover:cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
                            Reset
                        </button>
                    </div>
                    {error && (
                        <p className="text-red-400 text-sm mt-4">{error}</p>
                    )}
                </div>
            </form>
        </section>
    );
};

export default ProfileForm;