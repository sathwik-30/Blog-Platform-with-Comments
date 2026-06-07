const db=require("../config/db");

const getPosts=async(req,res)=>
{
    try
    {
        const [a]=await db.query(
            `SELECT posts.*,
            users.name AS author
            FROM posts
            JOIN users
            ON posts.author_id=users.id
            ORDER BY posts.created_at DESC`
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

const getPost=async(req,res)=>
{
    try
    {
        const [a]=await db.query(
            `SELECT posts.*,
            users.name AS author
            FROM posts
            JOIN users
            ON posts.author_id=users.id
            WHERE posts.id=?`,
            [req.params.id]
        );

        if(a.length===0)
        {
            return res.status(404).json(
            {
                message:"Post not found"
            });
        }

        res.json(a[0]);
    }
    catch(b)
    {
        res.status(500).json(
        {
            message:b.message
        });
    }
};

const createPost=async(req,res)=>
{
    try
    {
        const
        {
            title,
            content
        }=req.body;

        await db.query(
            `INSERT INTO posts
            (title,content,author_id)
            VALUES(?,?,?)`,
            [
                title,
                content,
                req.user.id
            ]
        );

        res.status(201).json(
        {
            message:"Post created"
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

const updatePost=async(req,res)=>
{
    try
    {
        const
        {
            title,
            content
        }=req.body;

        const [a]=await db.query(
            "SELECT * FROM posts WHERE id=?",
            [req.params.id]
        );

        if(a.length===0)
        {
            return res.status(404).json(
            {
                message:"Post not found"
            });
        }

        if(a[0].author_id!==req.user.id)
        {
            return res.status(403).json(
            {
                message:"Unauthorized"
            });
        }

        await db.query(
            `UPDATE posts
            SET title=?,
            content=?
            WHERE id=?`,
            [
                title,
                content,
                req.params.id
            ]
        );

        res.json(
        {
            message:"Post updated"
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

const deletePost=async(req,res)=>
{
    try
    {
        const [a]=await db.query(
            "SELECT * FROM posts WHERE id=?",
            [req.params.id]
        );

        if(a.length===0)
        {
            return res.status(404).json(
            {
                message:"Post not found"
            });
        }

        if(a[0].author_id!==req.user.id)
        {
            return res.status(403).json(
            {
                message:"Unauthorized"
            });
        }

        await db.query(
            "DELETE FROM posts WHERE id=?",
            [req.params.id]
        );

        res.json(
        {
            message:"Post deleted"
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
    getPosts,
    getPost,
    createPost,
    updatePost,
    deletePost
};