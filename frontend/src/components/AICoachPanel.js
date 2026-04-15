import React, { useState } from 'react';
import { ChevronDown, ChevronUp, AlertTriangle, Info, TrendingUp } from 'lucide-react';

const AICoachPanel = ({ analysis }) => {
  const [expanded, setExpanded] = useState(true);

  const defaultAnalysis = {
    alerts: [],
    suggestions: ['Add your first daily entry to start receiving AI coaching insights.'],
    weeklyStats: { avgCalories: 0, avgProtein: 0, workoutDays: 0, avgRoutine: 0 }
  };

  const data = analysis || defaultAnalysis;

  const getAlertIcon = (type) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Info className="w-4 h-4" />;
    }
  };

  const getAlertClass = (type) => {
    switch (type) {
      case 'critical':
        return 'alert-critical';
      case 'warning':
        return 'alert-warning';
      case 'info':
        return 'alert-info';
      case 'success':
        return 'alert-success';
      default:
        return 'alert-info';
    }
  };

  return (
    <div className="sticky top-6" data-testid="ai-coach-panel">
      <div className="ai-background rounded-sm overflow-hidden">
        <div className="bg-black/80 backdrop-blur-sm">
          {/* Header */}
          <div className="border-b border-white/10 p-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#007AFF' }} data-testid="ai-coach-title">
                  AI COACH
                </h2>
                <p className="text-xs text-zinc-400 mt-1">Real-time Intelligence</p>
              </div>
              <button
                onClick={() => setExpanded(!expanded)}
                className="text-white hover:text-zinc-400 transition-colors"
                data-testid="toggle-ai-panel"
              >
                {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Content */}
          {expanded && (
            <div className="p-6 space-y-6">
              {/* Alerts */}
              {data.alerts.length > 0 && (
                <div data-testid="ai-alerts-section">
                  <h3 className="metric-label mb-3">ALERTS</h3>
                  <div className="space-y-2">
                    {data.alerts.map((alert, index) => (
                      <div
                        key={`alert-${alert.type}-${index}`}
                        className={`alert-badge flex items-center gap-2 w-full ${getAlertClass(alert.type)}`}
                        data-testid={`ai-alert-${alert.type}-${index}`}
                      >
                        {getAlertIcon(alert.type)}
                        <span>{alert.message}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {data.alerts.length === 0 && (
                <div className="alert-success flex items-center gap-2" data-testid="ai-alert-all-clear">
                  <Info className="w-4 h-4" />
                  <span>ALL SYSTEMS OPTIMAL</span>
                </div>
              )}

              {/* Suggestions */}
              {data.suggestions.length > 0 && (
                <div data-testid="ai-suggestions-section">
                  <h3 className="metric-label mb-3">RECOMMENDATIONS</h3>
                  <div className="space-y-3">
                    {data.suggestions.map((suggestion, index) => (
                      <div
                        key={`suggestion-${index}`}
                        className="bg-[#141414] border border-white/10 rounded-sm p-4 text-sm text-zinc-300"
                        data-testid={`ai-suggestion-${index}`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="text-[#007AFF] mt-0.5">
                            <TrendingUp className="w-4 h-4" />
                          </div>
                          <p>{suggestion}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Stats */}
              <div data-testid="ai-quick-stats">
                <h3 className="metric-label mb-3">7-DAY TRENDS</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#141414] border border-white/10 rounded-sm p-3">
                    <div className="text-xs text-zinc-500 mb-1">AVG CALORIES</div>
                    <div className="text-2xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="trend-avg-calories">
                      {data.weeklyStats.avgCalories}
                    </div>
                  </div>
                  <div className="bg-[#141414] border border-white/10 rounded-sm p-3">
                    <div className="text-xs text-zinc-500 mb-1">AVG PROTEIN</div>
                    <div className="text-2xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="trend-avg-protein">
                      {data.weeklyStats.avgProtein}g
                    </div>
                  </div>
                  <div className="bg-[#141414] border border-white/10 rounded-sm p-3">
                    <div className="text-xs text-zinc-500 mb-1">WORKOUT DAYS</div>
                    <div className="text-2xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="trend-workout-days">
                      {data.weeklyStats.workoutDays}/7
                    </div>
                  </div>
                  <div className="bg-[#141414] border border-white/10 rounded-sm p-3">
                    <div className="text-xs text-zinc-500 mb-1">AVG ROUTINE</div>
                    <div className="text-2xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="trend-avg-routine">
                      {data.weeklyStats.avgRoutine}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AICoachPanel;
