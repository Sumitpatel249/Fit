import React, { useState, useEffect, useCallback } from 'react';
import { Plus } from 'lucide-react';
import DailyEntryForm from '../components/DailyEntryForm';
import KPICards from '../components/KPICards';
import AICoachPanel from '../components/AICoachPanel';
import WeeklyReport from '../components/WeeklyReport';
import NutritionCalculator from '../components/NutritionCalculator';
import TargetSettings from '../components/TargetSettings';
import { getDailyEntries, getTodayEntry, getUserTargets } from '../utils/dataManager';
import { analyzeUserData, generateWeeklyReport } from '../utils/aiEngine';

const Dashboard = () => {
  const [showEntryForm, setShowEntryForm] = useState(false);
  const [showNutritionCalc, setShowNutritionCalc] = useState(false);
  const [showTargetSettings, setShowTargetSettings] = useState(false);
  const [todayEntry, setTodayEntry] = useState(null);
  const [targets, setTargets] = useState(getUserTargets());
  const [analysis, setAnalysis] = useState(null);
  const [weeklyReport, setWeeklyReport] = useState(null);

  const refreshData = useCallback(() => {
    setTodayEntry(getTodayEntry());
    setTargets(getUserTargets());
    setAnalysis(analyzeUserData());
    setWeeklyReport(generateWeeklyReport());
  }, []);

  useEffect(() => {
    refreshData();
    // Show target settings if no custom targets were saved
    const savedTargets = localStorage.getItem('fitnessApp_userTargets');
    if (!savedTargets) {
      setShowTargetSettings(true);
    }
  }, [refreshData]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }} data-testid="dashboard-title">
                FITNESS INTELLIGENCE
              </h1>
              <p className="text-zinc-400 mt-1 text-sm" data-testid="dashboard-subtitle">
                Performance Tracking & AI Coaching System
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowTargetSettings(true)}
                className="btn-secondary text-xs md:text-sm px-3 md:px-4 py-2"
                data-testid="settings-button"
              >
                TARGETS
              </button>
              <button
                onClick={() => setShowNutritionCalc(true)}
                className="btn-secondary text-xs md:text-sm px-3 md:px-4 py-2"
                data-testid="nutrition-calc-button"
              >
                NUTRITION
              </button>
              <button
                onClick={() => setShowEntryForm(true)}
                className="btn-primary flex items-center gap-2 text-xs md:text-sm"
                data-testid="add-entry-button"
              >
                <Plus className="w-4 h-4" />
                ADD ENTRY
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Stats */}
          <div className="lg:col-span-2 space-y-6">
            <KPICards todayEntry={todayEntry} targets={targets} />
            <WeeklyReport report={weeklyReport} />
          </div>

          {/* Right Column - AI Coach */}
          <div className="lg:col-span-1">
            <AICoachPanel analysis={analysis} />
          </div>
        </div>
      </main>

      {/* Modals */}
      {showEntryForm && (
        <DailyEntryForm
          onClose={() => {
            setShowEntryForm(false);
            refreshData();
          }}
        />
      )}

      {showNutritionCalc && (
        <NutritionCalculator
          onClose={() => setShowNutritionCalc(false)}
        />
      )}

      {showTargetSettings && (
        <TargetSettings
          onClose={() => {
            setShowTargetSettings(false);
            refreshData();
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;