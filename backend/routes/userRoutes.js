import express from "express";
import User from "../models/User.js";


const router = express.Router();



// Create User

router.post("/register",async(req,res)=>{

try{


const user = await User.create(req.body);


res.json({

message:"User Created",

user

});


}
catch(error){

res.status(500).json({

message:error.message

});

}


});





// Get Users

router.get("/",async(req,res)=>{

const users = await User.find();

res.json(users);

});



export default router;