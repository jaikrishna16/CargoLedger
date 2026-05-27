import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignUp.css"
function Signup() {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [userType, setUserType] = useState("ADMIN");

    const navigate = useNavigate();

    const handleSignup = async () => {

        const user = {
            userName: username,
            email: email,
            password: password,
            userType: userType
        };

        try {
            const response = await fetch("http://localhost:8080/createUser", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(user)
            });

            if (response.ok) {
                alert("User created successfully!");
                navigate("/login");
            } else {
                alert("Signup failed!");
            }

        } catch (error) {
            console.log(error);
            alert("Server error");
        }
    };

    return (
        <div className="signup-page">
        <div className="signup-container">

            <h1 style={{color:"white"}}>Sign Up</h1>

            <input className="ibox"
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            <br /><br />

            <input
                className="ibox"
                type="email" 
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <br /><br />

            <input
                className="ibox"
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <br></br>

            <select
                value={userType}
                onChange={(e) => setUserType(e.target.value)}
            >
                <option value="ADMIN">ADMIN</option>
                <option value="DRIVER">DRIVER</option>
            </select>

            <br /><br />

            <button className="signupbu" onClick={handleSignup}>
                Sign Up
            </button>

            <button className="signupbu" onClick={() => navigate("/login")}>
                Go to Login
            </button>
            </div>

        </div>
    );
}

export default Signup;