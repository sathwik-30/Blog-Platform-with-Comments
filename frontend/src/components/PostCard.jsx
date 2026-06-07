import { Link } from "react-router-dom";

function PostCard(
{
    post
})
{
    return(
        <div>
            <h2>
                {post.title}
            </h2>

            <p>
                {post.content.substring(0,100)}
                ...
            </p>

            <p>
                Author:
                {post.author}
            </p>

            <Link
                to={`/post/${post.id}`}
            >
                Read More
            </Link>
        </div>
    );
}

export default PostCard;