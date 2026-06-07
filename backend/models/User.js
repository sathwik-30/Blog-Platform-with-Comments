const db=require("../config/db");

const findByEmail=async(a)=>
{
    const [b]=await db.query(
        "SELECT * FROM users WHERE email=?",
        [a]
    );

    return b;
};

module.exports=
{
    findByEmail
};