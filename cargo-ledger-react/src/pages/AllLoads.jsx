import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AllLoads.css";

function AllLoads() {
    const [loads, setLoads] = useState([]);
    const [loadId, setLoadId] = useState("");
    const [unassignedOnly, setUnassignedOnly] = useState(false);

    const [driverInputs, setDriverInputs] = useState({});
    const [truckInputs, setTruckInputs] = useState({});
    const [completedIds, setCompletedIds] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        fetchLoads();
    }, [unassignedOnly]);

    const fetchLoads = async () => {
        try {
            const url = unassignedOnly
                ? "http://localhost:8080/api/loads/assignable"
                : "http://localhost:8080/api/loads";

            const res = await fetch(url);
            const data = await res.json();
            setLoads(Array.isArray(data) ? data : []);
        } catch (err) {
            console.log(err);
        }
    };

    const searchById = async () => {
        if (!loadId.trim()) {
            fetchLoads();
            return;
        }

        try {
            const res = await fetch(`http://localhost:8080/api/loads/${loadId}`);

            if (!res.ok) {
                alert("Load not found");
                setLoads([]);
                return;
            }

            const data = await res.json();
            setLoads([data]);
        } catch (err) {
            console.log(err);
        }
    };

    const assignDriver = async (id) => {
        const driverId = driverInputs[id];

        try {
            const res = await fetch(
                `http://localhost:8080/api/loads/${id}/assign-driver/${driverId}`,
                { method: "PUT" }
            );

            if (res.ok) {
                alert("Driver Assigned");
                fetchLoads();
            } else {
                alert("Driver not available");
            }
        } catch (err) {
            console.log(err);
        }
    };

    const assignTruck = async (id) => {
        const truckId = truckInputs[id];

        try {
            const res = await fetch(
                `http://localhost:8080/api/loads/${id}/assign-truck/${truckId}`,
                { method: "PUT" }
            );

            if (res.ok) {
                alert("Truck Assigned");
                fetchLoads();
            } else {
                alert("Truck not available");
            }
        } catch (err) {
            console.log(err);
        }
    };

    const deleteLoad = async (id) => {
        try {
            const res = await fetch(`http://localhost:8080/api/loads/${id}`, {
                method: "DELETE",
            });

            if (res.ok) {
                alert("Load Deleted");
                fetchLoads();
            }
        } catch (err) {
            console.log(err);
        }
    };

    const completeLoad = async (id) => {
    try {
        const res = await fetch(
            `http://localhost:8080/api/loads/${id}/complete`,
            { method: "PUT" }
        );

        if (res.ok) {
            alert("Load Completed");
            setCompletedIds((prev) => [...prev, id]);
            fetchLoads();
        }
        } catch (err) {
        console.log(err);
        }
    };

    return (
        <div className="load-page">
            <div className="load-header">
                <h1 className="load-title">All Loads</h1>

                <div className="load-search-box">
                    <input
                        type="number"
                        placeholder="Enter Load ID"
                        value={loadId}
                        onChange={(e) => setLoadId(e.target.value)}
                    />

                    <div className="search-btns">
                        <button onClick={searchById}>Search</button>
                        <button onClick={fetchLoads}>Reset</button>
                    </div>

                    <div className="checkbox-box">
                        <input
                            type="checkbox"
                            checked={unassignedOnly}
                            onChange={(e) => setUnassignedOnly(e.target.checked)}
                        />
                        <label>Unassigned Loads</label>
                    </div>
                </div>
            </div>

            <div className="load-container">
                {loads.length > 0 ? (
                    loads.map((load) => {
                        const driverMissing = !load.driver;
                        const truckMissing = !load.truck;

                        return (
                            <div key={load.loadId} className="load-card">
                                <h2>{load.load_type}</h2>

                                <p><b>From:</b> {load.starting_point}</p>
                                <p><b>To:</b> {load.destination}</p>
                                <p><b>Weight:</b> {load.approx_weight}</p>
                                <p><b>Income:</b> ₹{load.income}</p>

                                <p>
                                    <b>Date:</b>{" "}
                                    {new Date(load.load_date).toLocaleDateString()}
                                </p>

                                <button
                                    className="edit-btn"
                                    onClick={() => navigate(`/editload/${load.loadId}`)}
                                >
                                    Edit Load
                                </button>

                                <div className="assign-box">
                                    <button onClick={() => deleteLoad(load.loadId)}>
                                        Delete
                                    </button>

                                    {!completedIds.includes(load.loadId) && (
                                    <button onClick={() => completeLoad(load.loadId)}>
                                    Complete
                                    </button>
                                    )}
                                </div>

                                {driverMissing && (
                                    <div className="assign-box">
                                        <input
                                            placeholder="Driver ID"
                                            value={driverInputs[load.loadId] || ""}
                                            onChange={(e) =>
                                                setDriverInputs({
                                                    ...driverInputs,
                                                    [load.loadId]: e.target.value,
                                                })
                                            }
                                        />
                                        <button onClick={() => assignDriver(load.loadId)}>
                                            Assign Driver
                                        </button>
                                    </div>
                                )}

                                {truckMissing && (
                                    <div className="assign-box">
                                        <input
                                            placeholder="Truck ID"
                                            value={truckInputs[load.loadId] || ""}
                                            onChange={(e) =>
                                                setTruckInputs({
                                                    ...truckInputs,
                                                    [load.loadId]: e.target.value,
                                                })
                                            }
                                        />
                                        <button onClick={() => assignTruck(load.loadId)}>
                                            Assign Truck
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })
                ) : (
                    <h2 className="no-loads">No Loads Found</h2>
                )}
            </div>
        </div>
    );
}

export default AllLoads;