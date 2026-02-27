import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    name:{
        type:String,
        required:true,
    },
    isOpen:{
    type:Boolean,
    default:true
  }
});

const Restaurant = mongoose.model("Restaurant", restaurantSchema);
export default Restaurant;