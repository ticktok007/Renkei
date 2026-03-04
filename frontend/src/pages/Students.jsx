import { useEffect, useState } from "react";
import { Search, GraduationCap, Briefcase } from "lucide-react";
import "./Students.css";

import { getStudents } from "../api/students";
import { generateAvatar } from "../utils/helpers";
import Card from "../components/common/Card";
import LoadingState from "../components/common/LoadingState";

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      console.error("Failed to fetch students");
    } finally {
      setLoading(false);
    }
  };

  const filteredStudents = students.filter((s) => {
    const query = searchQuery.toLowerCase();
    return (
      !query ||
      (s.name || "").toLowerCase().includes(query) ||
      (s.field_of_study || "").toLowerCase().includes(query) ||
      (s.skills || "").toLowerCase().includes(query) ||
      (s.university || "").toLowerCase().includes(query)
    );
  });

  if (loading) return <LoadingState message="Loading students..." />;

  return (
    <div className="students-page">
      <div className="page-header">
        <h1 className="page-title">Student Innovation Network</h1>
        <p className="page-subtitle">
          Talent discovered through graph intelligence and AI scoring
        </p>
      </div>

      {/* Toolbar */}
      <div className="students-toolbar">
        <div className="students-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search by name, field, skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search students"
          />
        </div>
        <span className="students-count">
          {filteredStudents.length} student{filteredStudents.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Grid */}
      <div className="students-grid">
        {filteredStudents.map((student) => (
          <Card key={student.id} hover>
            <div className="student-card">
              {/* Top section */}
              <div className="student-card-top">
                <img
                  src={generateAvatar(student.name || student.full_name || "Student")}
                  alt={`${student.name || "Student"} avatar`}
                  className="student-avatar"
                  crossOrigin="anonymous"
                />
                <div className="student-info">
                  <div className="student-name">
                    {student.name || student.full_name || "Unknown Student"}
                  </div>
                  <div className="student-field">
                    {student.field_of_study || student.domain || "General"}
                  </div>
                </div>
              </div>

              {/* Bio */}
              <p className="student-bio">
                {student.bio || "No bio available yet."}
              </p>

              {/* Innovation Score */}
              <div className="student-score-section">
                <span className="student-score-label">Innovation</span>
                <div className="student-score-bar">
                  <div
                    className="student-score-fill"
                    style={{ width: `${Math.min((student.innovation_score || 0) * 10, 100)}%` }}
                  />
                </div>
                <span className="student-score-value">
                  {((student.innovation_score || 0) * 10).toFixed(0)}
                </span>
              </div>

              {/* Skills */}
              <div className="student-skills">
                {(student.skills || "")
                  .split(",")
                  .filter(Boolean)
                  .slice(0, 4)
                  .map((skill, i) => (
                    <span key={i} className="student-skill-tag">
                      {skill.trim()}
                    </span>
                  ))}
              </div>

              {/* Meta */}
              <div className="student-meta">
                <div className="student-meta-item">
                  <GraduationCap size={14} />
                  <span>Year: {student.graduation_year || student.year || "N/A"}</span>
                </div>
                <div className="student-meta-item">
                  <Briefcase size={14} />
                  <span>Projects: {student.project_count || 0}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Students;
