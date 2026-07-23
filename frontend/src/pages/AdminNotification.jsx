import React, {useState} from "react";
import {
Bell,
Send,
Gift,
Wheat
} from "lucide-react";


function AdminNotification(){


const [message,setMessage]=useState("");



const sendNotification=()=>{

alert("Notification sent successfully");

setMessage("");

};



return(

<div className="
min-h-screen
bg-gray-100
p-6
">



<h1 className="
text-3xl
font-bold
text-green-800
">

Announcement Management

</h1>


<p className="
text-gray-500
mt-1
">

Send updates to ration card holders

</p>








<div className="
mt-8
max-w-3xl
bg-white
rounded-3xl
shadow
p-8
">



<div className="
flex
items-center
gap-3
">


<Bell className="
text-green-700
"/>


<h2 className="
text-xl
font-bold
">

Create Notification

</h2>


</div>







<div className="
mt-6
space-y-4
">



<button className="
w-full
border
rounded-xl
p-4
text-left
hover:bg-green-50
flex
gap-3
items-center
">


<Gift className="text-orange-600"/>


<div>

<h3 className="font-bold">

Onam Kit Distribution

</h3>

<p className="text-sm text-gray-500">

Festival kit availability update

</p>


</div>


</button>







<button className="
w-full
border
rounded-xl
p-4
text-left
hover:bg-green-50
flex
gap-3
items-center
">


<Wheat className="text-green-700"/>


<div>

<h3 className="font-bold">

Rice Distribution Update

</h3>

<p className="text-sm text-gray-500">

Monthly rice allocation notice

</p>


</div>


</button>







<textarea

value={message}

onChange={(e)=>setMessage(e.target.value)}

placeholder="Type announcement message..."

className="
w-full
h-32
border
rounded-xl
p-4
mt-5
outline-none
"

/>







<button

onClick={sendNotification}

className="
bg-green-700
text-white
px-6
py-3
rounded-xl
flex
items-center
gap-2
mt-5
"


>


<Send size={18}/>

Send Notification


</button>






</div>





</div>





</div>

)

}


export default AdminNotification;