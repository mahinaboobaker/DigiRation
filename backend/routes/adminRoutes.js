import express from "express";

const router = express.Router();



router.get("/dashboard",(req,res)=>{


res.json({

families:12450,

cards:11980,

rice:25000,

kerosene:5000

});


});



export default router;