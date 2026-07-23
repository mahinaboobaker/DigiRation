import React from "react";
import {
Receipt,
CalendarDays,
Store,
Wheat,
Fuel,
CheckCircle
} from "lucide-react";


function TransactionHistory(){


const transactions=[


{
date:"22 July 2026",
shop:"Anand FPS Store",
items:[
"Vellari Rice - 10 Kg",
"Kuthari Rice - 15 Kg",
"Sugar - 2 Kg"
]
},



{
date:"22 June 2026",
shop:"Anand FPS Store",
items:[
"Wheat - 5 Kg",
"Kerosene - 5 L"
]
},



{
date:"22 May 2026",
shop:"Anand FPS Store",
items:[
"Vellari Rice - 10 Kg",
"Sugar - 2 Kg"
]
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

Transaction History

</h1>


<p className="
text-gray-500
mt-2
">

Your previous ration collections

</p>







<div className="
mt-8
space-y-6
">


{

transactions.map((transaction,index)=>(


<div

key={index}

className="
bg-white
rounded-2xl
shadow
p-6
border
"

>


<div className="
flex
justify-between
items-center
">


<div className="
flex
gap-3
items-center
">


<div className="
bg-green-100
p-3
rounded-full
">


<Receipt
className="text-green-700"
/>


</div>



<div>


<h2 className="
font-bold
text-xl
">

Digital Receipt

</h2>


<p className="
text-gray-500
flex
gap-2
items-center
">


<CalendarDays size={16}/>

{transaction.date}


</p>


</div>


</div>





<div className="
flex
items-center
gap-2
text-green-600
font-bold
">


<CheckCircle size={18}/>

Completed


</div>


</div>









<div className="
mt-5
bg-gray-50
rounded-xl
p-4
">


<p className="
flex
items-center
gap-2
font-semibold
">


<Store size={18}/>

{transaction.shop}


</p>



<div className="
mt-3
space-y-2
">


{

transaction.items.map((item,i)=>(


<div

key={i}

className="
flex
items-center
gap-2
text-gray-700
"


>


{

item.includes("Kerosene")

?

<Fuel size={16}/>

:

<Wheat size={16}/>

}



{item}


</div>


))


}



</div>


</div>






<button className="
mt-5
bg-green-700
text-white
px-5
py-2
rounded-xl
">


Download Receipt


</button>




</div>


))


}



</div>







</div>


)


}


export default TransactionHistory;