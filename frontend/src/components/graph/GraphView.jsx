import React, { useEffect, useState, useRef, useCallback } from "react";
import ForceGraph2D from "react-force-graph-2d";

import { getGraphData } from "../../api/graph";

const NODE_COLORS = {
  student: "#6366f1",
  mentor: "#10b981",
  startup: "#f59e0b",
  alumni: "#ef4444",
};

const GraphView = ({ data: externalData, height = 500 }) => {
  const graphRef = useRef();
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const [loading, setLoading] = useState(!externalData);
  const [error, setError] = useState(null);
  const [hoveredNode, setHoveredNode] = useState(null);

  // If data is passed as a prop, use it. Otherwise fetch it.
  useEffect(() => {
    if (externalData) {
      setGraphData({
        nodes: (externalData.nodes || []).map((n) => ({ ...n })),
        links: (externalData.edges || externalData.links || []).map((e) => ({
          source: e.source,
          target: e.target,
          ...e,
        })),
      });
      setLoading(false);
      return;
    }

    const fetchGraph = async () => {
      try {
        const raw = await getGraphData();
        setGraphData({
          nodes: (raw.nodes || []).map((n) => ({ ...n })),
          links: (raw.edges || []).map((e) => ({
            source: e.source,
            target: e.target,
            ...e,
          })),
        });
      } catch (err) {
        console.error(err);
        setError("Failed to load graph data");
      } finally {
        setLoading(false);
      }
    };

    fetchGraph();
  }, [externalData]);

  const nodeColor = useCallback((node) => {
    return NODE_COLORS[node.type] || "#64748b";
  }, []);

  const paintNode = useCallback(
    (node, ctx, globalScale) => {
      const label = node.label || node.id;
      const isHovered = hoveredNode?.id === node.id;
      const radius = isHovered ? 8 : 5;

      // Glow
      if (isHovered) {
        ctx.shadowBlur = 16;
        ctx.shadowColor = nodeColor(node);
      }

      // Node circle
      ctx.fillStyle = nodeColor(node);
      ctx.beginPath();
      ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
      ctx.fill();

      // Reset shadow
      ctx.shadowBlur = 0;

      // Border ring
      ctx.strokeStyle = isHovered ? "#ffffff" : "rgba(255,255,255,0.15)";
      ctx.lineWidth = isHovered ? 1.5 : 0.5;
      ctx.beginPath();
      ctx.arc(node.x, node.y, radius + 1, 0, 2 * Math.PI);
      ctx.stroke();

      // Label
      const fontSize = Math.max(10 / globalScale, 3);
      ctx.font = `${isHovered ? "600" : "400"} ${fontSize}px Inter, system-ui, sans-serif`;
      ctx.fillStyle = isHovered ? "#f1f5f9" : "rgba(148,163,184,0.8)";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(label, node.x + radius + 4, node.y);
    },
    [hoveredNode, nodeColor]
  );

  const paintLink = useCallback((link, ctx) => {
    ctx.strokeStyle = "rgba(14, 165, 233, 0.12)";
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.moveTo(link.source.x, link.source.y);
    ctx.lineTo(link.target.x, link.target.y);
    ctx.stroke();
  }, []);

  if (loading) {
    return (
      <div className="graph-view-loading">
        <div className="loading-state-spinner">
          <div className="loading-state-ring" />
        </div>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.875rem" }}>
          Building innovation network...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: 40, textAlign: "center", color: "var(--color-danger)" }}>
        {error}
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height,
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        background: "var(--color-bg-primary)",
      }}
    >
      <ForceGraph2D
        ref={graphRef}
        graphData={graphData}
        nodeLabel=""
        backgroundColor="#020617"
        nodeCanvasObject={paintNode}
        linkCanvasObject={paintLink}
        linkDirectionalParticles={1}
        linkDirectionalParticleWidth={1.5}
        linkDirectionalParticleColor={() => "rgba(14,165,233,0.4)"}
        linkDirectionalParticleSpeed={0.003}
        onNodeHover={(node) => setHoveredNode(node || null)}
        cooldownTicks={120}
        d3AlphaDecay={0.03}
        d3VelocityDecay={0.3}
        warmupTicks={50}
        width={undefined}
        height={height}
      />
    </div>
  );
};

export default GraphView;
