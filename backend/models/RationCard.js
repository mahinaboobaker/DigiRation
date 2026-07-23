const mongoose=require("mongoose");


const rationSchema=new mongoose.Schema({

cardNumber:String,


cardType:{
type:String,
enum:["APL","BPL"]
},


familyHead:String,


location:String,


members:Number,


status:{
type:String,
default:"Active"
}


});


module.exports=mongoose.model(
"RationCard",
rationSchema
);