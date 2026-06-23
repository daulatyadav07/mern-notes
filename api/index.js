import express from "express";
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import router from "./routes/user.routes.js";
import noterouter from "./routes/note.route.js";
const app=express();
dotenv.config();
app.use(cors({
    origin:["http://localhost:5173",
           "https://mern-notes-client.netlify.app"
    ],
    credentials:true
}));
app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static("public/uploads"));
const dbconnection=()=>{
    try {
        const uri=process.env.URI
        mongoose.connect(uri);
        console.log("db connected");
    } catch (error) {
        console.log(error);
    }
}
app.use("/api",router);
app.use("/api/note",noterouter);
const PORT=process.env.PORT||3001
app.listen(PORT,()=>{
    console.log("server started at",PORT);
    dbconnection();
});