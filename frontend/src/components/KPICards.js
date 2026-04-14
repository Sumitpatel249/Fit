import React from 'react';
import { getTodayEntry, getUserTargets } from '../utils/dataManager';
import { calculateRoutinePercentage } from '../utils/aiEngine';

const KPICards = () => {
  const todayEntry = getTodayEntry();
  const targets = getUserTargets();

  const todayCalories = todayEntry?.calories || 0;
  const todayProtein = todayEntry?.protein || 0;
  const todaySleep = todayEntry?.sleep || 0;
  const todayHydration = todayEntry?.hydration || 0;
  const routinePercent = todayEntry ? calculateRoutinePercentage(todayEntry, targets) : 0;

  const calorieProgress = targets.calories ? (todayCalories / targets.calories) * 100 : 0;
  const proteinProgress = targets.protein ? (todayProtein / targets.protein) * 100 : 0;
  const sleepProgress = targets.sleepHours ? (todaySleep / targets.sleepHours) * 100 : 0;
  const hydrationProgress = targets.hydrationLiters ? (todayHydration / targets.hydrationLiters) * 100 : 0;

  const stats = [
    {
      label: 'CALORIES TODAY',
      value: todayCalories,
      unit: 'KCAL',
      target: targets.calories,
      progress: calorieProgress,
      color: calorieProgress > 110 ? '#FF3B30' : calorieProgress < 90 ? '#007AFF' : '#30D158',
      testId: 'kpi-calories'
    },
    {
      label: 'PROTEIN TODAY',
      value: todayProtein,
      unit: 'G',
      target: targets.protein,
      progress: proteinProgress,
      color: proteinProgress < 80 ? '#FF3B30' : '#30D158',
      testId: 'kpi-protein'
    },
    {
      label: 'ROUTINE %',
      value: routinePercent,
      unit: '%',
      target: 100,
      progress: routinePercent,
      color: routinePercent >= 80 ? '#30D158' : routinePercent >= 60 ? '#FF9F0A' : '#FF3B30',
      testId: 'kpi-routine'
    },
    {
      label: 'SLEEP',
      value: todaySleep,
      unit: 'HRS',
      target: targets.sleepHours,
      progress: sleepProgress,
      color: sleepProgress < 70 ? '#FF9F0A' : '#30D158',
      testId: 'kpi-sleep'
    },
    {
      label: 'HYDRATION',
      value: todayHydration,
      unit: 'L',
      target: targets.hydrationLiters,
      progress: hydrationProgress,
      color: hydrationProgress < 70 ? '#FF9F0A' : '#30D158',
      testId: 'kpi-hydration'
    },
    {
      label: 'WORKOUTS',
      value: todayEntry?.workouts?.filter(w => w.completed).length || 0,
      unit: 'DONE',
      target: todayEntry?.workouts?.length || 0,
      progress: todayEntry?.workouts?.length ? (todayEntry.workouts.filter(w => w.completed).length / todayEntry.workouts.length) * 100 : 0,
      color: '#007AFF',
      testId: 'kpi-workouts'
    }
  ];

  return (
    <div>
      <h2 className="text-2xl font-black mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="kpi-section-title">
        TODAY'S PERFORMANCE
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card" data-testid={stat.testId}>
            <div className="metric-label mb-3">{stat.label}</div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="metric-value" style={{ color: stat.color }}>
                {stat.value}
              </span>
              <span className="text-zinc-500 text-lg font-bold">{stat.unit}</span>
            </div>
            {stat.target > 0 && (
              <div className="space-y-2">
                <div className="w-full bg-[#0A0A0A] h-1 rounded-full overflow-hidden">
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${Math.min(stat.progress, 100)}%`,
                      backgroundColor: stat.color
                    }}
                  />
                </div>
                <div className="text-xs text-zinc-500">
                  Target: {stat.target} {stat.unit}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default KPICards;