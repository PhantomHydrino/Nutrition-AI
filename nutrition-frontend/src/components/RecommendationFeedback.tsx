
import { useState } from 'react';
import { submitRecommendationFeedback } from '../api/health';
import GtaLoading from './GtaLoading';

interface RecommendationFeedbackProps {
  onSubmitted: () => Promise<void> | void;
}

export default function RecommendationFeedback({
  onSubmitted,
}: RecommendationFeedbackProps) {
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFeedback = async (worked: boolean) => {
    try {
      setLoading(true);
      setError('');

      await submitRecommendationFeedback({
        worked,
        comment,
      });

      // Reload dashboard.
      // If worked = false, this triggers generation
      // of a replacement recommendation.
      await onSubmitted();
    } catch (err) {
      console.error(err);
      setError('Unable to submit feedback. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="recommendation-feedback">
      <GtaLoading show={loading} text="SAVING FEEDBACK" />
      <div className="feedback-heading">
        <h2>🎯 Your Plan Review</h2>
        <p>
          You've completed your recommendation period!
          How did your diet and workout plan work for you?
        </p>
      </div>

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Tell us about your experience (optional)..."
        rows={3}
        disabled={loading}
      />

      <div className="feedback-actions">
        <button
          className="feedback-yes"
          onClick={() => handleFeedback(true)}
          disabled={loading}
        >
          👍 It worked!
        </button>

        <button
          className="feedback-no"
          onClick={() => handleFeedback(false)}
          disabled={loading}
        >
          👎 Didn't work
        </button>
      </div>

      {loading && (
        <p className="feedback-message">
          Saving your feedback...
        </p>
      )}

      {error && (
        <p className="feedback-error">
          {error}
        </p>
      )}

      <small>
        Your feedback helps us personalize your next recommendations.
      </small>
    </div>
  );
}
