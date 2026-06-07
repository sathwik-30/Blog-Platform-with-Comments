import { useState } from "react";
import { register } from "../api/authApi";

function Register()
{
    const [a,b]=useState("");
    const [c,d]=useState("");
    const [e,f]=useState("");

    const submit=async(g)=>
    {
        g.preventDefault();

        await register(
        {
            name:a,
            email:c,
            password:e
        });

        alert(
            "Registration Success"
        );
    };

    return(
        <form onSubmit={submit}>
            <input
                placeholder="Name"
                value={a}
                onChange={g=>b(g.target.value)}
            />

            <input
                placeholder="Email"
                value={c}
                onChange={g=>d(g.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={e}
                onChange={g=>f(g.target.value)}
            />

            <button>
                Register
            </button>
        </form>
    );
}

export default Register;