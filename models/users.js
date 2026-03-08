const mongoose =require("mongoose")

const UserSchema = mongoose.Schema({
    fullName:{
        type:String,
        required:true,
        minLength: 4,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase: true,
        trim: true,  
        unique:true,    
        validate: {   
        validator: function(v) {
            // A simple regex for email format validation
            return /^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/.test(v);
        },
        message: props => `${props.value} is not a valid email address!`
        },
    },
    password:{
        type:String,
        required:true,
        minLength:8
    },
    role:{
        type:String,
        enum: ['Buyer','Seller'],
        required:true,
        default:'Buyer'
    }
},{timestamps:true})

const User = mongoose.model("User",UserSchema)

module.exports = {
    User
}