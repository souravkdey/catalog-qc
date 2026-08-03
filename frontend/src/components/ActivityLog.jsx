import axios from "axios";
import { useEffect, useState } from "react";
import "./ActivityLog.css";

export default function ActivityLog({ token }) {
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/logs`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setLogs(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load activity log");
      } finally {
        setIsLoading(false);
      }
    };

    fetchLogs();
  }, [token]);

  const getProductTitle = (log) => {
    return (
      log.changes?.after?.title ||
      log.changes?.before?.title ||
      "Unknown Product"
    );
  };

  const getUserEmail = (log) => {
    return log.user?.email || "Unknown User";
  };

  const getDescription = (log) => {
    if (log.action === "CREATE") {
      return "Product created.";
    }

    if (log.action === "DELETE") {
      return "Product archived.";
    }

    const before = log.changes?.before || {};
    const after = log.changes?.after || {};

    const changes = [];

    if (before.title !== after.title) {
      changes.push(`Title: "${before.title}" → "${after.title}"`);
    }

    if (before.sku !== after.sku) {
      changes.push(`SKU: "${before.sku}" → "${after.sku}"`);
    }

    return changes.length > 0 ? changes.join(" • ") : "Product updated.";
  };

  if (isLoading) {
    return <h2>Loading activity log...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="activity-log">
      <h2 className="section-title">Activity Log</h2>

      {logs.length === 0 ? (
        <p>No activity recorded yet.</p>
      ) : (
        <div className="log-list">
          {logs.map((log) => (
            <div key={log._id} className="log-card">
              <div className="log-header">
                <span className={`log-action ${log.action.toLowerCase()}`}>
                  {log.action}
                </span>

                <span className="log-time">
                  {new Date(log.createdAt).toLocaleString()}
                </span>
              </div>

              <p className="log-user">
                <strong>By:</strong> {getUserEmail(log)}
              </p>

              <p className="log-product">
                <strong>Product:</strong> {getProductTitle(log)}
              </p>

              <p className="log-description">{getDescription(log)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
