import { getDailyEntries, getUserTargets, getLastNDaysEntries } from './dataManager';

// Calculate routine percentage for a single day
export const calculateRoutinePercentage = (entry, targets) => {
  let score = 0;
  let maxScore = 5;

  // Calories (within ±10% of target)
  const calorieTarget = targets.calories;
  const calorieRange = calorieTarget * 0.1;
  if (entry.calories >= calorieTarget - calorieRange && entry.calories <= calorieTarget + calorieRange) {
    score += 1;
  }

  // Protein (at least 80% of target)
  if (entry.protein >= targets.protein * 0.8) {
    score += 1;
  }

  // Sleep (at least 85% of target)
  if (entry.sleep >= targets.sleepHours * 0.85) {
    score += 1;
  }

  // Hydration (at least 80% of target)
  if (entry.hydration >= targets.hydrationLiters * 0.8) {
    score += 1;
  }

  // Workouts (at least 1 completed)
  if (entry.workouts && entry.workouts.some(w => w.completed)) {
    score += 1;
  }

  return Math.round((score / maxScore) * 100);
};

// Analyze calorie trend
const analyzeCalorieTrend = (entries, targets) => {
  if (entries.length === 0) return { alerts: [], suggestions: [] };

  const avgCalories = Math.round(entries.reduce((sum, e) => sum + Number(e.calories || 0), 0) / entries.length);
  const deficit = targets.calories - avgCalories;
  const alerts = [];
  const suggestions = [];

  if (deficit > 700) {
    alerts.push({ type: 'critical', message: 'UNDER EATING - High calorie deficit' });
    suggestions.push('Your calorie deficit is too aggressive. Increase intake by 200-300 kcal to prevent muscle loss.');
  } else if (deficit < -500) {
    alerts.push({ type: 'warning', message: 'OVER EATING - Calorie surplus detected' });
    suggestions.push('You are in calorie surplus. Reduce rice/roti portions or cut down on snacks to get back on track.');
  } else if (deficit >= 300 && deficit <= 700) {
    suggestions.push('Perfect calorie deficit for fat loss. Keep it consistent!');
  }

  return { alerts, suggestions, avgCalories };
};

// Analyze protein intake
const analyzeProteinIntake = (entries, targets) => {
  if (entries.length === 0) return { alerts: [], suggestions: [] };

  const avgProtein = Math.round(entries.reduce((sum, e) => sum + Number(e.protein || 0), 0) / entries.length);
  const alerts = [];
  const suggestions = [];

  if (avgProtein < targets.protein * 0.7) {
    alerts.push({ type: 'critical', message: 'LOW PROTEIN - Below minimum threshold' });
    suggestions.push('Increase protein intake by adding whey shakes, eggs, chicken, or paneer to your meals.');
  } else if (avgProtein < targets.protein * 0.9) {
    alerts.push({ type: 'warning', message: 'PROTEIN INTAKE - Slightly below target' });
    suggestions.push('You are close to your protein target. Add 1 scoop of whey or 100g chicken to hit the goal.');
  } else if (avgProtein >= targets.protein) {
    suggestions.push('Excellent protein intake! This supports muscle preservation during fat loss.');
  }

  return { alerts, suggestions, avgProtein };
};

// Analyze workout consistency
const analyzeWorkoutConsistency = (entries) => {
  if (entries.length === 0) return { alerts: [], suggestions: [], workoutDays: 0 };

  const workoutDays = entries.filter(e => e.workouts && e.workouts.some(w => w.completed)).length;
  const alerts = [];
  const suggestions = [];

  if (workoutDays < 3) {
    alerts.push({ type: 'warning', message: 'LOW CONSISTENCY - Less than 3 workout days' });
    suggestions.push('Aim for at least 4 workout sessions per week for optimal results.');
  } else if (workoutDays >= 5) {
    suggestions.push('Outstanding workout consistency! Your discipline is paying off.');
  }

  return { alerts, suggestions, workoutDays };
};

// Analyze routine percentage
const analyzeRoutinePercentage = (entries, targets) => {
  if (entries.length === 0) return { alerts: [], suggestions: [], avgRoutine: 0 };

  const routineScores = entries.map(e => calculateRoutinePercentage(e, targets));
  const avgRoutine = Math.round(routineScores.reduce((sum, score) => sum + score, 0) / routineScores.length);
  const alerts = [];
  const suggestions = [];

  if (avgRoutine < 60) {
    alerts.push({ type: 'critical', message: 'LOW ROUTINE % - Needs immediate improvement' });
    suggestions.push('Focus on hitting your daily targets for calories, protein, sleep, and hydration consistently.');
  } else if (avgRoutine < 80) {
    alerts.push({ type: 'info', message: 'ROUTINE % - Good, aim higher' });
    suggestions.push('You are doing well. Push for 80%+ routine score by tracking your metrics daily.');
  } else {
    suggestions.push('Exceptional routine adherence! You are in the top performance tier.');
  }

  return { alerts, suggestions, avgRoutine };
};

// Analyze sleep and hydration
const analyzeSleepHydration = (entries, targets) => {
  if (entries.length === 0) return { alerts: [], suggestions: [] };

  const avgSleep = entries.reduce((sum, e) => sum + Number(e.sleep || 0), 0) / entries.length;
  const avgHydration = entries.reduce((sum, e) => sum + Number(e.hydration || 0), 0) / entries.length;
  const alerts = [];
  const suggestions = [];

  if (avgSleep < targets.sleepHours * 0.7) {
    alerts.push({ type: 'warning', message: 'POOR RECOVERY - Low sleep detected' });
    suggestions.push('Prioritize 7+ hours of sleep for optimal recovery and muscle growth.');
  }

  if (avgHydration < targets.hydrationLiters * 0.7) {
    alerts.push({ type: 'warning', message: 'LOW HYDRATION - Drink more water' });
    suggestions.push('Increase water intake to 3+ liters per day for better performance and recovery.');
  }

  return { alerts, suggestions };
};

// Main analysis function
export const analyzeUserData = () => {
  const last7Days = getLastNDaysEntries(7);
  const targets = getUserTargets();

  const calorieAnalysis = analyzeCalorieTrend(last7Days, targets);
  const proteinAnalysis = analyzeProteinIntake(last7Days, targets);
  const workoutAnalysis = analyzeWorkoutConsistency(last7Days);
  const routineAnalysis = analyzeRoutinePercentage(last7Days, targets);
  const recoveryAnalysis = analyzeSleepHydration(last7Days, targets);

  const alerts = [
    ...calorieAnalysis.alerts,
    ...proteinAnalysis.alerts,
    ...workoutAnalysis.alerts,
    ...routineAnalysis.alerts,
    ...recoveryAnalysis.alerts
  ];

  const suggestions = [
    ...calorieAnalysis.suggestions,
    ...proteinAnalysis.suggestions,
    ...workoutAnalysis.suggestions,
    ...routineAnalysis.suggestions,
    ...recoveryAnalysis.suggestions
  ];

  return {
    alerts,
    suggestions,
    weeklyStats: {
      avgCalories: calorieAnalysis.avgCalories || 0,
      avgProtein: proteinAnalysis.avgProtein || 0,
      workoutDays: workoutAnalysis.workoutDays,
      avgRoutine: routineAnalysis.avgRoutine
    }
  };
};

// Generate weekly report
export const generateWeeklyReport = () => {
  const last7Days = getLastNDaysEntries(7);
  const targets = getUserTargets();

  if (last7Days.length === 0) {
    return {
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
  }

  const avgCalories = Math.round(last7Days.reduce((sum, e) => sum + Number(e.calories || 0), 0) / last7Days.length);
  const avgProtein = Math.round(last7Days.reduce((sum, e) => sum + Number(e.protein || 0), 0) / last7Days.length);
  const avgRoutine = Math.round(last7Days.map(e => calculateRoutinePercentage(e, targets)).reduce((sum, score) => sum + score, 0) / last7Days.length);
  const workoutDays = last7Days.filter(e => e.workouts && e.workouts.some(w => w.completed)).length;
  const calorieBalance = avgCalories - targets.calories;

  // Classification
  let classification = 'Needs Improvement';
  if (avgRoutine >= 80) classification = 'Excellent';
  else if (avgRoutine >= 60) classification = 'Good';

  // Progress prediction (fat loss estimation)
  let progressPrediction = null;
  if (calorieBalance < 0) {
    const weeklyDeficit = Math.abs(calorieBalance) * 7;
    const weeklyFatLoss = (weeklyDeficit / 7700).toFixed(2);
    const weeksToVisible = Math.ceil(2 / Number(weeklyFatLoss)); // 2kg for visible changes
    progressPrediction = {
      weeklyFatLoss,
      timelineToVisible: weeksToVisible <= 4 ? `${weeksToVisible} weeks` : `${Math.ceil(weeksToVisible / 4)} months`
    };
  }

  // Plateau detection
  const plateauDetected = calorieBalance >= -100 && calorieBalance <= 100 && avgRoutine < 70;
  const plateauSuggestions = [];
  if (plateauDetected) {
    plateauSuggestions.push('Reduce daily calories by 200 kcal');
    plateauSuggestions.push('Add 15-20 minutes of cardio 3x per week');
    plateauSuggestions.push('Increase protein to ' + (targets.protein + 20) + 'g per day');
  }

  // Calculate trends (simple: compare first half vs second half of week)
  const firstHalf = last7Days.slice(Math.ceil(last7Days.length / 2));
  const secondHalf = last7Days.slice(0, Math.floor(last7Days.length / 2));
  
  const avgCaloriesFirst = firstHalf.reduce((sum, e) => sum + Number(e.calories || 0), 0) / (firstHalf.length || 1);
  const avgCaloriesSecond = secondHalf.reduce((sum, e) => sum + Number(e.calories || 0), 0) / (secondHalf.length || 1);
  const calorieTrend = avgCaloriesSecond - avgCaloriesFirst;

  const avgProteinFirst = firstHalf.reduce((sum, e) => sum + Number(e.protein || 0), 0) / (firstHalf.length || 1);
  const avgProteinSecond = secondHalf.reduce((sum, e) => sum + Number(e.protein || 0), 0) / (secondHalf.length || 1);
  const proteinTrend = avgProteinSecond - avgProteinFirst;

  return {
    avgCalories,
    avgProtein,
    avgRoutine,
    workoutDays,
    calorieBalance,
    classification,
    progressPrediction,
    plateauDetected,
    plateauSuggestions,
    calorieTrend,
    proteinTrend
  };
};