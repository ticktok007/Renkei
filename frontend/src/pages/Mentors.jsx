import { useEffect, useState } from "react";
import { Search, UserPlus } from "lucide-react";
import "./Mentors.css";

import { getMentors } from "../api/mentors";
import { generateAvatar } from "../utils/helpers";
import Card from "../components/common/Card";
import LoadingState from "../components/common/LoadingState";

const Mentors = () => {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadMentors();
  }, []);

  const loadMentors = async () => {
    try {
      const data = await getMentors();
      setMentors(data);
    } catch (err) {
      console.error("Failed to fetch mentors");
    } finally {
      setLoading(false);
    }
  };

  const filteredMentors = mentors.filter((m) => {
    const query = searchQuery.toLowerCase();
    return (
      !query ||
      (m.full_name || "").toLowerCase().includes(query) ||
      (m.industry || "").toLowerCase().includes(query) ||
      (m.current_company || "").toLowerCase().includes(query) ||
      (m.expertise || "").toLowerCase().includes(query)
    );
  });

  if (loading) return <LoadingState message="Loading mentors..." />;

  return (
    <div className="mentors-page">
      <div className="page-header">
        <h1 className="page-title">Mentor Network</h1>
        <p className="page-subtitle">
          Connect with industry experts and experienced professionals
        </p>
      </div>

      {/* Toolbar */}
      <div className="mentors-toolbar">
        <div className="mentors-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search by name, industry, expertise..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search mentors"
          />
        </div>
        <span className="mentors-count">
          {filteredMentors.length} mentor{filteredMentors.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Grid */}
      <div className="mentor-grid">
        {filteredMentors.map((mentor) => (
          <Card key={mentor.id} hover>
            <div className="mentor-card">
              {/* Top section */}
              <div className="mentor-card-top">
                <img
                  src={generateAvatar(mentor.full_name || "Mentor")}
                  alt={`${mentor.full_name || "Mentor"} avatar`}
                  className="mentor-avatar"
                  crossOrigin="anonymous"
                />
                <div className="mentor-info">
                  <div className="mentor-name">{mentor.full_name || "Unknown Mentor"}</div>
                  <div className="mentor-role-text">
                    {mentor.current_role || "Expert"}{" "}
                    {mentor.current_company ? `at ${mentor.current_company}` : ""}
                  </div>
                  <span className="mentor-domain-badge">
                    {mentor.industry || mentor.domain || "General"}
                  </span>
                </div>
              </div>

              {/* Bio */}
              <p className="mentor-bio">
                {mentor.bio || "No bio available yet."}
              </p>

              {/* Stats */}
              <div className="mentor-stats">
                <div className="mentor-stat">
                  <div className="mentor-stat-value">
                    {mentor.years_of_experience || mentor.experience_years || 0}
                  </div>
                  <div className="mentor-stat-label">Yrs Exp</div>
                </div>
                <div className="mentor-stat">
                  <div className="mentor-stat-value">
                    {mentor.total_mentees || 0}
                  </div>
                  <div className="mentor-stat-label">Mentees</div>
                </div>
                <div className="mentor-stat">
                  <div className="mentor-stat-value">
                    {((mentor.mentorship_score || 0) * 10).toFixed(0)}
                  </div>
                  <div className="mentor-stat-label">Score</div>
                </div>
              </div>

              {/* Availability */}
              <div
                className={`mentor-availability ${
                  mentor.available !== false
                    ? "mentor-availability-available"
                    : "mentor-availability-unavailable"
                }`}
              >
                <span className="mentor-availability-dot" />
                <span>
                  {mentor.available !== false ? "Available for mentorship" : "Currently unavailable"}
                </span>
              </div>

              {/* Connect button */}
              <button className="mentor-connect-btn">
                <UserPlus size={14} />
                Connect
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Mentors;
