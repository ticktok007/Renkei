import { useEffect, useState } from "react";
import { Network, ZoomIn, ZoomOut, Maximize2, Filter } from "lucide-react";
import "./Graph.css";

import { getGraphData } from "../api/graph";
import { groupNodesByType } from "../utils/helpers";
import GraphView from "../components/graph/GraphView";
import LoadingState from "../components/common/LoadingState";

const Graph = () => {
  const [graphData, setGraphData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchGraph();
  }, []);

  const fetchGraph = async () => {
    try {
      const data = await getGraphData();
      setGraphData(data);

      const grouped = groupNodesByType(data?.nodes);
      setStats({
        total: data?.nodes?.length || 0,
        students: grouped.student?.length || 0,
        mentors: grouped.mentor?.length || 0,
        startups: grouped.startup?.length || 0,
        alumni: grouped.alumni?.length || 0,
        edges: data?.edges?.length || 0,
      });
    } catch (err) {
      console.error("Graph load failed:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingState message="Building innovation graph..." />;

  return (
    <div className="graph-page">
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">Graph Intelligence</h1>
        <p className="page-subtitle">
          Visualizing collaboration, mentorship, and startup ecosystems
        </p>
      </div>

      {/* Stats bar */}
      <div className="graph-stats-bar">
        <div className="graph-stat-chip">
          <span className="graph-stat-dot" style={{ background: "#6366f1" }} />
          <span className="graph-stat-label">Students</span>
          <span className="graph-stat-value">{stats.students}</span>
        </div>
        <div className="graph-stat-chip">
          <span className="graph-stat-dot" style={{ background: "#10b981" }} />
          <span className="graph-stat-label">Mentors</span>
          <span className="graph-stat-value">{stats.mentors}</span>
        </div>
        <div className="graph-stat-chip">
          <span className="graph-stat-dot" style={{ background: "#f59e0b" }} />
          <span className="graph-stat-label">Startups</span>
          <span className="graph-stat-value">{stats.startups}</span>
        </div>
        <div className="graph-stat-chip">
          <span className="graph-stat-dot" style={{ background: "#ef4444" }} />
          <span className="graph-stat-label">Alumni</span>
          <span className="graph-stat-value">{stats.alumni}</span>
        </div>
        <div className="graph-stat-chip graph-stat-chip-accent">
          <Network size={14} />
          <span className="graph-stat-label">Connections</span>
          <span className="graph-stat-value">{stats.edges}</span>
        </div>
      </div>

      {/* Graph panel */}
      <div className="graph-panel">
        <div className="graph-panel-header">
          <div className="graph-panel-title">
            <Network size={16} />
            <span>Innovation Network</span>
          </div>
          <div className="graph-panel-info">
            <span>{stats.total} nodes</span>
            <span className="graph-panel-separator">|</span>
            <span>{stats.edges} edges</span>
          </div>
        </div>
        <div className="graph-panel-body">
          <GraphView data={graphData} height={540} />
        </div>
      </div>

      {/* Legend */}
      <div className="graph-legend-panel">
        <h3>Network Legend</h3>
        <div className="graph-legend-grid">
          <div className="graph-legend-item">
            <span className="graph-legend-dot" style={{ background: "#6366f1" }} />
            <div className="graph-legend-info">
              <span className="graph-legend-type">Student</span>
              <span className="graph-legend-desc">Active campus innovators</span>
            </div>
          </div>
          <div className="graph-legend-item">
            <span className="graph-legend-dot" style={{ background: "#10b981" }} />
            <div className="graph-legend-info">
              <span className="graph-legend-type">Mentor</span>
              <span className="graph-legend-desc">Industry professionals guiding talent</span>
            </div>
          </div>
          <div className="graph-legend-item">
            <span className="graph-legend-dot" style={{ background: "#f59e0b" }} />
            <div className="graph-legend-info">
              <span className="graph-legend-type">Startup</span>
              <span className="graph-legend-desc">Emerging innovation ventures</span>
            </div>
          </div>
          <div className="graph-legend-item">
            <span className="graph-legend-dot" style={{ background: "#ef4444" }} />
            <div className="graph-legend-info">
              <span className="graph-legend-type">Alumni</span>
              <span className="graph-legend-desc">Graduated network contributors</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Graph;
