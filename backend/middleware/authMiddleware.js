const jwt=require("jsonwebtoken");

const protect=(req,res,next)=>
{
    const a=req.headers.authorization;

    if(!a||!a.startsWith("Bearer "))
    {
        return res.status(401).json(
        {
            message:"Not authorized"
        });
    }

    try
    {
        const b=a.split(" ")[1];

        const c=jwt.verify(
            b,
            process.env.JWT_SECRET
        );

        req.user=c;

        next();
    }
    catch
    {
        res.status(401).json(
        {
            message:"Invalid token"
        });
    }
};

module.exports=protect;