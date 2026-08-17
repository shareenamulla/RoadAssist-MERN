const mongoose = require ('mongoose');
const bcrypt = require('bcrypt');

const reviewSchema = new mongoose.Schema({
    userId:{

    },
    providerId:{

    },
    requestId:{

    },
    rating:{
        type:Number,
        required:true,
    },

}, {timestamps: true});
module.exports = mongoose.model('Review', reviewSchema);