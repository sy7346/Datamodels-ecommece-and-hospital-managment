import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({

    content:{
        type: String,
        required: true,
    },
    complete: {
        type: Boolean,
        default: false,
    },

    createdAt: {
        type: mongoose.Schema.Types.ObjectId,  
        ref: "User",
    },

    subTodo: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "SubTodo",
    }],   //Array of sub-todos, referencing the SubTodo model


},{timestamps:true})


export const Todo = mongoose.model("Todo", todoSchema)

