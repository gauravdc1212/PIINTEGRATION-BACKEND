import mongoose from "mongoose";

export const connectdb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Db Connected");
  } catch (error) {
    console.log(error);
  }
};
