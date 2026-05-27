import { useEffect, useState } from "react";
import "./RevenueTracker.css";

function RevenueTracker() {

    const [finance, setFinance] = useState({});
    const [expense, setExpense] = useState("");

    useEffect(() => {
        fetchFinance();
    }, []);

    const fetchFinance = async () => {
        try {
            const res = await fetch("http://localhost:8080/api/finance");
            const data = await res.json();
            setFinance(data);
        } catch (err) {
            console.log(err);
        }
    };

    const addExpense = async () => {

        try {
            const res = await fetch(
                "http://localhost:8080/api/finance/expense",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(expense)
                }
            );

            if (res.ok) {
                alert("Expense Added");
                setExpense("");
                fetchFinance();
            }

        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>

            <h2>Revenue Tracker</h2>

            <div className="revenue-container">

                <div className="revenue-card">
                    <h3>Total Income</h3>
                    <p>₹{finance.totalIncome}</p>
                </div>

                <div className="revenue-card">
                    <h3>Total Expense</h3>
                    <p>₹{finance.totalExpense}</p>
                </div>

                <div className="revenue-card">
                    <h3>Profit</h3>
                    <p>₹{finance.profit}</p>
                </div>

            </div>

            <div className="expense-box">

                <input
                    type="number"
                    placeholder="Enter Expense"
                    value={expense}
                    onChange={(e) => setExpense(e.target.value)}
                />

                <button className="expense-btn" onClick={addExpense}>
                    Add Expense
                </button>

            </div>

        </div>
    );
}

export default RevenueTracker;