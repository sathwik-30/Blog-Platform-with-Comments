const db=require("../config/db");

const getComments=async(req,res)=>
{
    try
    {
        const [a]=await db.query(
            `SELECT comments.*,
            users.name
            FROM comments
            JOIN users
            ON comments.user_id=users.id
            WHERE post_id=?
            ORDER BY comments.created_at DESC`,
            [req.params.postId]
        );

        res.json(a);
    }
    catch(b)
    {
        res.status(500).json(
        {
            message:b.message
        });
    }
};

const addComment=async(req,res)=>
{
    try
    {
        const
        {
            comment_text
        }=req.body;

        await db.query(
            `INSERT INTO comments
            (comment_text,post_id,user_id)
            VALUES(?,?,?)`,
            [
                comment_text,
                req.params.postId,
                req.user.id
            ]
        );

        res.status(201).json(
        {
            message:"Comment added"
        });
    }
    catch(b)
    {
        res.status(500).json(
        {
            message:b.message
        });
    }
};

const deleteComment=async(req,res)=>
{
    try
    {
        const [a]=await db.query(
            "SELECT * FROM comments WHERE id=?",
            [req.params.id]
        );

        if(a.length===0)
        {
            return res.status(404).json(
            {
                message:"Comment not found"
            });
        }

        if(a[0].user_id!==req.user.id)
        {
            return res.status(403).json(
            {
                message:"Unauthorized"
            });
        }

        await db.query(
            "DELETE FROM comments WHERE id=?",
            [req.params.id]
        );

        res.json(
        {
            message:"Comment deleted"
        });
    }
    catch(b)
    {
        res.status(500).json(
        {
            message:b.message
        });
    }
};

module.exports=
{
    getComments,
    addComment,
    deleteComment
};