import express from "express";
import Family from "../models/Family.js";


const router = express.Router();



// GET ALL FAMILIES (ADMIN)

router.get("/", async(req,res)=>{


try{


const families = await Family.find();



res.json(families);



}

catch(error){


res.status(500).json({

message:error.message

});


}


});







// GET SINGLE FAMILY

router.get("/:id", async(req,res)=>{


try{


const family = await Family.findById(req.params.id);



if(!family){


return res.status(404).json({

message:"Family not found"

});


}



res.json(family);



}

catch(error){


res.status(500).json({

message:error.message

});


}



});








// CREATE FAMILY

router.post("/", async(req,res)=>{


try{


const family = new Family(req.body);



await family.save();



res.json({

success:true,

message:"Family Registered Successfully",

family

});



}

catch(error){


res.status(500).json({

message:error.message

});


}



});








// ADD FAMILY MEMBER

router.post("/:id/member", async(req,res)=>{


try{


const family = await Family.findById(req.params.id);



if(!family){


return res.status(404).json({

message:"Family not found"

});


}






family.members.push(req.body);



family.totalMembers =
family.members.length + 1;



await family.save();





res.json({

success:true,

message:"Member Added",

family

});



}

catch(error){


res.status(500).json({

message:error.message

});


}



});









// REMOVE FAMILY MEMBER

router.delete("/:id/member/:memberId", async(req,res)=>{


try{


const family = await Family.findById(req.params.id);



family.members =
family.members.filter(

member =>

member._id.toString() !== req.params.memberId

);




family.totalMembers =
family.members.length + 1;



await family.save();




res.json({

success:true,

message:"Member Removed"

});



}

catch(error){


res.status(500).json({

message:error.message

});


}



});





export default router;