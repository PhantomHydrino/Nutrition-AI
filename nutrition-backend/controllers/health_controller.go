package controllers

import (
	"encoding/json"
	"errors"
	"log"
	"net/http"
	"time"

	"nutrition-backend/db"
	"nutrition-backend/models"
	"nutrition-backend/services"

	"github.com/gin-gonic/gin"
	"gorm.io/datatypes"
	"gorm.io/gorm"
)

// ─────────────────────────────────────────────
// Profile endpoints (unchanged)
// ─────────────────────────────────────────────

type ProfileRequest struct {
	Height        float64 `json:"height"`
	Weight        float64 `json:"weight"`
	Age           int     `json:"age"`
	Gender        string  `json:"gender"`
	ActivityLevel string  `json:"activity_level"`

	Country       string `json:"country"`
	DietType      string `json:"diet_type"` // "vegan" | "vegetarian" | "non_vegetarian"
	FoodExclusions string `json:"food_exclusions"`
}

func UpdateProfile(c *gin.Context) {
	userID := c.GetUint("user_id")
	var req ProfileRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	var profile models.UserProfile
	result := db.DB.Where("user_id = ?", userID).First(&profile)

	profile.UserID = userID
	profile.Height = req.Height
	profile.Weight = req.Weight
	profile.Age = req.Age
	profile.Gender = req.Gender
	profile.ActivityLevel = req.ActivityLevel
	profile.Country = req.Country
	profile.DietType = req.DietType
	profile.FoodExclusions = req.FoodExclusions

	if result.Error != nil {
		db.DB.Create(&profile)
	} else {
		db.DB.Save(&profile)
	}

	c.JSON(http.StatusOK, profile)
}

func GetProfile(c *gin.Context) {
	userID := c.GetUint("user_id")
	var profile models.UserProfile
	if err := db.DB.Where("user_id = ?", userID).First(&profile).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Profile not found. Please set up your profile first."})
		return
	}
	c.JSON(http.StatusOK, profile)
}

// ─────────────────────────────────────────────
// GET /health/summary
// ─────────────────────────────────────────────

// HealthSummaryResponse is the single merged payload for the dashboard.
type HealthSummaryResponse struct {
	Profile                 models.UserProfile         `json:"profile"`
	Metabolism              services.MetabolismResult  `json:"metabolism"`
	BMI                     services.BMIResult         `json:"bmi"`
	Diet                    services.DietSuggestion    `json:"diet"`
	Fitness                 services.FitnessAdvice     `json:"fitness"`
	FitnessScore            services.FitnessScore      `json:"fitness_score"`
	AIInsights              *services.HealthAIInsights `json:"ai_insights"`
	RecommendationStatus    string                     `json:"recommendation_status"`
	RecommendationExpiresAt time.Time                  `json:"recommendation_expires_at"`
	GeneratedAt             time.Time                  `json:"generated_at"`
}

func getOrCreateRecommendation(
	userID uint,
	input services.HealthAIInput,
) (*models.HealthRecommendation, error) {

	var recommendation models.HealthRecommendation

	err := db.DB.Where("user_id = ?", userID).
		First(&recommendation).Error

	// No previous recommendation.
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return generateRecommendation(userID, input, nil)
	}

	if err != nil {
		return nil, err
	}

	// User rejected the previous plan.
	if recommendation.Status == "needs_regeneration" {
		return generateRecommendation(userID, input, &recommendation)
	}

	// Recommendation expired.
	if time.Now().After(recommendation.ExpiresAt) &&
		recommendation.Status == "active" {

		recommendation.Status = "pending_feedback"

		if err := db.DB.Save(&recommendation).Error; err != nil {
			return nil, err
		}

		log.Println("Recommendation expired. Waiting for user feedback.")
	}

	// Return existing recommendation.
	// No Groq request is made here.
	return &recommendation, nil
}

// Generates and saves a new recommendation.
func generateRecommendation(
	userID uint,
	input services.HealthAIInput,
	existing *models.HealthRecommendation,
) (*models.HealthRecommendation, error) {

	log.Println("Generating new health recommendations using Groq...")

	insights, err := services.AskHealthAI(input)
	if err != nil {
		return nil, err
	}

	// Convert AI response to JSON.
	data, err := json.Marshal(insights)
	if err != nil {
		return nil, err
	}

	now := time.Now()

	if existing == nil {
		existing = &models.HealthRecommendation{
			UserID: userID,
		}
	}

	existing.Insights = datatypes.JSON(data)
	existing.Status = "active"
	existing.GeneratedAt = now
	existing.ExpiresAt = now.AddDate(0, 1, 0)

	// Reset previous feedback after generating a new plan.
	existing.Feedback = nil
	existing.FeedbackComment = ""

	if existing.ID == 0 {
		if err := db.DB.Create(existing).Error; err != nil {
			return nil, err
		}
	} else {
		if err := db.DB.Save(existing).Error; err != nil {
			return nil, err
		}
	}

	log.Println("Health recommendations saved successfully.")

	return existing, nil
}

func GetHealthSummary(c *gin.Context) {
	userID := c.GetUint("user_id")

	// 1. Load profile
	var profile models.UserProfile
	if err := db.DB.Where("user_id = ?", userID).
		First(&profile).Error; err != nil {

		c.JSON(http.StatusNotFound, gin.H{
			"error": "Profile not found. Please POST /health/profile first.",
		})
		return
	}

	// 2. Load recent food logs
	var foodLogs []models.FoodLog

	db.DB.Where(
		"user_id = ? AND created_at >= ?",
		userID,
		time.Now().AddDate(0, 0, -7),
	).
		Order("created_at desc").
		Limit(20).
		Find(&foodLogs)

	// 3. Calculate deterministic health data
	metabolism := services.CalculateMetabolism(profile)
	bmi := services.CalculateBMI(profile)
	diet := services.GetDietSuggestion(profile, metabolism.TDEE)
	fitness := services.GetFitnessAdvice(profile, bmi)

	fitnessScore := services.CalculateFitnessScore(
		profile,
		bmi,
		fitness,
	)

	// 4. Prepare AI input
	aiInput := services.HealthAIInput{
		Profile:      profile,
		Metabolism:   metabolism,
		BMI:          bmi,
		Diet:         diet,
		Fitness:      fitness,
		FitnessScore: fitnessScore,
		FoodLogs:     foodLogs,

		Country:       profile.Country,
		DietType:      profile.DietType,
		FoodExclusions: profile.FoodExclusions,
	}

	// 5. Retrieve existing recommendation or generate a new one
	recommendation, err := getOrCreateRecommendation(userID, aiInput)

	if err != nil {
		log.Printf("Health recommendation error: %v", err)

		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Unable to retrieve health recommendations",
		})
		return
	}

	// 6. Decode saved AI insights
	var insights services.HealthAIInsights

	if err := json.Unmarshal(
		[]byte(recommendation.Insights),
		&insights,
	); err != nil {
		log.Printf("Failed to decode saved insights: %v", err)

		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Unable to read saved recommendations",
		})
		return
	}

	// 7. Return the dashboard response
	c.JSON(http.StatusOK, HealthSummaryResponse{
		Profile:      profile,
		Metabolism:   metabolism,
		BMI:          bmi,
		Diet:         diet,
		Fitness:      fitness,
		FitnessScore: fitnessScore,

		AIInsights: &insights,

		RecommendationStatus:    recommendation.Status,
		RecommendationExpiresAt: recommendation.ExpiresAt,

		GeneratedAt: time.Now(),
	})
}

type RecommendationFeedbackRequest struct {
	Worked  bool   `json:"worked"`
	Comment string `json:"comment"`
}

func SubmitRecommendationFeedback(c *gin.Context) {
	userID := c.GetUint("user_id")

	var req RecommendationFeedbackRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid feedback",
		})
		return
	}

	var recommendation models.HealthRecommendation

	if err := db.DB.Where("user_id = ?", userID).
		First(&recommendation).Error; err != nil {

		c.JSON(http.StatusNotFound, gin.H{
			"error": "Recommendation not found",
		})
		return
	}

	now := time.Now()

	recommendation.Feedback = &req.Worked
	recommendation.FeedbackComment = req.Comment

	if req.Worked {
		// Keep the existing plan for another month.
		recommendation.Status = "active"
		recommendation.ExpiresAt = now.AddDate(0, 1, 0)
	} else {
		// Next dashboard request will generate a replacement.
		recommendation.Status = "needs_regeneration"
	}

	if err := db.DB.Save(&recommendation).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Unable to save feedback",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Feedback submitted successfully",
		"worked":  req.Worked,
		"status":  recommendation.Status,
	})
}
