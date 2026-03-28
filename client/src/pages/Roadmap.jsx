import { useEffect, useState } from "react";
import Navbar from "../components/common/Navbar";
import Card from "../components/common/Card";
import RoadmapTopicSelector from "../components/roadmap/RoadmapTopicSelector";
import RoadmapStats         from "../components/roadmap/RoadmapStats";
import RoadmapNodeCard      from "../components/roadmap/RoadmapNodeCard";
import RoadmapEmpty         from "../components/roadmap/RoadmapEmpty";
import useRoadmap           from "../hooks/useRoadmap";
import { pageWrapper, container } from "../styles/layout";
import { pageHeading, pageSubtext } from "../styles/typography";

const Roadmap = () => {
  const [topic, setTopic]          = useState("dsa");
  const { roadmap, loading, fetchByTopic, toggleNode } = useRoadmap();

  useEffect(() => { fetchByTopic(topic); }, [topic]);

  const sortedNodes = roadmap?.nodes
    ? [...roadmap.nodes].sort((a, b) => a.order - b.order)
    : [];

  return (
    <div style={pageWrapper}>
      <Navbar />
      <div style={container}>

        <div>
          <h1 style={pageHeading}>Learning Roadmaps</h1>
          <p style={pageSubtext}>
            Follow a structured path — click the circle on any node to mark it complete
          </p>
        </div>

        <Card>
          <RoadmapTopicSelector selected={topic} onSelect={setTopic} />
        </Card>

        {loading ? (
          <p style={{ color: "var(--text-muted)" }}>Loading roadmap...</p>
        ) : !roadmap ? (
          <RoadmapEmpty topic={topic} />
        ) : (
          <>
            <RoadmapStats roadmap={roadmap} />

            <div style={styles.nodes}>
              {sortedNodes.map((node, i) => (
                <RoadmapNodeCard
                  key={node._id}
                  node={node}
                  index={i}
                  onToggle={() => toggleNode(roadmap._id, node._id)}
                  isLast={i === sortedNodes.length - 1}
                />
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  );
};

const styles = {
  nodes: { display: "flex", flexDirection: "column", gap: "0" },
};

export default Roadmap;