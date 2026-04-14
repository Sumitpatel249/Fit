import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { getUserTargets, saveUserTargets } from '../utils/dataManager';

const TargetSettings = ({ onClose }) => {
  const [targets, setTargets] = useState({
    calories: '',
    protein: '',
    sleepHours: '',
    hydrationLiters: ''
  });

  useEffect(() => {
    const savedTargets = getUserTargets();
    if (savedTargets) {
      setTargets(savedTargets);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTargets(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveUserTargets(targets);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" data-testid="target-settings-modal">
      <div className="bg-[#141414] border border-white/10 rounded-sm w-full max-w-xl">
        {/* Header */}
        <div className="border-b border-white/10 p-6 flex justify-between items-center">
          <h2 className="text-3xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="target-settings-title">
            TARGET SETTINGS
          </h2>
          <button onClick={onClose} className="text-zinc-400 hover:text-white transition-colors" data-testid="close-target-settings">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="metric-label block mb-2">DAILY CALORIES (kcal)</label>
              <input
                type="number"
                name="calories"
                value={targets.calories}
                onChange={handleChange}
                className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                required
                data-testid="target-calories-input"
              />
            </div>
            <div>
              <label className="metric-label block mb-2">DAILY PROTEIN (g)</label>
              <input
                type="number"
                name="protein"
                value={targets.protein}
                onChange={handleChange}
                className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                required
                data-testid="target-protein-input"
              />
            </div>
            <div>
              <label className="metric-label block mb-2">SLEEP HOURS</label>
              <input
                type="number"
                step="0.5"
                name="sleepHours"
                value={targets.sleepHours}
                onChange={handleChange}
                className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                required
                data-testid="target-sleep-input"
              />
            </div>
            <div>
              <label className="metric-label block mb-2">HYDRATION (liters)</label>
              <input
                type="number"
                step="0.1"
                name="hydrationLiters"
                value={targets.hydrationLiters}
                onChange={handleChange}
                className="w-full bg-[#0A0A0A] border border-white/20 rounded-sm px-4 py-3 text-white focus:border-white/50 focus:outline-none transition-colors"
                required
                data-testid="target-hydration-input"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="submit" className="btn-primary flex-1" data-testid="save-targets-button">
              SAVE TARGETS
            </button>
            <button type="button" onClick={onClose} className="btn-secondary flex-1" data-testid="cancel-targets-button">
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TargetSettings;