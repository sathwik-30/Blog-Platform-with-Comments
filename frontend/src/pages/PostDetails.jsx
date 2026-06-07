import { useEffect,useState } from "react";
import { useParams } from "react-router-dom";
import { getPost } from "../api/postApi";
import { getComments } from "../api/commentApi";
import CommentCard from "../components/CommentCard";

function PostDetails()
{
    const {id}=useParams();

    const [a,b]=useState(null);
    const [c,d]=useState([]);

    useEffect(()=>
    {
        load();
    },[]);

    const load=async()=>
    {
        const e=await getPost(id);
        const f=await getComments(id);

        b(e.data);
        d(f.data);
    };

    if(!a)
    {
        return <h2>Loading...</h2>;
    }

    return(
        <div>
            <h1>
                {a.title}
            </h1>

            <p>
                {a.content}
            </p>

            <h3>
                Comments
            </h3>

            {
                c.map(g=>
                (
                    <CommentCard
                        key={g.id}
                        comment={g}
                    />
                ))
            }
        </div>
    );
}

export default PostDetails;