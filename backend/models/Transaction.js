import mongoose from "mongoose";


const transactionSchema = new mongoose.Schema({



transactionId:{

    type:String,

    required:true,

    unique:true

},



familyId:{

    type:mongoose.Schema.Types.ObjectId,

    ref:"Family",

    required:true

},



rationCardNumber:{

    type:String,

    required:true

},



shopNumber:{

    type:String,

    required:true

},



shopName:{

    type:String,

    default:""

},



items:[

{

    itemName:String,


    quantity:String,


    unit:String


}

],




payment:{


    amount:{

        type:Number,

        default:0

    },


    method:{

        type:String,

        enum:[

            "Government Subsidy",

            "UPI",

            "Cash"

        ],

        default:"Government Subsidy"

    },


    status:{

        type:String,

        default:"Completed"

    }


},





qrCode:{


    type:String,

    default:""

},





collectedBy:{


    type:String,

    default:"Family Head"

},





collectionDate:{


    type:Date,

    default:Date.now

},




status:{


    type:String,

    enum:[

        "Completed",

        "Pending",

        "Cancelled"

    ],

    default:"Completed"


}



},


{

timestamps:true

}

);





const Transaction =

mongoose.models.Transaction ||

mongoose.model(
"Transaction",
transactionSchema
);



export default Transaction;