// ============================================================================
// Central type definitions for the Nutrition AI app.
//
// Nothing in here changes any API endpoint, request/response shape, or
// component behavior — it just gives names to the shapes that were
// previously implicit (or typed as `any`) across the codebase.
// ============================================================================

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

export interface AuthContextType {
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
  errorMessage:string;
  clearError:()=>void;
}

// ---------------------------------------------------------------------------
// Food logging (POST /food/analyze, GET /food/history)
// ---------------------------------------------------------------------------

/** A single food log entry, as returned by /food/analyze and /food/history */
export interface FoodLog {
  Food: string;
  Calories: number;
  Protein: number;
  Carbs: number;
  Fats: number;
  Advice?: string;
  CreatedAt: string;
}

// ---------------------------------------------------------------------------
// Analytics (GET /analytics/daily, GET /analytics/weekly)
// ---------------------------------------------------------------------------

export interface DailyAnalytics {
  calories: number;
  insight?: string;
}

/** Map of ISO date string -> total calories for that day */
export type WeeklyAnalytics = Record<string, number>;

/** Generic point used to feed the pie/bar chart components */
export interface ChartDataPoint {
  label: string;
  value: number;
}

// ---------------------------------------------------------------------------
// Health profile (POST/GET /health/profile)
// ---------------------------------------------------------------------------

export interface HealthProfile {
  age: number;
  gender: string;
  height: number;
  weight: number;
  activity_level: string;
  country: string;
  diet_type: string; // "vegan" | "vegetarian" | "non_vegetarian"
  food_exclusions: string;
}

// ---------------------------------------------------------------------------
// Health summary (GET /health/summary)
// ---------------------------------------------------------------------------

export interface MetabolismInfo {
  bmr: number;
  tdee: number;
  interpretation: string;
}

export interface IdealWeightRange {
  min_kg: number;
  max_kg: number;
}

export interface BMIInfo {
  bmi: number;
  category: string;
  chart_position_percent: number;
  health_risk: string;
  ideal_weight_range: IdealWeightRange;
}

export interface Macros {
  protein_g: number;
  carbs_g: number;
  fats_g: number;
  protein_calories: number;
  carbs_calories: number;
  fats_calories: number;
}

export interface DietInfo {
  target_calories: number;
  macros: Macros;
}

export interface FitnessInfo {
  fitness_level: string;
  estimated_weekly_calorie_burn: number;
}

export interface FitnessScoreInfo {
  score: number;
  rating: string;
}

export interface MealPlanItem {
  meal: string;
  calories: number;
  timing: string;
  foods: string[];
}

export interface WorkoutDay {
  day: string;
  rest_day: boolean;
  duration_minutes?: number;
  focus: string;
  exercises: string[];
}

/** Grouped free-form recommendations, e.g. { fruits: [...], grains: [...] } */
export type RecommendedFoodGroups = Record<string, string[]>;

export interface AiInsights {
  meal_plan: MealPlanItem[];
  recommended_food_groups: RecommendedFoodGroups;
  tips: string[];
  weekly_plan: WorkoutDay[];
}

export interface HealthSummary {
  metabolism: MetabolismInfo;
  bmi: BMIInfo;
  diet: DietInfo;
  fitness: FitnessInfo;
  fitness_score: FitnessScoreInfo;
  ai_insights: AiInsights;
  recommendation_status:
    | 'active'
    | 'pending_feedback'
    | 'needs_regeneration';

  recommendation_expires_at: string;

  generated_at: string;
}