import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddDriver.css";

function AddDriver() {
    const navigate = useNavigate();

    const [driver, setDriver] = useState({
        driver_name: "",
        driver_details: "",
        driver_phone: "",
        no_loads: 0,
        available: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setDriver({
            ...driver,
            [name]: type === "checkbox" ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:8080/api/drivers/adddriver", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(driver)
            });

            if (response.ok) {
                alert("Driver Added Successfully");
                navigate("/alldrivers");
            } else {
                alert("Failed to add driver");
            }
        } catch (error) {
            console.log(error);
            alert("Server error");
        }
    };

    return (
        <div className="add-driver-page">
            <form className="add-driver-form" onSubmit={handleSubmit}>
                <h1 className="add-driver-title">Add Driver</h1>

                <input
                    className="add-driver-input"
                    type="text"
                    name="driver_name"
                    placeholder="Driver Name"
                    value={driver.driver_name}
                    onChange={handleChange}
                    required
                />

                <input
                    className="add-driver-input"
                    type="text"
                    name="driver_details"
                    placeholder="Driver Details"
                    value={driver.driver_details}
                    onChange={handleChange}
                />

                <input
                    className="add-driver-input"
                    type="text"
                    name="driver_phone"
                    placeholder="Phone Number"
                    value={driver.driver_phone}
                    onChange={handleChange}
                    required
                />

                <input
                    className="add-driver-input"
                    type="number"
                    name="no_loads"
                    placeholder="No of Loads"
                    value={driver.no_loads}
                    onChange={handleChange}
                />

                <label className="checkbox-group">
                    Available
                    <input
                        type="checkbox"
                        name="available"
                        checked={driver.available}
                        onChange={handleChange}
                    />
                </label>

                <button className="add-driver-btn" type="submit">
                    Create Driver
                </button>
            </form>
        </div>
    );
}

export default AddDriver;