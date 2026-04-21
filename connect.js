import mongoose from "mongoose";

export const connectdb=async()=>{
    try {
        await mongoose.connect("mongodb+srv://gaurav676590_db_user:t0cZ9fO5OqItLERx@cluster0.ylklbz4.mongodb.net/?appName=Cluster0")
        console.log("Db Connected");
    } catch (error) {
        console.log(error) 
    }

}