require("dotenv").config();

const express=require("express");
const cors=require("cors");

const app=express();

app.use(cors());

app.use(express.json());

app.use(
    "/api/auth",
    require("./routes/authRoutes")
);

app.use(
    "/api/posts",
    require("./routes/postRoutes")
);

app.use(
    "/api/comments",
    require("./routes/commentRoutes")
);

const a=process.env.PORT||5000;

app.listen(a,()=>
{
    console.log(
        `Server running on port ${a}`
    );
});