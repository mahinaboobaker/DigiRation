import express from "express";
import RationCard from "../models/RationCard.js";


const router = express.Router();





router.get("/",async(req,res)=>{


try{


const card = await RationCard.findOne();


res.json(card);



}

catch(error){


res.status(500).json({

message:"Server Error"

});


}


});








router.post("/",async(req,res)=>{


try{


const card = new RationCard(req.body);



await card.save();



res.json({

success:true,

message:"Ration Card Created"

});



}

catch(error){


res.status(500).json({

message:error.message

});


}


});





export default router;