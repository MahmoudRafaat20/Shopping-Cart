import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        const getUserName = localStorage.getItem("userName");
        const getPassword = localStorage.getItem("password");

        if (!userName || !password) {
            alert("Fill Your Data");
            return;
        }

        if (
            getUserName &&
            getUserName.trim() === userName.trim() &&
            getPassword &&
            getPassword.trim() === password.trim()
        ) {
            setTimeout(() => {
                navigate("/");
            }, 500);
        } else {
            alert("not valid");
        }
    };

    return (
        <div className='w-75 m-auto text-center bg-primary mt-5'>
            <section className='p-5 text-white'>
                <h2>Login User</h2>
                <form onSubmit={handleLogin}>
                    <input
                        type="text"
                        placeholder='Enter Your Name'
                        className='form-control mb-3'
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder='Enter Your Password'
                        className='form-control mb-3'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="submit" className='btn btn-primary'>Login</button><br />
                    Sign up Now? <Link className="text-light mt-4" to={"/register"}>Register</Link>
                </form>
            </section>
        </div>
    );
};

export default Login;
