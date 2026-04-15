# Fitness Intelligence Dashboard - PRD

## Original Problem Statement
Build a production-grade fitness intelligence dashboard with AI Coach system and Weekly Report Engine. Features include daily aggregation, auto-calculated routine %, nutrition engine, smart KPI dashboard, rule-based AI coaching, and weekly analytics.

## Architecture
- **Frontend**: React 19 + Tailwind CSS + Shadcn UI (dark tactical theme)
- **Backend**: FastAPI (minimal - app is localStorage-based)
- **Database**: localStorage (browser-based, no MongoDB used for app data)
- **AI Engine**: Rule-based logic (no LLM integration)

## User Personas
- Fitness enthusiasts tracking daily nutrition, workouts, and recovery
- Single-user app, no authentication required

## Core Requirements
- Daily Entry Form (calories, protein, carbs, fats, sleep, hydration, workouts)
- Nutrition Calculator (12+ Indian diet foods, grams-to-nutrition conversion)
- KPI Dashboard (today's performance with progress bars)
- AI Coach Panel (rule-based alerts and suggestions)
- Weekly Report Engine (classification, progress estimation, plateau detection)
- Target Settings (customizable daily goals)
- localStorage persistence

## What's Been Implemented (Apr 14, 2026)
- [x] Full Dashboard with tactical minimalism dark theme
- [x] Daily Entry Form with workout tracking
- [x] KPI Cards (6 metrics with progress bars)
- [x] AI Coach Panel with alerts and recommendations
- [x] Weekly Report with classification (Excellent/Good/Needs Improvement)
- [x] Progress Estimation (fat loss based on 7700 kcal = 1kg)
- [x] Plateau Detection with suggestions
- [x] Nutrition Calculator with 12 Indian diet foods
- [x] Add custom foods to database
- [x] Target Settings modal (first-time user experience)
- [x] Bebas Neue + Manrope typography
- [x] All data-testid attributes for testing

## Bug Fixes (Apr 14, 2026)
- Fixed KPI Cards duplication (removed React key-based refresh, switched to prop-based state)
- Fixed Target Settings modal reappearing (checks localStorage for saved targets)
- Fixed number parsing in DailyEntryForm

## Deployment Status
- Health check: PASSED
- Ready for deployment

## Backlog (P1)
- Historical data view (past entries list with edit/delete)
- Charts/graphs for trends (Recharts integration)
- Export data to CSV
- PWA support for mobile

## Backlog (P2)
- Weight tracking with progress chart
- Custom workout templates
- Meal plan suggestions
- Social sharing of weekly report
