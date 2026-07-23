import express from "express";
import Stock from "../models/Stock.js";


const router = express.Router();




// GET ALL STOCK

router.get("/",async(req,res)=>{


try{


const stock = await Stock.find();



res.json(stock);



}

catch(error){


res.status(500).json({

message:error.message

});


}


});







// GET SINGLE SHOP STOCK

router.get("/:id",async(req,res)=>{


try{


const stock = await Stock.findById(req.params.id);



res.json(stock);



}

catch(error){


res.status(500).json({

message:error.message

});


}


});









// CREATE NEW RATION SHOP STOCK

router.post("/",async(req,res)=>{


try{


const stock = new Stock(req.body);



await stock.save();



res.json({

success:true,

message:"Stock Added Successfully",

stock

});



}

catch(error){


res.status(500).json({

message:error.message

});


}



});









// ADD NEW ITEM TO STOCK

router.post("/:id/item",async(req,res)=>{


try{


const stock = await Stock.findById(req.params.id);



if(!stock){


return res.status(404).json({

message:"Stock not found"

});


}





stock.items.push(req.body);



await stock.save();





res.json({

success:true,

message:"Item Added",

stock

});



}

catch(error){


res.status(500).json({

message:error.message

});


}



});









// UPDATE ITEM QUANTITY

router.put("/:id/item/:itemId",async(req,res)=>{


try{


const stock = await Stock.findById(req.params.id);



const item = stock.items.id(

req.params.itemId

);




if(!item){


return res.status(404).json({

message:"Item not found"

});


}




item.availableQuantity =
req.body.availableQuantity;



item.lastUpdated =
Date.now();




await stock.save();




res.json({

success:true,

message:"Stock Updated",

stock

});



}

catch(error){


res.status(500).json({

message:error.message

});


}


});









// ADD ONAM KIT ITEMS

router.post("/:id/onam-kit",async(req,res)=>{


try{


const stock = await Stock.findById(req.params.id);



stock.onamKit.push(req.body);



await stock.save();




res.json({

success:true,

message:"Onam Kit Added",

stock

});



}

catch(error){


res.status(500).json({

message:error.message

});


}



});





export default router;