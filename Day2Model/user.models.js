import mongoose from "mongoose";

const userSchema = new mongoose.Schema({


    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
        min: [6, "password must be at least 6 characters long"],
        max: [20, "password must be less than 20 characters long"],
    },
    isActive: {
        type: Boolean,
        default: true,
    }
},

    {
        timestamps: true,
    }




)

export const User = mongoose.model("User", userSchema)

// jasa hi line no 5 mai ka user ko database mai users ho jaya ga "s" auto add ho jata hai mongoose ke model function mai, to aapko userSchema ke naam ko "users" kar dena chahiye taki database mai collection ka naam "users" ho jaye. Aapka code is tarah hoga:

