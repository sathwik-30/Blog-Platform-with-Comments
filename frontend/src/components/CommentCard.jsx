function CommentCard(
{
    comment
})
{
    return(
        <div>
            <h4>
                {comment.name}
            </h4>

            <p>
                {comment.comment_text}
            </p>
        </div>
    );
}

export default CommentCard;