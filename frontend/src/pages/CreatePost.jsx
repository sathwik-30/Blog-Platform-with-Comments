import { useState } from "react";
import { createPost } from "../api/postApi";

function CreatePost()
{
    const [a,b]=useState("");
    const [c,d]=useState("");

    const submit=async(e)=>
    {
        e.preventDefault();

        const f=localStorage.getItem(
            "token"
        );

        await createPost(
        {
            title:a,
            content:c
        },
        f);

        alert("Post Created");
    };

    return(
        <form onSubmit={submit}>
            <input
                placeholder="Title"
                value={a}
                onChange={e=>b(e.target.value)}
            />

            <textarea
                value={c}
                onChange={e=>d(e.target.value)}
            />

            <button>
                Publish
            </button>
        </form>
    );
}

export default CreatePost;