import axios from "axios";

const a="http://localhost:5000/api/auth";

export const register=async(b)=>
{
    return await axios.post(
        `${a}/register`,
        b
    );
};

export const login=async(b)=>
{
    return await axios.post(
        `${a}/login`,
        b
    );
};