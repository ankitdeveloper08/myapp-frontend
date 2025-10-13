import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import "./SignUp.css";
import Swal from 'sweetalert2';

const baseUrl: any = process.env.REACT_APP_BASE_URL;

function SignUp(props: any) {
    const navigate = useNavigate();
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [dateOfBirth, setDateOfBirth] = useState("");
    const [emailId, setEmailId] = useState("");
    const [PhoneNumber, setPhoneNumber] = useState("");
    const [error, setError] = useState('');

    const header = { headers: { "Access-Control-Allow-Origin": "*" } };

    const updateProfileNotification = () => {
        Swal.fire({
            title: "🎉 You have registered successfully!",
            icon: "success",
            timer: 3000,
            showConfirmButton: false,
            background: "#2b2b2b",
            color: "#fff",
        });
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        let parm = {
            userName,
            password,
            emailId,
            PhoneNumber,
            dateOfBirth
        };

        axios.post(baseUrl + "Account/register", parm, header)
            .then(() => {
                updateProfileNotification();
                navigate("/");
            })
            .catch((error) => {
                if (error.response && error.response.status === 400) {
                    setError("Username already exists");
                }
            });
    };

    return (
        <div className='signup-container'>
            <div className="animated-bg"></div>
            <div className="signup-card">
                <form onSubmit={handleSubmit} className="form-container">
                    <h2 className="signup-title">Create Account ✨</h2>
                    <p className="signup-subtitle">Join us and get started today!</p>

                    <input
                        type='text'
                        className="signup-input"
                        placeholder="Enter your name"
                        onChange={(e) => setUserName(e.target.value)}
                        required
                    />
                    {error && <div className="error-message">{error}</div>}

                    <input
                        type='password'
                        className="signup-input"
                        placeholder="Enter your password"
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <input
                        type='date'
                        className="signup-input"
                        max={new Date().toISOString().split("T")[0]} 
                        onChange={(e) => setDateOfBirth(e.target.value)}
                        required
                    />

                    <input
                        type='email'
                        className="signup-input"
                        placeholder="Enter your email"
                        onChange={(e) => setEmailId(e.target.value)}
                        required
                    />

                    <input
                        type='tel'
                        className="signup-input"
                        placeholder="Enter your phone number"
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        required
                    />

                    <button type="submit" className="signup-button">
                        Register
                    </button>

                    <div className='login-link'>
                        Already have an account?
                        <span className="login-text" onClick={() => navigate(`/`)}>
                            Login
                        </span>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default SignUp;
