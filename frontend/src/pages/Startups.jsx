import { useEffect, useState } from "react";
import { Search, Users, Globe, Github, ExternalLink } from "lucide-react";
import "./Startups.css";

import { getStartups } from "../api/startups";
import Card from "../components/common/Card";
import LoadingState from "../components/common/LoadingState";

const Startups = () => {
  const [startups, setStartups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadStartups();
  }, []);

  const loadStartups = async () => {
    try {
      const data = await getStartups();
      setStartups(data);
    } catch (err) {
      console.error("Failed to fetch startups");
    } finally {
      setLoading(false);
    }
  };

  const filteredStartups = startups.filter((s) => {
    const query = searchQuery.toLowerCase();
    return (
      !query ||
      (s.name || "").toLowerCase().includes(query) ||
      (s.domain || "").toLowerCase().includes(query) ||
      (s.industry || "").toLowerCase().includes(query) ||
      (s.tech_stack || "").toLowerCase().includes(query)
    );
  });

  if (loading) return <LoadingState message="Loading startups..." />;

  return (
    <div className="startups-page">
      <div className="page-header">
        <h1 className="page-title">Innovation Startups</h1>
        <p className="page-subtitle">
          Emerging ventures inside the Renkei ecosystem
        </p>
      </div>

      {/* Toolbar */}
      <div className="startups-toolbar">
        <div className="startups-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search by name, domain, tech stack..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search startups"
          />
        </div>
        <span className="startups-count">
          {filteredStartups.length} startup{filteredStartups.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Grid */}
      <div className="startup-grid">
        {filteredStartups.map((startup) => (
          <Card key={startup.id} hover>
            <div className="startup-card">
              {/* Top */}
              <div className="startup-card-top">
                <div>
                  <div className="startup-name">{startup.name}</div>
                  <span className="startup-domain-badge">
                    {startup.domain || "Innovation"}
                  </span>
                </div>
                {startup.product_stage && (
                  <span className="startup-stage-badge">
                    {startup.product_stage}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="startup-description">
                {startup.description || "No description available yet."}
              </p>

              {/* Innovation Score */}
              <div className="startup-score-section">
                <span className="startup-score-label">Innovation</span>
                <div className="startup-score-bar">
                  <div
                    className="startup-score-fill"
                    style={{ width: `${Math.min((startup.innovation_score || 0) * 10, 100)}%` }}
                  />
                </div>
                <span className="startup-score-value">
                  {((startup.innovation_score || 0) * 10).toFixed(0)}
                </span>
              </div>

              {/* Meta */}
              <div className="startup-meta-row">
                <div className="startup-meta-item">
                  <Users size={14} />
                  <span>Team: {startup.team_size || "N/A"}</span>
                </div>
                <div className="startup-meta-item">
                  <Globe size={14} />
                  <span>{startup.industry || "Unknown"}</span>
                </div>
              </div>

              {/* Links */}
              <div className="startup-links">
                {startup.website && (
                  <a
                    href={startup.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="startup-link"
                  >
                    <ExternalLink size={12} />
                    Website
                  </a>
                )}
                {startup.github_url && (
                  <a
                    href={startup.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="startup-link"
                  >
                    <Github size={12} />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Startups;
