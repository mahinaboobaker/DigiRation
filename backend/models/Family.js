const mongoose=require("mongoose");


const familySchema=new mongoose.Schema({

headName:String,

location:String,

members:[

{

name:String,

relation:String,

age:Number

}

],


userId:{

type:mongoose.Schema.Types.ObjectId,

ref:"User"

}


});


module.exports=mongoose.model("Family",familySchema);