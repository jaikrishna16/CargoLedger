import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./EditDriver.css";

function EditDriver() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [driver, setDriver] = useState({
        driver_name: "",
        driver_details: "",
        driver_phone: "",
        no_loads: 0,
        isAvailable: false
    });

    useEffect(() => {
        fetchDriver();
    }, []);

    const fetchDriver = async () => {
        try {
            const response = await fetch(
                `http://localhost:8080/api/drivers/${id}`
            );

            const data = await response.json();
            setDriver(data);

        } catch (error) {
            console.log(error);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setDriver({
            ...driver,
            [name]: type === "checkbox" ? checked : value
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `http://localhost:8080/api/drivers/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(driver)
                }
            );

            if (response.ok) {
                alert("Driver Updated Successfully");
                navigate("/alldrivers");
            }

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="edit-driver-page">

            <form className="edit-driver-form" onSubmit={handleUpdate}>

                <h1 className="edit-driver-title">Edit Driver</h1>

                <input
                    className="edit-driver-input"
                    type="text"
                    name="driver_name"
                    placeholder="Driver Name"
                    value={driver.driver_name}
                    onChange={handleChange}
                />

                <input
                    className="edit-driver-input"
                    type="text"
                    name="driver_details"
                    placeholder="Details"
                    value={driver.driver_details}
                    onChange={handleChange}
                />

                <input
                    className="edit-driver-input"
                    type="text"
                    name="driver_phone"
                    placeholder="Phone"
                    value={driver.driver_phone}
                    onChange={handleChange}
                />

                <input
                    className="edit-driver-input"
                    type="number"
                    name="no_loads"
                    placeholder="No Loads"
                    value={driver.no_loads}
                    onChange={handleChange}
                />

                <label className="checkbox-group">
                    Available
                    <input
                        type="checkbox"
                        name="isAvailable"
                        checked={driver.isAvailable}
                        onChange={handleChange}
                    />
                </label>

                <button className="update-driver-btn" type="submit">
                    Update Driver
                </button>

            </form>

        </div>
    );
}

export default EditDriver;