import mongoose from "mongoose";

const employeesSchema = new mongoose.Schema({
    name: String,
    salary: Number,
    language: String,
    city: String,
    isManager: Boolean
});

export const employees = mongoose.model("employees", employeesSchema);