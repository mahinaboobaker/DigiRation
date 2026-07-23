router.post("/", async(req,res)=>{


try{


const transactionId =
"TRX" + Date.now();





const qrData = JSON.stringify({

transactionId,

rationCardNumber:
req.body.rationCardNumber,

shopNumber:
req.body.shopNumber,

items:
req.body.items,

date:
new Date()


});





const qrImage =
await QRCode.toDataURL(qrData);







const transaction = new Transaction({


transactionId,


familyId:
req.body.familyId,


rationCardNumber:
req.body.rationCardNumber,


shopNumber:
req.body.shopNumber,


shopName:
req.body.shopName,


items:
req.body.items,



payment:
req.body.payment,



qrCode:
qrImage,


status:
"Completed"


});






await transaction.save();






res.json({

success:true,

message:
"Ration Collection Completed",

transaction

});





}

catch(error){


res.status(500).json({

message:error.message

});


}



});