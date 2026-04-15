import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { addDailyEntry, getDailyEntry } from '../utils/dataManager';

const DailyEntryForm = ({ onClose, editDate = null }) => {
  const today = new Date().toISOString().split('T')[0];
  const [formData, setFormData] = useState({
    date: editDate || today,
    calories: '',
    protein: '',
    carbs: '',
    fats: '',
    sleep: '',
    hydration: '',
    workouts: []
  });

  const [newWorkout, setNewWorkout] = useState('');

  useEffect(() => {
    if (editDate) {
      const entry = getDailyEntry(editDate);
      if (entry) {
        setFormData(entry);
      }
    }
  }, [editDate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addWorkout = () => {
    if (newWorkout.trim()) {
      setFormData(prev => ({
        ...prev,
        workouts: [...prev.workouts, { name: newWorkout, completed: true }]
      }));
      setNewWorkout('');
    }
  };

  const removeWorkout = (index) => {
    setFormData(prev => ({
      ...prev,
      workouts: prev.workouts.filter((_, i) => i !== index)
    }));
  };

  const toggleWorkout = (index) => {
    setFormData(prev => ({
      ...prev,
      workouts: prev.workouts.map((w, i) => 
        i === index ? { ...w, completed: !w.completed } : w
      )
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsedData = {
      ...formData,
      calories: Number(formData.calories) || 0,
      protein: Number(formData.protein) || 0,
      carbs: Number(formData.carbs) || 0,
      fats: Number(formData.fats) || 0,
      sleep: Number(formData.sleep) || 0,
      hydration: Number(formData.hydration) || 0,
    };
    addDailyEntry(parsedData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" data-testid="daily-entry-modal">
      <div className="bg-[#141414] border border-white/10 rounded-sm w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="border-b border-white/10 p-6 flex justify-between items-center">
          <h2 className="text-3xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="entry-form-title">
            DAILY ENTRY
          </h2>
          <button onClick={onClose} className="text-zinc-400 hover:text-white transition-colors" data-testid="close-entry-form">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Date */}
          <div>
            <label className="metric-label block mb-2" data-testid="date-label">Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
              required
              data-testid="date-input"
            />
          </div>

          {/* Nutrition */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="metric-label block mb-2" data-testid="calories-label">Calories (kcal)</label>
              <input
                type="number"
                name="calories"
                value={formData.calories}
                onChange={handleChange}
                className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                required
                data-testid="calories-input"
              />
            </div>
            <div>
              <label className="metric-label block mb-2" data-testid="protein-label">Protein (g)</label>
              <input
                type="number"
                name="protein"
                value={formData.protein}
                onChange={handleChange}
                className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                required
                data-testid="protein-input"
              />
            </div>
            <div>
              <label className="metric-label block mb-2" data-testid="carbs-label">Carbs (g)</label>
              <input
                type="number"
                name="carbs"
                value={formData.carbs}
                onChange={handleChange}
                className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                data-testid="carbs-input"
              />
            </div>
            <div>
              <label className="metric-label block mb-2" data-testid="fats-label">Fats (g)</label>
              <input
                type="number"
                name="fats"
                value={formData.fats}
                onChange={handleChange}
                className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                data-testid="fats-input"
              />
            </div>
          </div>

          {/* Recovery */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="metric-label block mb-2" data-testid="sleep-label">Sleep (hours)</label>
              <input
                type="number"
                step="0.5"
                name="sleep"
                value={formData.sleep}
                onChange={handleChange}
                className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                required
                data-testid="sleep-input"
              />
            </div>
            <div>
              <label className="metric-label block mb-2" data-testid="hydration-label">Hydration (liters)</label>
              <input
                type="number"
                step="0.1"
                name="hydration"
                value={formData.hydration}
                onChange={handleChange}
                className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                required
                data-testid="hydration-input"
              />
            </div>
          </div>

          {/* Workouts */}
          <div>
            <label className="metric-label block mb-2" data-testid="workouts-label">Workouts</label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newWorkout}
                onChange={(e) => setNewWorkout(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addWorkout())}
                placeholder="Add workout (e.g., Push Day, Cardio)"
                className="flex-1 bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                data-testid="workout-input"
              />
              <button
                type="button"
                onClick={addWorkout}
                className="btn-primary px-4"
                data-testid="add-workout-button"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2">
              {formData.workouts.map((workout, index) => (
                <div key={index} className="flex items-center justify-between bg-[#0A0A0A] border border-white/10 rounded-sm px-4 py-3" data-testid={`workout-item-${index}`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={workout.completed}
                      onChange={() => toggleWorkout(index)}
                      className="w-4 h-4"
                      data-testid={`workout-checkbox-${index}`}
                    />
                    <span className={workout.completed ? 'text-white' : 'text-zinc-500 line-through'}>
                      {workout.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeWorkout(index)}
                    className="text-[#FF3B30] hover:text-[#FF3B30]/80 transition-colors"
                    data-testid={`remove-workout-${index}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-3 pt-4">
            <button type="submit" className="btn-primary flex-1" data-testid="save-entry-button">
              SAVE ENTRY
            </button>
            <button type="button" onClick={onClose} className="btn-secondary flex-1" data-testid="cancel-entry-button">
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DailyEntryForm;