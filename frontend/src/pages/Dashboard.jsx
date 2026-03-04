import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Users,
  Rocket,
  Network,
  Sparkles,
  TrendingUp,
  ArrowRight,
  Lightbulb,
  BarChart3,
  Zap,
} from "lucide-react";
import "./Dashboard.css";

import useAuth from "../hooks/useAuth";
import { getGraphData } from "../api/graph";
import GraphView from "../components/graph/GraphView";
import StatCard from "../components/common/StatCard";
import LoadingState from "../components/common/LoadingState";

const Dashboard = () => {
  const { user } = useAuth();
  const [graphData, setGraphData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const data = await getGraphData();
      setGraphData(data);
    } catch (err) {
      console.error("Dashboard load failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const studentCount = graphData?.nodes?.filter((n) => n.type === "student").length || 0;
  const mentorCount = graphData?.nodes?.filter((n) => n.type === "mentor").length || 0;
  const startupCount = graphData?.nodes?.filter((n) => n.type === "startup").length || 0;
  const connectionCount = graphData?.edges?.length || 0;

  return (
    <div className="dashboard-page">
      {/* Header */}
      <div className="dashboard-header">
        <h1>Innovation Network</h1>
        <p className="dashboard-welcome">
          Welcome back, <strong>{user?.username || "Innovator"}</strong>. Here is your network overview.
        </p>
      </div>

      {/* Stats */}
      <div className="dashboard-stats">
        <StatCard
          icon={GraduationCap}
          label="Students"
          value={studentCount}
          subtitle="Active innovators"
        />
        <StatCard
          icon={Users}
          label="Mentors"
          value={mentorCount}
          subtitle="Industry experts"
        />
        <StatCard
          icon={Rocket}
          label="Startups"
          value={startupCount}
          subtitle="Ventures launched"
        />
        <StatCard
          icon={Network}
          label="Connections"
          value={connectionCount}
          accent
          subtitle="Network edges"
        />
      </div>

      {/* Quick Actions */}
      <div className="dashboard-actions">
        <Link to="/recommendations" className="dashboard-action-btn">
          <Sparkles size={16} />
          <span>AI Recommendations</span>
        </Link>
        <Link to="/graph" className="dashboard-action-btn">
          <Network size={16} />
          <span>Explore Graph</span>
        </Link>
        <Link to="/students" className="dashboard-action-btn">
          <GraduationCap size={16} />
          <span>Browse Students</span>
        </Link>
      </div>

      {/* Graph Section */}
      <div className="dashboard-graph-section">
        <div className="dashboard-graph-header">
          <div>
            <h2>Innovation Intelligence Graph</h2>
            <p>Real-time network of collaboration and mentorship</p>
          </div>
          <div className="dashboard-graph-legend">
            <div className="legend-item">
              <span className="legend-dot legend-dot-student" />
              Students
            </div>
            <div className="legend-item">
              <span className="legend-dot legend-dot-mentor" />
              Mentors
            </div>
            <div className="legend-item">
              <span className="legend-dot legend-dot-startup" />
              Startups
            </div>
            <div className="legend-item">
              <span className="legend-dot legend-dot-alumni" />
              Alumni
            </div>
          </div>
        </div>
        <div className="dashboard-graph-body">
          {loading ? (
            <LoadingState message="Building innovation network..." />
          ) : (
            <GraphView data={graphData} />
          )}
        </div>
      </div>

      {/* Bottom Row */}
      <div className="dashboard-bottom">
        {/* Recent Activity */}
        <div className="dashboard-panel">
          <div className="dashboard-panel-header">
            <h3>Recent Activity</h3>
            <Link to="/graph" className="dashboard-panel-link">
              View all <ArrowRight size={12} style={{ display: "inline" }} />
            </Link>
          </div>
          <div className="activity-list">
            <div className="activity-item">
              <span className="activity-dot" style={{ background: "var(--color-node-student)" }} />
              <span className="activity-text">New student profile added to the network</span>
              <span className="activity-time">2h ago</span>
            </div>
            <div className="activity-item">
              <span className="activity-dot" style={{ background: "var(--color-node-mentor)" }} />
              <span className="activity-text">Mentor-student connection established</span>
              <span className="activity-time">5h ago</span>
            </div>
            <div className="activity-item">
              <span className="activity-dot" style={{ background: "var(--color-node-startup)" }} />
              <span className="activity-text">Startup innovation score updated</span>
              <span className="activity-time">1d ago</span>
            </div>
            <div className="activity-item">
              <span className="activity-dot" style={{ background: "var(--color-accent)" }} />
              <span className="activity-text">AI recommendations recalculated</span>
              <span className="activity-time">1d ago</span>
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="dashboard-panel">
          <div className="dashboard-panel-header">
            <h3>Platform Insights</h3>
            <Link to="/recommendations" className="dashboard-panel-link">
              Details <ArrowRight size={12} style={{ display: "inline" }} />
            </Link>
          </div>
          <div className="insights-list">
            <div className="insight-item">
              <div className="insight-icon" style={{ background: "var(--color-accent-muted)", color: "var(--color-accent)" }}>
                <TrendingUp size={18} />
              </div>
              <div className="insight-content">
                <div className="insight-title">Network Growth</div>
                <div className="insight-desc">Innovation graph expanding with new connections</div>
              </div>
            </div>
            <div className="insight-item">
              <div className="insight-icon" style={{ background: "rgba(16,185,129,0.15)", color: "var(--color-success)" }}>
                <Lightbulb size={18} />
              </div>
              <div className="insight-content">
                <div className="insight-title">Top Collaborations</div>
                <div className="insight-desc">AI-matched pairs show high innovation synergy</div>
              </div>
            </div>
            <div className="insight-item">
              <div className="insight-icon" style={{ background: "rgba(99,102,241,0.15)", color: "var(--color-info)" }}>
                <Zap size={18} />
              </div>
              <div className="insight-content">
                <div className="insight-title">ML Models Active</div>
                <div className="insight-desc">Recommendation engine running at full capacity</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
