import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import mongoose from "mongoose";
import {User} from "./model/User.js"

dotenv.config()
const server = express()
const PORT = process.env.PORT || 8590

const connect = async () => {
    try{
       await mongoose.connect(process.env.MONGO_URI)
       console.log("mongo connect")
    }catch (error) {
        console.log(error)
    }
}
server.use(express.json())
server.post("/user", async (req, res) => {
    const {username, email, password, } = req.body

    try{
        const userData = {
            username : username,
            email : email,
            password : password,
        }
        const user = new User(userData)
        await user.save()
        res.json({
            status: true,
            message: "User Add Successfully!"
        })
    }catch(error){
        console.log("error")
        res.json({
            status: true,
            message: "error.message"
        })
    }
            
})

server.get("/users", async (req, res) => {
    try{
        let Users = await User.find()
        res.json({
            status: true,
            message : "All user is fitching"
        })
    }catch(error){
        res.json({
            status: true,
            message: "error.message"
        })
    }
})

server.listen(PORT ,() => {
    console.log(`server is listening from ${PORT}`);
})