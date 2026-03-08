const {User}=  require("../models/users")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const registerUser = async(req,res) =>{
    try{
        const {fullName,email,password,role} = req.body;

        if(!fullName || !email || !password){
            return res.status(400).json({
                success:false,
                message:"Name, Email and Password are required"
            })
        }

        const existingUser = await User.findOne({email:email})
        if(existingUser){
            return res.status(400).json({
                success:false,
                message:`User with email: ${email} already exists.`
            })
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new User({
            fullName:fullName,
            email:email,
            password:hashedPassword,
            role: role
        })

        const savedUser = await newUser.save()
        if(savedUser){
            res.status(201).json({
                success:true,
                message:`User with username-${fullName} created successfully`,
                data: savedUser
            })
        }else{
            return res.status(400).json({
            success:false,
            message:"Unable to register new user!"
        })
        }

    }catch(e){
        return res.status(500).json({
            success:false,
            message:"Error registering new user!",
            data: e.message || "Some error occurred"
        })
    }
}

const loginUser= async(req,res) =>{
    try{
        const {email,password} = req.body;
        const findUser =await User.findOne({email:email})

        if(!findUser){
            return res.status(400).json({
                success:false,
                message:"User not found. Please register first."
            })
        }else{
            const passwordMatch = await bcrypt.compare(password, findUser.password)

            if(!passwordMatch){
                return res.status(400).json({
                    success:false,
                    message:"Invalid Password. Please try again."
                })
            }else{
                const accessToken = jwt.sign({
                    userId: findUser._id,
                    fullName: findUser.fullName,
                    email:findUser.email,
                    role:findUser.role
                }, process.env.JWT_SECRET_KEY,{expiresIn:'30m'})

                return res.status(200).json({
                    success:true,
                    message:"User logged in successfully",
                    accessToken
                })
            }
        }

    }catch(e){
        return res.status(500).json({
            success:false,
            message:"Error registering new user!",
            data: e.message || "Some error occurred"
        })
    }
}

module.exports = {
    registerUser,
    loginUser
}