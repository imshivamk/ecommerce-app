import {type Request, type Response} from "express";
import express from "express"
import path from "path";
import cors from "cors";
import cookieParser from "cookie-parser"
import { userRouter } from "./routes/user.route.js";
import { productRouter } from "./routes/product.route.js";
import { connectDb } from "./db/connectDb.js";
const app = express();
const PORT = process.env.PORT;
const _dirname = path.resolve();


// middleware
app.use(cors({
    origin:"http:localhost:5173",
    credentials:true
}))
app.use(express.json());
app.use(cookieParser()); // parses incoming cookies


//routes
app.get("/healthCheck", (req:Request, res:Response)=>{
    res.status(200).json({
        message:"The server is working properly"
    })
})
app.use("/auth", userRouter);
app.use('/products', productRouter);


// start the server
async function startServer() {
    try {
        await connectDb();
        app.listen(PORT, ()=>{
            console.log(`Server running at port:${PORT}`);
        })
    } catch (error) {
        console.log("Error connecting to the server:", error);
    }
}

startServer();