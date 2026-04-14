// LocalStorage keys
const KEYS = {
  DAILY_ENTRIES: 'fitnessApp_dailyEntries',
  FOOD_DATABASE: 'fitnessApp_foodDatabase',
  USER_TARGETS: 'fitnessApp_userTargets'
};

// Initialize default food database
const DEFAULT_FOODS = [
  { name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fats: 3.6, servingSize: 100 },
  { name: 'Brown Rice (cooked)', calories: 112, protein: 2.3, carbs: 24, fats: 0.9, servingSize: 100 },
  { name: 'Eggs', calories: 155, protein: 13, carbs: 1.1, fats: 11, servingSize: 100 },
  { name: 'Paneer', calories: 265, protein: 18, carbs: 3.4, fats: 20, servingSize: 100 },
  { name: 'Whey Protein', calories: 120, protein: 24, carbs: 3, fats: 1.5, servingSize: 30 },
  { name: 'Banana', calories: 89, protein: 1.1, carbs: 23, fats: 0.3, servingSize: 100 },
  { name: 'Almonds', calories: 579, protein: 21, carbs: 22, fats: 50, servingSize: 100 },
  { name: 'Oats', calories: 389, protein: 17, carbs: 66, fats: 7, servingSize: 100 },
  { name: 'Milk (whole)', calories: 61, protein: 3.2, carbs: 4.8, fats: 3.3, servingSize: 100 },
  { name: 'Sweet Potato', calories: 86, protein: 1.6, carbs: 20, fats: 0.1, servingSize: 100 },
  { name: 'Roti (wheat)', calories: 297, protein: 11, carbs: 50, fats: 6.7, servingSize: 100 },
  { name: 'Dal (cooked)', calories: 104, protein: 7.6, carbs: 17, fats: 0.6, servingSize: 100 }
];

// Get daily entries
export const getDailyEntries = () => {
  const data = localStorage.getItem(KEYS.DAILY_ENTRIES);
  return data ? JSON.parse(data) : [];
};

// Get single entry by date
export const getDailyEntry = (date) => {
  const entries = getDailyEntries();
  return entries.find(entry => entry.date === date);
};

// Get today's entry
export const getTodayEntry = () => {
  const today = new Date().toISOString().split('T')[0];
  return getDailyEntry(today);
};

// Add or update daily entry
export const addDailyEntry = (entry) => {
  const entries = getDailyEntries();
  const existingIndex = entries.findIndex(e => e.date === entry.date);
  
  if (existingIndex >= 0) {
    entries[existingIndex] = entry;
  } else {
    entries.push(entry);
  }
  
  // Sort by date descending
  entries.sort((a, b) => new Date(b.date) - new Date(a.date));
  
  localStorage.setItem(KEYS.DAILY_ENTRIES, JSON.stringify(entries));
};

// Get food database
export const getFoodDatabase = () => {
  const data = localStorage.getItem(KEYS.FOOD_DATABASE);
  if (!data) {
    localStorage.setItem(KEYS.FOOD_DATABASE, JSON.stringify(DEFAULT_FOODS));
    return DEFAULT_FOODS;
  }
  return JSON.parse(data);
};

// Add food to database
export const addFoodToDatabase = (food) => {
  const foods = getFoodDatabase();
  foods.push({
    name: food.name,
    calories: Number(food.calories),
    protein: Number(food.protein),
    carbs: Number(food.carbs),
    fats: Number(food.fats),
    servingSize: Number(food.servingSize)
  });
  localStorage.setItem(KEYS.FOOD_DATABASE, JSON.stringify(foods));
};

// Get user targets
export const getUserTargets = () => {
  const data = localStorage.getItem(KEYS.USER_TARGETS);
  return data ? JSON.parse(data) : {
    calories: 2000,
    protein: 150,
    sleepHours: 7,
    hydrationLiters: 3
  };
};

// Save user targets
export const saveUserTargets = (targets) => {
  const formattedTargets = {
    calories: Number(targets.calories),
    protein: Number(targets.protein),
    sleepHours: Number(targets.sleepHours),
    hydrationLiters: Number(targets.hydrationLiters)
  };
  localStorage.setItem(KEYS.USER_TARGETS, JSON.stringify(formattedTargets));
};

// Get last N days of entries
export const getLastNDaysEntries = (days) => {
  const entries = getDailyEntries();
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  
  return entries.filter(entry => new Date(entry.date) >= cutoffDate);
};