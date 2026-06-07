const db=require("../config/db");

const getAllPosts=async()=>
{
    const [a]=await db.query(
        "SELECT * FROM posts"
    );

    return a;
};

module.exports=
{
    getAllPosts
};