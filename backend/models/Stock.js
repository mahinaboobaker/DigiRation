import mongoose from "mongoose";


const stockSchema = new mongoose.Schema({

    shopNumber: {

        type:String,

        required:true

    },


    shopOwner: {

        type:String,

        default:""

    },


    location: {

        district:String,

        taluk:String,

        village:String

    },



    items:[

        {

            itemName:{

                type:String,

                required:true

            },


            category:{

                type:String,

                enum:[

                    "Rice",
                    "Grains",
                    "Sugar",
                    "Oil",
                    "Kerosene",
                    "Essential"

                ],

                default:"Rice"

            },


            unit:{

                type:String,

                default:"Kg"

            },


            availableQuantity:{

                type:Number,

                default:0

            },


            allocatedQuantity:{

                type:Number,

                default:0

            },


            receivedQuantity:{

                type:Number,

                default:0

            },


            lastUpdated:{

                type:Date,

                default:Date.now

            }


        }

    ],




    onamKit:[

        {

            itemName:String,

            quantity:String

        }

    ],




    updatedBy:{

        type:String,

        default:"Admin"

    }


},

{

timestamps:true

}

);





const Stock =

mongoose.models.Stock ||

mongoose.model("Stock",stockSchema);



export default Stock;