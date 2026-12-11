import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // dbName instead of appending to the URI, so Atlas URIs with ?query options keep working
    await mongoose.connect(process.env.MONGODB_URI, { dbName: "appointy" });
    console.log("Database Connected");
  } catch (error) {
    console.error("Database connection error:", error);
    process.exit(1);
  }
};

export default connectDB;
