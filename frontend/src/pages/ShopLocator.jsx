import React from "react";
import {
MapPin,
Phone,
Clock,
Navigation,
Store
} from "lucide-react";


function ShopLocator(){


const shops=[

{
name:"Kothamangalam FPS Centre",
dealer:"Suresh Kumar",
distance:"1.2 Km",
time:"8:00 AM - 6:00 PM",
phone:"9876543210"
},

{
name:"Ernakulam PDS Outlet",
dealer:"Anil Kumar",
distance:"3.5 Km",
time:"9:00 AM - 5:30 PM",
phone:"9898989898"
}

];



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

Fair Price Shop Locator

</h1>


<p className="
text-gray-500
mt-1
">

Find your nearest ration distribution centre

</p>







<div className="
grid
md:grid-cols-2
gap-6
mt-8
">



{

shops.map((shop,index)=>(


<div

key={index}

className="
bg-white
rounded-3xl
shadow
p-6
hover:shadow-lg
transition
"


>



<div className="
flex
items-center
gap-4
">


<div className="
bg-green-100
p-4
rounded-full
">


<Store

className="text-green-700"

/>


</div>




<div>


<h2 className="
text-xl
font-bold
">

{shop.name}

</h2>


<p className="
text-gray-500
">

Fair Price Shop

</p>


</div>



</div>








<div className="
mt-6
space-y-4
">


<div className="
flex
gap-3
items-center
">


<UserIcon/>


<p>

Dealer:
<b>{shop.dealer}</b>

</p>


</div>





<div className="
flex
gap-3
items-center
">


<MapPin
className="text-red-600"
/>


<p>

Distance:
<b>{shop.distance}</b>

</p>


</div>







<div className="
flex
gap-3
items-center
">


<Clock
className="text-blue-600"
/>


<p>

Timing:
<b>{shop.time}</b>

</p>


</div>







<div className="
flex
gap-3
items-center
">


<Phone
className="text-green-600"
/>


<p>

{shop.phone}

</p>


</div>



</div>








<button className="
mt-6
w-full
bg-green-700
text-white
py-3
rounded-xl
flex
justify-center
gap-2
items-center
">


<Navigation size={18}/>


Get Direction


</button>





</div>


))


}




</div>





</div>

)

}



function UserIcon(){

return(

<div className="text-gray-500">

●

</div>

)

}



export default ShopLocator;