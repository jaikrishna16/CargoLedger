import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RevenueTracker from "./RevenueTracker";
import "./AdminDashboard.css";

function AdminDashboard() {

    const navigate = useNavigate();

    const [showRevenue, setShowRevenue] = useState(false);

    return (
        <div className="admin-page">

            <div className="admin-header">

                <h1 className="admin-title">
                    Welcome Admin
                </h1>

                <button
                    className="revenue-btn"
                    onClick={() => setShowRevenue(!showRevenue)}
                >
                    Revenue Tracker
                </button>

            </div>

            <div className="admin-grid">

                <div className="admin-row">

                    <div
                        className="admin-card"
                        onClick={() => navigate("/alltrucks")}
                    >
                        <h2>Manage Trucks</h2>
                    </div>

                    <div
                        className="admin-card"
                        onClick={() => navigate("/addtruck")}
                    >
                        <h2>Add Truck</h2>
                    </div>

                </div>

                <div className="admin-row">

                    <div
                        className="admin-card"
                        onClick={() => navigate("/alldrivers")}
                    >
                        <h2>Manage Drivers</h2>
                    </div>

                    <div
                        className="admin-card"
                        onClick={() => navigate("/adddriver")}
                    >
                        <h2>Add Driver</h2>
                    </div>

                </div>

                <div className="admin-row">

                    <div
                        className="admin-card"
                        onClick={() => navigate("/allloads")}
                    >
                        <h2>Manage Loads</h2>
                    </div>

                    <div
                        className="admin-card"
                        onClick={() => navigate("/addload")}
                    >
                        <h2>Add Load</h2>
                    </div>

                </div>

            </div>

            {showRevenue && (
                <div className="revenue-section">
                    <RevenueTracker />
                </div>
            )}

        </div>
    );
}

export default AdminDashboard;