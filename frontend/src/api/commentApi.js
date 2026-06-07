import axios from "axios";

const a="http://localhost:5000/api/comments";

export const getComments=async(b)=>
{
    return await axios.get(
        `${a}/${b}`
    );
};

export const addComment=async(b,c,d)=>
{
    return await axios.post(
        `${a}/${b}`,
        {
            comment_text:c
        },
        {
            headers:
            {
                Authorization:`Bearer ${d}`
            }
        }
    );
};

export const deleteComment=async(b,c)=>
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