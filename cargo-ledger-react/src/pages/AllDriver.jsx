import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AllDriver.css";

function Drivers() {

    const [drivers, setDrivers] = useState([]);
    const [filteredDrivers, setFilteredDrivers] = useState([]);
    const [sortOption, setSortOption] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        fetchDrivers();
    }, []);

    const fetchDrivers = async () => {
        try {
            const response = await fetch("http://localhost:8080/api/drivers");
            const data = await response.json();

            setDrivers(data);
            setFilteredDrivers(data);

        } catch (error) {
            console.log(error);
        }
    };

    const handleEdit = (id) => {
        navigate(`/editdriver/${id}`);
    };

    const handleDelete = async (id) => {
        try {
            const response = await fetch(
                `http://localhost:8080/api/drivers/${id}`,
                { method: "DELETE" }
            );

            if (response.ok) {
                alert("Driver Deleted");
                fetchDrivers();
            }
        } catch (error) {
            console.log(error);
        }
    };

    const handleSort = (value) => {
        setSortOption(value);

        if (value === "") {
            setFilteredDrivers(drivers);
        }

        else if (value === "availability") {
            const filtered = drivers.filter(d => d.available === true);
            setFilteredDrivers(filtered);
        }

        else if (value === "id") {
            const sorted = [...drivers].sort((a, b) => a.driver_id - b.driver_id);
            setFilteredDrivers(sorted);
        }
    };

    return (
        <div className="driver-page">

            <div className="driver-header">

                <h1 className="driver-title">Drivers</h1>

                <div className="sort-card">
                    <label>Sort By</label>

                    <select value={sortOption} onChange={(e) => handleSort(e.target.value)}>
                        <option value="">All</option>
                        <option value="availability">Availability</option>
                        <option value="id">Driver ID</option>
                    </select>
                </div>

            </div>

            <div className="driver-container">

                {filteredDrivers.length > 0 ? (

                    filteredDrivers.map((driver) => (

                        <div
                            key={driver.driver_id}
                            className="driver-card"
                        >

                            <h2>{driver.driver_name}</h2>

                            <p><b>Details:</b> {driver.driver_details}</p>
                            <p><b>Phone:</b> {driver.driver_phone}</p>
                            <p><b>Loads:</b> {driver.no_loads}</p>

                            <p>
                                <b>Status:</b>{" "}
                                {driver.available ? "Available" : "Not Available"}
                            </p>

                            <div className="driver-button">

                                <button
                                    className="driver-btn"
                                    onClick={() => handleEdit(driver.driver_id)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="driver-btn"
                                    onClick={() => handleDelete(driver.driver_id)}
                                >
                                    Delete
                                </button>

                            </div>

                        </div>
                    ))

                ) : (
                    <h2 className="no-drivers">No Drivers Found</h2>
                )}

            </div>

        </div>
    );
}

export default Drivers;