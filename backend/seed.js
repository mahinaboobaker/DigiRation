import mongoose from "mongoose";
import dotenv from "dotenv";

import Family from "./models/Family.js";
import Stock from "./models/Stock.js";
import Transaction from "./models/Transaction.js";
import Notification from "./models/Notification.js";


dotenv.config();



mongoose.connect(process.env.MONGO_URI)
.then(()=>{

console.log("Database Connected");


seed();


});





async function seed(){


await Family.deleteMany();

await Stock.deleteMany();

await Transaction.deleteMany();

await Notification.deleteMany();





const family = await Family.create({

familyHead:{

name:"Lakshmi Amma",

age:68,

gender:"Female",

phone:"9876543210"

},


rationCardNumber:"KL-ERK-000245",


cardType:"BPL",


district:"Ernakulam",

taluk:"Kothamangalam",

village:"Pallarimangalam",


rationShopNumber:"ARS-245",



members:[

{

name:"Ravi Kumar",

relation:"Son",

age:40,

gender:"Male"

},

{

name:"Anjali",

relation:"Daughter",

age:35,

gender:"Female"

},

{

name:"Arjun",

relation:"Grandson",

age:15,

gender:"Male"

}

],


totalMembers:4


});








await Stock.create({

shopNumber:"ARS-245",

shopOwner:"Civil Supplies Store",


location:{


district:"Ernakulam",

taluk:"Kothamangalam",

village:"Pallarimangalam"

},



items:[


{

itemName:"Matta Rice",

category:"Rice",

unit:"Kg",

availableQuantity:850

},


{

itemName:"White Rice",

category:"Rice",

unit:"Kg",

availableQuantity:600

},


{

itemName:"Wheat",

category:"Grains",

unit:"Kg",

availableQuantity:300

},


{

itemName:"Sugar",

category:"Sugar",

unit:"Kg",

availableQuantity:200

},


{

itemName:"Kerosene",

category:"Kerosene",

unit:"Litres",

availableQuantity:250

}


],



onamKit:[

{

itemName:"Sugar",

quantity:"1 Kg"

},

{

itemName:"Coconut Oil",

quantity:"1 Litre"

},

{

itemName:"Dal",

quantity:"1 Kg"

}

]

});








await Transaction.create({

transactionId:"TRX20260722001",


familyId:family._id,


rationCardNumber:
"KL-ERK-000245",


shopNumber:
"ARS-245",



shopName:
"Kothamangalam Ration Shop",



items:[


{

itemName:"Matta Rice",

quantity:"25",

unit:"Kg"

},


{

itemName:"Sugar",

quantity:"2",

unit:"Kg"

}


],



payment:{


amount:0,


method:"Government Subsidy"


},



qrCode:"DIGIRATION-TRX20260722001"


});









await Notification.create({

title:"Onam Kit Distribution 2026",


message:
"Eligible BPL families can collect Onam kit from ration shop on 25 August 2026.",


type:"Onam Kit",


target:"BPL"


});






console.log(
"DigiRation Sample Data Added"
);



process.exit();



}