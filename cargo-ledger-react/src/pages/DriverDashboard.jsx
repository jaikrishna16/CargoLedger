import { useState } from "react";
import "./DriverDashboard.css";

function DriverDashboard() {
    const [driverId, setDriverId] = useState("");
    const [driver, setDriver] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [wages, setWages] = useState(0);

    const fetchDriver = async () => {
        if (!driverId.trim()) return;

        try {
            const res = await fetch(
                `http://localhost:8080/api/drivers/${driverId}`
            );

            if (!res.ok) {
                alert("Driver not found");
                setDriver(null);
                return;
            }

            const data = await res.json();
            setDriver(data);

            fetchWages(driverId);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchWages = async (id) => {
        try {
            const res = await fetch(
                `http://localhost:8080/api/drivers/wages/${id}`
            );

            if (res.ok) {
                const data = await res.json();
                setWages(data);
            }
        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setDriver((prev) => ({
            ...prev,
            [name]: value
        }));
    };
    

    return (
        <div className="driver-dashboard">

            <h1 className="driver-title">Driver Dashboard</h1>

            <div className="driver-search">
                <input
                    type="number"
                    placeholder="Enter Driver ID"
                    value={driverId}
                    onChange={(e) => setDriverId(e.target.value)}
                />

                <button onClick={fetchDriver}>Search</button>
            </div>

            {driver && (
                <div className="driver-card">

                    <h2>Driver Details</h2>

                    <div className="field">
                        <label>Name</label>

                        {editMode ? (
                            <input
                                name="driver_name"
                                value={driver.driver_name || ""}
                                onChange={handleChange}
                            />
                        ) : (
                            <p>{driver.driver_name}</p>
                        )}
                    </div>

                    <div className="field">
                        <label>Phone</label>

                        {editMode ? (
                            <input
                                name="driver_phone"
                                value={driver.driver_phone || ""}
                                onChange={handleChange}
                            />
                        ) : (
                            <p>{driver.driver_phone}</p>
                        )}
                    </div>

                    <div className="field">
                        <label>Details</label>

                        {editMode ? (
                            <input
                                name="driver_details"
                                value={driver.driver_details || ""}
                                onChange={handleChange}
                            />
                        ) : (
                            <p>{driver.driver_details}</p>
                        )}
                    </div>

                    <div className="field">
                        <label>Availability</label>
                        <p>
                            {driver.available ? "Available" : "Not Available"}
                        </p>
                    </div>

                    <div className="field">
                        <label>Wages</label>
                        <p>{wages}</p>
                    </div>

                    <div className="field">
                        <label>No of Loads</label>
                        <p>{driver.no_loads}</p>
                    </div>

                </div>
            )}
        </div>
    );
}

export default DriverDashboard;