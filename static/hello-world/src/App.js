import React, { useEffect, useState } from "react";
import { view, invoke } from "@forge/bridge";

function App() {
  const [issueKey, setIssueKey] = useState("");
  const [targetProject, setTargetProject] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadContext = async () => {
      try {
        const context = await view.getContext();

        if (context?.extension?.issue?.key) {
          setIssueKey(context.extension.issue.key);
        }
      } catch (error) {
        console.error("Error loading context:", error);
        setMessage("Failed to load issue context.");
      }
    };

    loadContext();
  }, []);

  const handleClone = async () => {
    try {
      if (!targetProject.trim()) {
        setMessage("Please enter a target project key.");
        return;
      }

      setLoading(true);
      setMessage("");

      const result = await invoke("cloneIssue", {
        issueKey,
        targetProject,
      });

      setMessage(`Issue cloned successfully: ${result.key}`);
    } catch (error) {
      console.error(error);
      setMessage("Error while cloning issue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Clone Issue</h2>

      <div style={{ marginBottom: "15px" }}>
        <label>
          <strong>Current Issue:</strong>
        </label>
        <br />
        <input
          type="text"
          value={issueKey}
          readOnly
          style={{
            width: "300px",
            padding: "8px",
            marginTop: "5px",
          }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>
          <strong>Target Project Key:</strong>
        </label>
        <br />
        <input
          type="text"
          placeholder="Enter Project Key (e.g. DEV)"
          value={targetProject}
          onChange={(e) => setTargetProject(e.target.value.toUpperCase())}
          style={{
            width: "300px",
            padding: "8px",
            marginTop: "5px",
          }}
        />
      </div>

      <button
        onClick={handleClone}
        disabled={loading}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        {loading ? "Cloning..." : "Clone Issue"}
      </button>

      {message && (
        <div
          style={{
            marginTop: "20px",
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "4px",
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}

export default App;