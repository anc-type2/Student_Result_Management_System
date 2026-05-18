import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();

          if (username === "dos" && password === "dos@123") {
            alert("Login Successfully !!")
            navigate("/dashboard");
           }
           else{
            alert ("Try Again !!!")
           }
    }


  
  
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <center>
                <fieldset className="bg-gray-400 w-120 mt-30 rounded-xl p-4 shadow-2xl">
                    <h1 className="font-bold text-2xl py-4 shadow">DOS LOGIN</h1>
                    <div>
                        <label htmlFor="Username" className="font-bold py-4">Username</label><br />
                        <input type="text" placeholder='Enter Username' className="bg-gray-300 w-full rounded-xl p-3 focus:bg-green-100"
                         onChange={(e) => setUsername(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="Password" className="font-bold mt-3">Password</label><br />
                        <input type="password" placeholder='Enter Password' className="bg-gray-300 w-full rounded-xl p-3 focus:bg-green-100"
                        onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <div>
                        <button type="submit" className="bg-green-300 mt-5 w-full rounded-xl p-3 font-bold cursor-pointer">LOGIN</button>
                    </div>
                </fieldset>
            </center>
        </form>
    </div>
  )
}

export default Login