import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();

        if (!userName || !password || !email) {
            alert("please Fill The Empty");
            return;
        }

        localStorage.setItem("userName", userName);
        localStorage.setItem("password", password);
        localStorage.setItem("email", email);

        setTimeout(() => {
            navigate("/login");
        }, 500);
    };

    return (
        <div className='w-75 align-items-center justify-content-center m-auto text-center bg-primary mt-5'>
            <form className='p-5 text-white' onSubmit={handleRegister}>
                <h2 className='mb-2'>Register new account</h2>
                <input 
                    type="text" 
                    placeholder='Enter Your Name' 
                    onChange={(e) => setUserName(e.target.value)} 
                    className='form-control mb-3' 
                />
                <input 
                    type="email" 
                    placeholder='Enter Your Email'  
                    onChange={(e) => setEmail(e.target.value)} 
                    className='form-control mb-3' 
                />
                <input 
                    type="password" 
                    placeholder='Enter Your Password' 
                    onChange={(e) => setPassword(e.target.value)} 
                    className='form-control mb-3' 
                />
                <button type="submit" className='btn btn-primary'>Register</button>
            </form>
        </div>
    );
};

export default Register;
