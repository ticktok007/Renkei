import { useEffect, useState } from "react";
import { Sparkles, Handshake, Brain } from "lucide-react";
import "./Recommendations.css";

import { getRecommendations } from "../api/recommendations";
import Card from "../components/common/Card";
import LoadingState from "../components/common/LoadingState";

const typeColorMap = {
  student: "rec-type-student",
  mentor: "rec-type-mentor",
  startup: "rec-type-startup",
  alumni: "rec-type-alumni",
};

const Recommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecommendations();
  }, []);

  const loadRecommendations = async () => {
    try {
      const data = await getRecommendations(1);
      // Handle both array and object response
      const recs = Array.isArray(data)
        ? data
        : [
            ...(data.students || []),
            ...(data.mentors || []),
            ...(data.startups || []),
            ...(data.alumni || []),
          ];
      setRecommendations(recs);
    } catch (err) {
      console.error("Recommendation fetch failed");
    } finally {
      setLoading(false);
    }
  };

  const getScoreClass = (score) => {
    if (score >= 0.8) return "rec-score-fill-high";
    if (score >= 0.5) return "rec-score-fill-medium";
    return "";
  };

  if (loading) return <LoadingState message="Generating AI matches..." />;

  return (
    <div className="recommendations-page">
      <div className="page-header">
        <h1 className="page-title">AI Collaboration Recommendations</h1>
        <p className="page-subtitle">
          Ranked connections optimized for innovation impact
        </p>
      </div>

      {/* Info banner */}
      <div className="rec-info-banner">
        <div className="rec-info-icon">
          <Brain size={20} />
        </div>
        <div className="rec-info-text">
          <h3>Powered by Machine Learning</h3>
          <p>
            Recommendations are generated using graph algorithms, embedding
            similarity, and innovation scoring models trained on your network data.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="recommendation-grid">
        {recommendations.map((rec, index) => {
          const scorePercent = ((rec.score || 0) * 100).toFixed(1);
          const entityType = rec.entity_type || rec.type || "member";

          return (
            <Card key={index} hover>
              <div className="rec-card">
                {/* Rank badge */}
                <span
                  className={`rec-rank-badge ${index < 3 ? "rec-rank-badge-top" : ""}`}
                >
                  #{index + 1}
                </span>

                {/* Name and type */}
                <div className="rec-name">
                  {rec.name || rec.title || `Recommendation ${index + 1}`}
                </div>
                <span className={`rec-type-badge ${typeColorMap[entityType] || "rec-type-student"}`}>
                  {entityType}
                </span>

                {/* Score */}
                <div className="rec-score-section">
                  <div className="rec-score-header">
                    <span className="rec-score-label">Match Score</span>
                    <span className="rec-score-percent">{scorePercent}%</span>
                  </div>
                  <div className="rec-score-bar">
                    <div
                      className={`rec-score-fill ${getScoreClass(rec.score)}`}
                      style={{ width: `${Math.min(rec.score * 100, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Score breakdown */}
                {(rec.similarity_score != null || rec.graph_score != null || rec.innovation_score != null) && (
                  <div className="rec-scores-grid">
                    {rec.innovation_score != null && (
                      <div className="rec-score-item">
                        <span className="rec-score-item-label">Innovation</span>
                        <span className="rec-score-item-value">
                          {(rec.innovation_score * 10).toFixed(1)}
                        </span>
                      </div>
                    )}
                    {rec.similarity_score != null && (
                      <div className="rec-score-item">
                        <span className="rec-score-item-label">Similarity</span>
                        <span className="rec-score-item-value">
                          {(rec.similarity_score * 100).toFixed(1)}%
                        </span>
                      </div>
                    )}
                    {rec.graph_score != null && (
                      <div className="rec-score-item">
                        <span className="rec-score-item-label">Graph</span>
                        <span className="rec-score-item-value">
                          {(rec.graph_score * 100).toFixed(1)}%
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Reason */}
                <div className="rec-reason">
                  {rec.reason || "High innovation compatibility detected by AI models"}
                </div>

                {/* Collaborate button */}
                <button className="rec-collab-btn">
                  <Handshake size={14} />
                  Collaborate
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Recommendations;
