const mongoose = require ('mongoose');
const bcrypt = require('bcrypt');

const serviceRequestSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    providerId:{
       type:mongoose.Schema.Types.ObjectId,
       ref:'ServiceProvider',
       default:null 
    },
    vehicleId:{
       type:mongoose.Schema.Types.ObjectId,
       ref:'Vehicle',
       required:true 
    },
    serviceType:{
        type:String,
        enum:['towing', 'fuel', 'tire', 'mechanic', 'battery'],
        required:true
    },
    description:{
        type:String,
        default:null
    },
    images:[{type:String}],

    userLocation:{
        latitude:{type:Number, required:true},
        longitude:{type:Number, required:true},
        address:{type:String, default:null}
    },
    providerLocation:{
        latitude:{type:Number, default:null},
        longitude:{type:Number, default:null},
    },
    //status
    status:{
        type:String,
        enum:[
            'pending',
            'ongoing',
            'accepted',
            'completed',
            'cancelled'
        ],
        default:'pending'
    },
    cancelReason:{type:String,default:null},
    cancelledBy:{
        type:String,
        enum:['user','provider','admin','null'],
        default:null
    },

    otp:     {type:String, default:null},
    isOtpVerifies:{type:Boolean, default:false},

    //pricing
    estimatedPrice: {type:Number, default:0},
    finalPrice:     {type:Number, default:0},
    distance:       {type:Number, default:0},

    paymentStatus:{
        type:String,
        enum:['pending', 'paid', 'failed', 'refunded'],
        default:'pending'
    },
    paymentMethod:{
        type:String,
        enum:['cash','online', 'null'],
        default:null
    },
    estimatedTime:{type:Number, default:null},
    acceptedAt:   {type:Number, default:null},
    startedAt:    {type:Number, default:null},
    completedAt:  {type:Number, default:null},
    cancelledAt:  {type:Number, default:null},
    
    timeline:[
        {
            status:  {type:String},
            message: {type:String},
            timestamp:{type:Date, default:Date.now}
        }
    ],

        

    isReviewed:{type:Boolean,
        default:false
    },
    providerNotes:{type:String,
        default:null 
    }

},{timestamps:true});

module.exports = mongoose.model('ServiceRequest', serviceRequestSchema);
