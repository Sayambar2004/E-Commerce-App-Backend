require("dotenv").config()
const express = require("express")
const connectToDB = require("./database/db")
const authRoutes = require("./routes/auth-routes") 

const PORT = process.env.PORT
const app = express()

connectToDB()
app.use(express.json())
app.use('/api/auth',authRoutes)


app.listen(PORT, ()=>{
    console.log("Server Running...")
})