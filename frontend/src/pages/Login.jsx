import { useState,useContext } from "react";
import { login as apiLogin } from "../api/authApi";
import { AuthContext } from "../context/AuthContext";

function Login()
{
    const [a,b]=useState("");
    const [c,d]=useState("");

    const {login}=useContext(
        AuthContext
    );

    const submit=async(e)=>
    {
        e.preventDefault();

        const f=await apiLogin(
        {
            email:a,
            password:c
        });

        login(
            f.data.token
        );

        alert("Login Success");
    };

    return(
        <form onSubmit={submit}>
            <input
                type="email"
                placeholder="Email"
                value={a}
                onChange={e=>b(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={c}
                onChange={e=>d(e.target.value)}
            />

            <button>
                Login
            </button>
        </form>
    );
}

export default Login;