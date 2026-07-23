import React from "react";



function NotificationBar({show,setShow}){



const notifications=[

"Monthly rice quota is available",

"Your ration card is active",

"Next distribution date: 05 August 2026",

"Stock updated by admin"

];





if(!show){

return null;

}





return(

<div className="
fixed
top-24
right-8
w-96
bg-white
rounded-3xl
shadow-2xl
z-50
p-6
">






<div className="
flex
justify-between
items-center
mb-5
">


<h2 className="
text-xl
font-bold
text-green-800
">

Notifications

</h2>




<button

onClick={()=>setShow(false)}

className="
text-red-500
font-bold
"

>

X

</button>



</div>








<div className="
space-y-3
">



{

notifications.map((item,index)=>(


<div

key={index}

className="
bg-green-50
rounded-xl
p-4
text-gray-700
"

>

{item}

</div>



))


}



</div>






</div>


)


}


export default NotificationBar;