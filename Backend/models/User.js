const mongoose= require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true

    },
    password:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true,
        unique:true
    },
    role:{
       type:String,
       enum:['user', 'admin'],
       default:'user' 
    },
    profileImage:{
        type:String,
        default:null
    },
    gender:{
        type:String,
        enum:['male', 'female', 'other'],
        default:null
    },
    dateOfBirth:{
        type:Date,
        default:null
    },
    address:{
        street:  {type:String, default:null},
        city:    {type:String, default:null},
        state:   {type:String, default:null},
        pincode: {type:String, default:null},
    },
    location:{
        latitude:  {type:Number, default:null},
        longitude: {type:Number, default:null},
    },
    emergencyContact:{
        name:     {type:String, default:null},
        phone:    {type:String, default:null},
        relation: {type:String, default:null},
    },
    accountStatus: {
    isVerified: { type: Boolean, default: false },
    isActive:   { type: Boolean, default: true },
    isBanned:   { type: Boolean, default: false }
},
    totalRequests:     {type:Number, default:0},
    completeRequests:  {type:Number, default:0},
    cancelledRequests: {type:Number, default:0},

    otp: {type:String, default:null},
    otpExpiry:{type:Date, default:null},
    resetToken:{type:String, default:null},
    resetTokenExpiry:{type:Date, default:null},
    lastLogin:{type:Date, default:null}

})

userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);