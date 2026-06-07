import { useEffect,useState } from "react";
import { getPosts } from "../api/postApi";
import PostCard from "../components/PostCard";

function Home()
{
    const [a,b]=useState([]);

    useEffect(()=>
    {
        load();
    },[]);

    const load=async()=>
    {
        const c=await getPosts();

        b(c.data);
    };

    return(
        <div>
            <h1>All Posts</h1>

            {
                a.map(d=>
                (
                    <PostCard
                        key={d.id}
                        post={d}
                    />
                ))
            }
        </div>
    );
}

export default Home;