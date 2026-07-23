import express from "express";

const router = express.Router();



router.get("/",(req,res)=>{


res.json({

families:12450,

activeCards:11980,

rice:"25000 Kg",

kerosene:"5000 L",

monthlyDistribution:"85%",

pendingRequests:35


});


});



export default router;