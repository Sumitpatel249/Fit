import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { getFoodDatabase, addFoodToDatabase } from '../utils/dataManager';

const NutritionCalculator = ({ onClose }) => {
  const [selectedFood, setSelectedFood] = useState(null);
  const [grams, setGrams] = useState(100);
  const [showAddFood, setShowAddFood] = useState(false);
  const [newFood, setNewFood] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fats: '',
    servingSize: 100
  });

  const foodDatabase = getFoodDatabase();

  const calculateNutrition = () => {
    if (!selectedFood || !grams) return null;
    
    const multiplier = grams / selectedFood.servingSize;
    return {
      calories: Math.round(selectedFood.calories * multiplier),
      protein: Math.round(selectedFood.protein * multiplier),
      carbs: Math.round(selectedFood.carbs * multiplier),
      fats: Math.round(selectedFood.fats * multiplier)
    };
  };

  const nutrition = calculateNutrition();

  const handleAddFood = (e) => {
    e.preventDefault();
    addFoodToDatabase(newFood);
    setNewFood({
      name: '',
      calories: '',
      protein: '',
      carbs: '',
      fats: '',
      servingSize: 100
    });
    setShowAddFood(false);
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" data-testid="nutrition-calculator-modal">
      <div className="bg-[#141414] border border-white/10 rounded-sm w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="border-b border-white/10 p-6 flex justify-between items-center">
          <h2 className="text-3xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="nutrition-calc-title">
            NUTRITION CALCULATOR
          </h2>
          <button onClick={onClose} className="text-zinc-400 hover:text-white transition-colors" data-testid="close-nutrition-calc">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Food Selection */}
          {!showAddFood && (
            <>
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="metric-label">SELECT FOOD</label>
                  <button
                    onClick={() => setShowAddFood(true)}
                    className="text-xs text-[#007AFF] hover:text-[#007AFF]/80 flex items-center gap-1"
                    data-testid="show-add-food-button"
                  >
                    <Plus className="w-3 h-3" />
                    ADD NEW FOOD
                  </button>
                </div>
                <select
                  value={selectedFood?.name || ''}
                  onChange={(e) => setSelectedFood(foodDatabase.find(f => f.name === e.target.value))}
                  className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                  data-testid="food-select"
                >
                  <option value="">Choose a food...</option>
                  {foodDatabase.map((food, index) => (
                    <option key={index} value={food.name}>{food.name}</option>
                  ))}
                </select>
              </div>

              {/* Grams Input */}
              {selectedFood && (
                <div>
                  <label className="metric-label block mb-3">AMOUNT (GRAMS)</label>
                  <input
                    type="number"
                    value={grams}
                    onChange={(e) => setGrams(Number(e.target.value))}
                    className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                    data-testid="grams-input"
                  />
                </div>
              )}

              {/* Results */}
              {nutrition && (
                <div className="bg-[#0A0A0A] border border-white/10 rounded-sm p-6" data-testid="nutrition-results">
                  <h3 className="metric-label mb-4">NUTRITION BREAKDOWN</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-zinc-500 text-xs mb-1">CALORIES</div>
                      <div className="text-3xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="calc-calories">
                        {nutrition.calories}
                      </div>
                    </div>
                    <div>
                      <div className="text-zinc-500 text-xs mb-1">PROTEIN</div>
                      <div className="text-3xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="calc-protein">
                        {nutrition.protein}g
                      </div>
                    </div>
                    <div>
                      <div className="text-zinc-500 text-xs mb-1">CARBS</div>
                      <div className="text-3xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="calc-carbs">
                        {nutrition.carbs}g
                      </div>
                    </div>
                    <div>
                      <div className="text-zinc-500 text-xs mb-1">FATS</div>
                      <div className="text-3xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="calc-fats">
                        {nutrition.fats}g
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* Add New Food Form */}
          {showAddFood && (
            <form onSubmit={handleAddFood} className="space-y-4">
              <div>
                <label className="metric-label block mb-2">FOOD NAME</label>
                <input
                  type="text"
                  value={newFood.name}
                  onChange={(e) => setNewFood({ ...newFood, name: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                  required
                  data-testid="new-food-name"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="metric-label block mb-2">CALORIES (per serving)</label>
                  <input
                    type="number"
                    value={newFood.calories}
                    onChange={(e) => setNewFood({ ...newFood, calories: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                    required
                    data-testid="new-food-calories"
                  />
                </div>
                <div>
                  <label className="metric-label block mb-2">PROTEIN (g)</label>
                  <input
                    type="number"
                    value={newFood.protein}
                    onChange={(e) => setNewFood({ ...newFood, protein: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                    required
                    data-testid="new-food-protein"
                  />
                </div>
                <div>
                  <label className="metric-label block mb-2">CARBS (g)</label>
                  <input
                    type="number"
                    value={newFood.carbs}
                    onChange={(e) => setNewFood({ ...newFood, carbs: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                    required
                    data-testid="new-food-carbs"
                  />
                </div>
                <div>
                  <label className="metric-label block mb-2">FATS (g)</label>
                  <input
                    type="number"
                    value={newFood.fats}
                    onChange={(e) => setNewFood({ ...newFood, fats: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                    required
                    data-testid="new-food-fats"
                  />
                </div>
                <div className="col-span-2">
                  <label className="metric-label block mb-2">SERVING SIZE (g)</label>
                  <input
                    type="number"
                    value={newFood.servingSize}
                    onChange={(e) => setNewFood({ ...newFood, servingSize: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                    required
                    data-testid="new-food-serving"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn-primary flex-1" data-testid="save-food-button">
                  ADD FOOD
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddFood(false)}
                  className="btn-secondary flex-1"
                  data-testid="cancel-add-food-button"
                >
                  CANCEL
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default NutritionCalculator;