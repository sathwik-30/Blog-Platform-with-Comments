const db=require("../config/db");

const getCommentsByPost=async(a)=>
{
    const [b]=await db.query(
        "SELECT * FROM comments WHERE post_id=?",
        [a]
    );

    return b;
};

module.exports=
{
    getCommentsByPost
};