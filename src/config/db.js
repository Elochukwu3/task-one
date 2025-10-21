import mongoose from "mongoose";

const dburl = process.env.MONGODB_URI || "mongodb://localhost:27017/stringAnalyzerDB";

const databaseConnection = async()=>{
   try {
       await mongoose.connect(dburl, {
           useNewUrlParser: true,
           useUnifiedTopology: true,
       });
   } catch (error) {
   }
}

export default databaseConnection;
