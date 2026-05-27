import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./EditLoad.css";

function EditLoad() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [load, setLoad] = useState({
        load_type: "",
        starting_point: "",
        destination: "",
        approx_weight: "",
        income: ""
    });

    useEffect(() => {
        fetchLoad();
    }, []);

    const fetchLoad = async () => {
        try {
            const response = await fetch(`http://localhost:8080/api/loads/${id}`);
            const data = await response.json();
            setLoad(data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setLoad({
            ...load,
            [name]: value
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `http://localhost:8080/api/loads/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(load)
                }
            );

            if (response.ok) {
                alert("Load Updated");
                navigate("/allloads");
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="load-form-page">
            <form className="load-form" onSubmit={handleUpdate}>
                <h1>Edit Load</h1>

                <input
                    name="load_type"
                    value={load.load_type}
                    onChange={handleChange}
                    placeholder="Enter load type"
                />

                <input
                    name="starting_point"
                    value={load.starting_point}
                    onChange={handleChange}
                    placeholder="Enter starting point"
                />

                <input
                    name="destination"
                    value={load.destination}
                    onChange={handleChange}
                    placeholder="Enter destination"
                />

                <input
                    name="approx_weight"
                    value={load.approx_weight}
                    onChange={handleChange}
                    placeholder="Enter approximate weight"
                />

                <input
                    name="income"
                    value={load.income}
                    onChange={handleChange}
                    placeholder="Enter income"
                />

                <button type="submit">Update Load</button>
            </form>
        </div>
    );
}

export default EditLoad;