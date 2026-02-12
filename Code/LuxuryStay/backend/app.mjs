import express from "express"
import router from "./routes/route.mjs"
import mongoose from "mongoose"
import cors from "cors"


import dotenv from "dotenv"
const app = express ()
app.use(express.json())
app.use(cors());
app.use("/uploads", express.static("uploads")); // now /uploads/... URLs work


dotenv.config()
const port=process.env.PORT

main().catch(err => console.log(err));

async function main() {
    await mongoose.connect(process.env.MONGO_CONNECTION_URL);
    console.log("db connected")
    
}


app.use(express.json())

app.use ("/",router)


app.listen (port, ()=>{
    console.log(`Example app listening on port ${port}`)
})