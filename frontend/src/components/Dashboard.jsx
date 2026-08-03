import { useState } from "react";
import ActivityLog from "./ActivityLog";
import "./Dashboard.css";
import ProductList from "./ProductList";

export default function Dashboard({ currentUser, token, onLogout }) {
  const [activeTab, setActiveTab] = useState("products");

  return (
    <div className="dashboard">
      <div className="top-bar">
        <div className="dashboard-title">
          <h2 className="section-title">Catalog Management</h2>

          <div className="user-info">
            <span>Role: {currentUser?.role}</span>
          </div>
        </div>

        <div className="dashboard-actions">
          <button
            className={`btn ${
              activeTab === "products" ? "btn-primary" : "btn-secondary"
            }`}
            onClick={() => setActiveTab("products")}
          >
            Products
          </button>

          <button
            className={`btn ${
              activeTab === "logs" ? "btn-primary" : "btn-secondary"
            }`}
            onClick={() => setActiveTab("logs")}
          >
            Activity Log
          </button>

          <button className="btn btn-secondary" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>

      {activeTab === "products" ? (
        <ProductList currentUser={currentUser} token={token} />
      ) : (
        <ActivityLog token={token} />
      )}
    </div>
  );
}
