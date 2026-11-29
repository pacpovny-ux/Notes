import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema({
     name: String,
    salary: String,
    language: String,
    city: String,
    isManager:Boolean
});

export const Todo = mongoose.model('Todo', TodoSchema);