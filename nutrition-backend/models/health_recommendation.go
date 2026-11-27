package models

import (
	"time"

	"gorm.io/datatypes"
)

type HealthRecommendation struct {
	ID uint `gorm:"primaryKey" json:"id"`

	UserID uint `gorm:"not null;index" json:"user_id"`

	Insights datatypes.JSON `gorm:"type:jsonb;not null" json:"insights"`

	Status string `gorm:"not null;default:active" json:"status"`
	// active, pending_feedback, needs_regeneration

	GeneratedAt time.Time `json:"generated_at"`
	ExpiresAt   time.Time `gorm:"index" json:"expires_at"`

	Feedback        *bool  `json:"feedback,omitempty"`
	FeedbackComment string `json:"feedback_comment,omitempty"`

	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}
