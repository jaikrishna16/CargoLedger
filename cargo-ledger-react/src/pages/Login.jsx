import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css"
import "./SignUp.css"

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [userType, setUserType] = useState("ADMIN");
    const navigate = useNavigate();

    const handleSignUp = () => {
    navigate("/signup");
    };

    const handleLogin = async () => {

        const user = {
            email: email,
            password: password,
            userType: userType
        };

        try {

            const response = await fetch("http://localhost:8080/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(user)
            });

            const data = await response.text();

            alert(data);

            if (data === "Login Success" && response.ok) {

            if(userType === "ADMIN"){
                navigate("/admindashboard");
            }
            else{
                navigate("/driverdashboard");
            }

        }

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="login-page">
        <div className="login-container">

            <h1 style={{color:"white", fontSize:"50px"}}>Login</h1>

            <input
            className="ibox"
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <br /><br />

            <input className="ibox"
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <br /><br />

            <select
                value={userType}
                onChange={(e) => setUserType(e.target.value)}
            >
                <option value="ADMIN">ADMIN</option>
                <option value="DRIVER">DRIVER</option>
            </select>

            <br /><br />

            <button onClick={handleLogin} className="loginbu">
                Login
            </button>

            <button onClick={handleSignUp} className="loginbu">
                SignUp
            </button>

        </div>
        </div>
    );
}

export default Login;