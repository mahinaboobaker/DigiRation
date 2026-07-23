import mongoose from "mongoose";


const notificationSchema = new mongoose.Schema({



title:{

    type:String,

    required:true

},



message:{

    type:String,

    required:true

},



type:{

    type:String,

    enum:[

        "Ration Update",

        "Onam Kit",

        "Government Notice",

        "Stock Update",

        "Emergency"

    ],

    default:"Ration Update"

},



target:{

    type:String,

    enum:[

        "All",

        "APL",

        "BPL",

        "AAY"

    ],

    default:"All"

},



image:{

    type:String,

    default:""

},



date:{

    type:Date,

    default:Date.now

},



status:{

    type:String,

    enum:[

        "Active",

        "Expired"

    ],

    default:"Active"

}



},{

timestamps:true

});





const Notification =

mongoose.models.Notification ||

mongoose.model(
"Notification",
notificationSchema
);



export default Notification;