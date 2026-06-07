import axios from "axios";

const a="http://localhost:5000/api/posts";

export const getPosts=async()=>
{
    return await axios.get(a);
};

export const getPost=async(b)=>
{
    return await axios.get(
        `${a}/${b}`
    );
};

export const createPost=async(b,c)=>
{
    return await axios.post(
        a,
        b,
        {
            headers:
            {
                Authorization:`Bearer ${c}`
            }
        }
    );
};

export const updatePost=async(b,c,d)=>
{
    return await axios.put(
        `${a}/${b}`,
        c,
        {
            headers:
            {
                Authorization:`Bearer ${d}`
            }
        }
    );
};

export const deletePost=async(b,c)=>
{
    return await axios.delete(
        `${a}/${b}`,
        {
            headers:
            {
                Authorization:`Bearer ${c}`
            }
        }
    );
};