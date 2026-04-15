import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const WeeklyReport = ({ report }) => {
  const defaultReport = {
    avgCalories: 0,
    avgProtein: 0,
    avgRoutine: 0,
    workoutDays: 0,
    calorieBalance: 0,
    classification: 'No Data',
    progressPrediction: null,
    plateauDetected: false,
    plateauSuggestions: [],
    calorieTrend: 0,
    proteinTrend: 0
  };

  const data = report || defaultReport;

  const getClassificationColor = (classification) => {
    switch (classification) {
      case 'Excellent':
        return '#30D158';
      case 'Good':
        return '#FF9F0A';
      case 'Needs Improvement':
        return '#FF3B30';
      default:
        return '#FFFFFF';
    }
  };

  const getTrendIcon = (trend) => {
    if (trend > 0) return <TrendingUp className="w-4 h-4 text-[#30D158]" />;
    if (trend < 0) return <TrendingDown className="w-4 h-4 text-[#FF3B30]" />;
    return <Minus className="w-4 h-4 text-zinc-500" />;
  };

  return (
    <div data-testid="weekly-report-section">
      <h2 className="text-2xl font-black mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="weekly-report-title">
        WEEKLY PERFORMANCE REPORT
      </h2>

      <div className="space-y-6">
        {/* Classification */}
        <div className="stat-card" data-testid="weekly-classification-card">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="metric-label mb-2">OVERALL RATING</div>
              <div
                className="text-4xl font-black"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  color: getClassificationColor(data.classification)
                }}
                data-testid="weekly-classification"
              >
                {data.classification}
              </div>
            </div>
            <div className="text-right">
              <div className="metric-label mb-2">ROUTINE SCORE</div>
              <div className="text-3xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="weekly-routine-score">
                {data.avgRoutine}%
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="stat-card" data-testid="weekly-avg-calories-card">
            <div className="metric-label mb-2">AVG CALORIES</div>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="weekly-avg-calories">
                {data.avgCalories}
              </span>
              {getTrendIcon(data.calorieTrend)}
            </div>
            <div className="text-xs text-zinc-500 mt-1">kcal/day</div>
          </div>

          <div className="stat-card" data-testid="weekly-avg-protein-card">
            <div className="metric-label mb-2">AVG PROTEIN</div>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="weekly-avg-protein">
                {data.avgProtein}
              </span>
              {getTrendIcon(data.proteinTrend)}
            </div>
            <div className="text-xs text-zinc-500 mt-1">grams/day</div>
          </div>

          <div className="stat-card" data-testid="weekly-workout-days-card">
            <div className="metric-label mb-2">WORKOUT DAYS</div>
            <div className="text-3xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="weekly-workout-days">
              {data.workoutDays}/7
            </div>
            <div className="text-xs text-zinc-500 mt-1">sessions</div>
          </div>

          <div className="stat-card" data-testid="weekly-calorie-balance-card">
            <div className="metric-label mb-2">CALORIE BALANCE</div>
            <div
              className="text-3xl font-black"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                color: data.calorieBalance < 0 ? '#007AFF' : '#FF3B30'
              }}
              data-testid="weekly-calorie-balance"
            >
              {data.calorieBalance > 0 ? '+' : ''}{data.calorieBalance}
            </div>
            <div className="text-xs text-zinc-500 mt-1">kcal/day</div>
          </div>
        </div>

        {/* Progress Prediction */}
        {data.progressPrediction && (
          <div className="stat-card" data-testid="progress-prediction-card">
            <div className="metric-label mb-3">PROGRESS ESTIMATION</div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-zinc-400">Weekly Fat Loss</span>
                <span className="text-xl font-bold" style={{ color: '#007AFF' }} data-testid="weekly-fat-loss">
                  {data.progressPrediction.weeklyFatLoss} kg/week
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-zinc-400">Est. Visible Changes</span>
                <span className="text-xl font-bold" style={{ color: '#007AFF' }} data-testid="visible-changes-timeline">
                  {data.progressPrediction.timelineToVisible}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Plateau Detection */}
        {data.plateauDetected && (
          <div className="bg-[#141414] border border-[#FF9F0A] rounded-sm p-4" data-testid="plateau-warning">
            <div className="flex items-start gap-3">
              <div className="text-[#FF9F0A] mt-1">
                <TrendingDown className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-[#FF9F0A] mb-2">PLATEAU DETECTED</div>
                <ul className="text-sm text-zinc-300 space-y-1">
                  {data.plateauSuggestions.map((suggestion, index) => (
                    <li key={`plateau-${index}`} data-testid={`plateau-suggestion-${index}`}>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeeklyReport;
