import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddLoad.css";

function AddLoad() {
    const navigate = useNavigate();

    const [load, setLoad] = useState({
        load_type: "",
        starting_point: "",
        destination: "",
        approx_weight: "",
        income: "",
        load_date: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setLoad((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:8080/api/loads", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(load)
            });

            if (response.ok) {
                alert("Load Added Successfully");
                navigate("/allloads");
            } else {
                alert("Failed to add load");
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="load-form-page">
            <form className="load-form" onSubmit={handleSubmit}>
                <h1>Add Load</h1>

                <input
                    name="load_type"
                    placeholder="Load Type"
                    value={load.load_type}
                    onChange={handleChange}
                />

                <input
                    name="starting_point"
                    placeholder="Starting Point"
                    value={load.starting_point}
                    onChange={handleChange}
                />

                <input
                    name="destination"
                    placeholder="Destination"
                    value={load.destination}
                    onChange={handleChange}
                />

                <input
                    name="approx_weight"
                    placeholder="Weight"
                    value={load.approx_weight}
                    onChange={handleChange}
                />

                <input
                    name="income"
                    placeholder="Income"
                    value={load.income}
                    onChange={handleChange}
                />

                <input
                    type="date"
                    name="load_date"
                    value={load.load_date}
                    onChange={handleChange}
                />

                <button type="submit">Create Load</button>
            </form>
        </div>
    );
}

export default AddLoad;