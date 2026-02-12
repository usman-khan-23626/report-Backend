import mongoose from "mongoose";

 const reportSchema = new mongoose.Schema({
    name : String,
    clas : String,
    rollnumber : String ,
    discription : String ,
    photo : String  
})

 export default mongoose.model("Report",reportSchema)