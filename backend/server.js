const express = require("express")
const cors = require("cors")
const app = express()
app.use(cors())
app.use(express.json())

app.get("/api/get", (req,res)=>{
    res.status(200).json({
        success: true,
        message:"ok success"
    })
})
const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()
const authRoutes =  require("./routes/authRoutes")
const userRoutes=require("./routes/userRoutes")
app.use("/api/users",userRoutes)
app.use("/api/auth",authRoutes)
app.get("/api/get",(req,res)=>{
    res.send("Backend API is working successfuly!")
})

app.listen(5001,()=>{
    console.log("this sserver is running at port 5001")
})