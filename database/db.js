require("dotenv").config()
const mongoose = require("mongoose")

const connectToDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Connection to Databse Successful")
    }catch(e){
        console.error("Error connecting to Database: ",e)
        process.exit(1)
    }
}

module.exports = connectToDB