import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AllTrucks.css";

function AllTrucks() {

    const [trucks, setTrucks] = useState([]);
    const [filteredTrucks, setFilteredTrucks] = useState([]);
    const [sortOption, setSortOption] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        fetchTrucks();
    }, []);

    const handleEdit = (id) =>{
        navigate(`/edittruck/${id}`);
    }

    const handleDelete = async (id) => {
    try {
        const response = await fetch(
            `http://localhost:8080/api/trucks/${id}`,
            {
                method: "DELETE"
            }
        );

        if (response.ok) {
            alert("Truck Deleted");
            fetchTrucks();
        } else {
            alert("Delete failed");
        }

    } catch (error) {
        console.log(error);
    }
};

    const fetchTrucks = async () => {

        try {

            const response = await fetch(
                "http://localhost:8080/api/trucks"
            );

            const data = await response.json();

            console.log(data);

            setTrucks(data);
            setFilteredTrucks(data);

        } catch (error) {

            console.log(error);
        }
    };

    const handleSort = (value) => {

        setSortOption(value);

        if (value === "") {

            setFilteredTrucks(trucks);
        }

        else if (value === "availability") {

            const availableTrucks = trucks.filter(
                (truck) =>
                    truck.available === true ||
                    truck.available === 1
            );

            setFilteredTrucks(availableTrucks);
        }

        else if (value === "type") {

            const truckType = prompt(
                "Enter Truck Type"
            );

            if (truckType) {

                const filtered = trucks.filter(
                    (truck) =>
                        truck.truckType
                            .toLowerCase()
                            .includes(
                                truckType.toLowerCase()
                            )
                );

                setFilteredTrucks(filtered);
            }
        }

        else if (value === "id") {

            const truckId = prompt(
                "Enter Truck ID"
            );

            if (truckId) {

                const filtered = trucks.filter(
                    (truck) =>
                        truck.id === Number(truckId)
                );

                setFilteredTrucks(filtered);
            }
        }
    };

    return (

        <div className="truck-page">

            <div className="truck-header">

                <h1 className="truck-title">
                    Trucks
                </h1>

                <div className="sort-card">

                    <label>Sort By</label>

                    <select
                        value={sortOption}
                        onChange={(e) =>
                            handleSort(e.target.value)
                        }
                    >

                        <option value="">
                            All Trucks
                        </option>

                        <option value="availability">
                            Availability
                        </option>

                        <option value="type">
                            Truck Type
                        </option>

                        <option value="id">
                            Truck ID
                        </option>

                    </select>

                </div>

            </div>

            <div className="truck-container">

                {filteredTrucks.length > 0 ? (

                    filteredTrucks.map((truck) => (

                        <div
                            key={truck.id}
                            className="truck-card"
                            onClick={() =>
                                navigate(`/truck/${truck.id}`)
                            }
                        >

                            <h2>
                                {truck.truckType}
                            </h2>

                            <p>
                                <b>Details:</b>
                                {" "}
                                {truck.details}
                            </p>

                            <p>
                                <b>Reg No:</b>
                                {" "}
                                {truck.regNo}
                            </p>

                            <p>
                                <b>Max Weight:</b>
                                {" "}
                                {truck.maxWeight}
                            </p>

                            <p>
                                <b>Status:</b>

                                {truck.available === true ||
                                truck.available === 1
                                    ? " Available"
                                    : " Not Available"}
                            </p>

                            <div className="truck-button">

                                <button
                                    className="truck-buttonSolo"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleEdit(truck.id);
                                    }}
                                >
                                    Edit
                                </button>

                                <button
                                    className="truck-buttonSolo"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDelete(truck.id);
                                    }}
                                >
                                    Delete
                                </button>

                            </div>

                        </div>
                    ))

                ) : (

                    <h2 className="no-trucks">
                        No Trucks Found
                    </h2>
                )}

            </div>

        </div>
    );
}

export default AllTrucks;