const db=require("../config/db");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

const register=async(req,res)=>
{
    const
    {
        name,
        email,
        password
    }=req.body;

    const [a]=await db.query(
        "SELECT * FROM users WHERE email=?",
        [email]
    );

    if(a.length>0)
    {
        return res.status(400).json(
        {
            message:"Email already exists"
        });
    }

    const b=await bcrypt.hash(
        password,
        10
    );

    await db.query(
        "INSERT INTO users(name,email,password) VALUES(?,?,?)",
        [name,email,b]
    );

    res.status(201).json(
    {
        message:"User registered"
    });
};

const login=async(req,res)=>
{
    const
    {
        email,
        password
    }=req.body;

    const [a]=await db.query(
        "SELECT * FROM users WHERE email=?",
        [email]
    );

    if(a.length===0)
    {
        return res.status(400).json(
        {
            message:"Invalid credentials"
        });
    }

    const b=await bcrypt.compare(
        password,
        a[0].password
    );

    if(!b)
    {
        return res.status(400).json(
        {
            message:"Invalid credentials"
        });
    }

    const c=jwt.sign(
    {
        id:a[0].id
    },
    process.env.JWT_SECRET,
    {
        expiresIn:"7d"
    });

    res.json(
    {
        token:c
    });
};

module.exports=
{
    register,
    login
};