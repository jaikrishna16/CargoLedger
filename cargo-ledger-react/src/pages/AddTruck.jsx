import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddTruck.css";

function AddTruck() {

    const navigate = useNavigate();

    const [regNo, setRegNo] = useState("");
    const [details, setDetails] = useState("");
    const [available, setAvailable] = useState(false);
    const [truckType, setTruckType] = useState("");
    const [maxWeight, setMaxWeight] = useState("");

    const handleCreateTruck = async (e) => {
        e.preventDefault();

        const truck = {
            regNo: regNo,
            details: details,
            available: available,
            truckType: truckType,
            maxWeight: Number(maxWeight)
        };

        try {
            const response = await fetch("http://localhost:8080/api/trucks", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(truck)
            });

            if (response.ok) {
                alert("Truck added successfully!");
                navigate("/alltrucks");
            } else {
                alert("Failed to add truck!");
            }

        } catch (error) {
            console.log(error);
            alert("Server error");
        }
    };

    return (
        <div className="add-page">

            <form className="add-form" onSubmit={handleCreateTruck}>

                <h1 className="add-title">Add Truck</h1>

                <input
                    className="add-input"
                    type="text"
                    placeholder="Registration No"
                    value={regNo}
                    onChange={(e) => setRegNo(e.target.value)}
                />

                <input
                    className="add-input"
                    type="text"
                    placeholder="Details"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                />

                <input
                    className="add-input"
                    type="text"
                    placeholder="Truck Type"
                    value={truckType}
                    onChange={(e) => setTruckType(e.target.value)}
                />

                <input
                    className="add-input"
                    type="number"
                    placeholder="Max Weight"
                    value={maxWeight}
                    onChange={(e) => setMaxWeight(e.target.value)}
                />

                <label className="checkbox-group">
                    Available
                    <input
                        type="checkbox"
                        checked={available}
                        onChange={(e) => setAvailable(e.target.checked)}
                    />
                </label>

                <button className="add-btn" type="submit">
                    Add Truck
                </button>

            </form>

        </div>
    );
}

export default AddTruck;