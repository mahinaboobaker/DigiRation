import express from "express";
import Notification from "../models/Notification.js";


const router = express.Router();





// GET ALL ACTIVE NOTIFICATIONS

router.get("/", async(req,res)=>{


try{


const notifications = await Notification.find({

status:"Active"

})
.sort({

date:-1

});



res.json(notifications);



}

catch(error){


res.status(500).json({

message:error.message

});


}



});









// CREATE NOTIFICATION (ADMIN)

router.post("/", async(req,res)=>{


try{


const notification = new Notification(req.body);



await notification.save();




res.json({

success:true,

message:"Notification Created",

notification

});



}

catch(error){


res.status(500).json({

message:error.message

});


}



});









// DELETE NOTIFICATION

router.delete("/:id",async(req,res)=>{


try{


await Notification.findByIdAndDelete(

req.params.id

);



res.json({

success:true,

message:"Notification Removed"

});



}

catch(error){


res.status(500).json({

message:error.message

});


}


});







export default router;