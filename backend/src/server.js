import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import routes from "./route.js";

dotenv.config();
const port = process.env.PORT || 5005;

const app = express();
app.use(
    cors({
        origin:"http://localhost:5173"
    })
)

app.use(express.json());
app.use("/api/bucket_list_v2", routes);

mongoose.connect(process.env.BASE_URL)
    .then(()=>{
        console.log("connected to bucketlust db version2 successfully")
        app.listen(port, ()=>{
            console.log("server started on PORT: ", port)
        } )
    })
    .catch((err)=>{
        console.error("error connecting to db");
        process.exit(1)
    })