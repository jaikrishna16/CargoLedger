import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./EditTruck.css";

function EditTruck() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [truck, setTruck] = useState({
        truckType: "",
        details: "",
        regNo: "",
        maxWeight: "",
        available: false
    });

    useEffect(() => {
        fetchTruck();
    }, []);

    const fetchTruck = async () => {

        try {

            const response = await fetch(
                `http://localhost:8080/api/trucks/${id}`
            );

            const data = await response.json();

            setTruck(data);

        } catch (error) {

            console.log(error);
        }
    };

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setTruck({
            ...truck,
            [name]: type === "checkbox"
                ? checked
                : value
        });
    };

    const handleUpdate = async (e) => {

        e.preventDefault();

        try {

            const response = await fetch(
                `http://localhost:8080/api/trucks/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(truck)
                }
            );

            if (response.ok) {

                alert("Truck Updated");

                navigate("/alltrucks");
            }

        } catch (error) {

            console.log(error);
        }
    };

    return (

        <div className="edit-page">

            <form
                className="edit-form"
                onSubmit={handleUpdate}
            >

                <h1 className="edit-title">
                    Edit Truck
                </h1>

                <input
                    className="edit-input"
                    type="text"
                    name="truckType"
                    placeholder="Truck Type"
                    value={truck.truckType}
                    onChange={handleChange}
                />

                <input
                    className="edit-input"
                    type="text"
                    name="details"
                    placeholder="Details"
                    value={truck.details}
                    onChange={handleChange}
                />

                <input
                    className="edit-input"
                    type="text"
                    name="regNo"
                    placeholder="Registration No"
                    value={truck.regNo}
                    onChange={handleChange}
                />

                <input
                    className="edit-input"
                    type="number"
                    name="maxWeight"
                    placeholder="Max Weight"
                    value={truck.maxWeight}
                    onChange={handleChange}
                />

                <label className="checkbox-group">

                    Available

                    <input
                        type="checkbox"
                        name="available"
                        checked={truck.available}
                        onChange={handleChange}
                    />

                </label>

                <button
                    className="update-btn"
                    type="submit"
                >
                    Update Truck
                </button>

            </form>

        </div>
    );
}

export default EditTruck;