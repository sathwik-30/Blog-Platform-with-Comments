const jwt=require("jsonwebtoken");

const generateToken=(a)=>
{
    return jwt.sign(
    {
        id:a
    },
    process.env.JWT_SECRET,
    {
        expiresIn:"7d"
    });
};

module.exports=generateToken;