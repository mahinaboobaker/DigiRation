import React from "react";
import {
CreditCard,
ShieldCheck,
QrCode,
Download
} from "lucide-react";


function DigitalCard(){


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

Digital Ration Card

</h1>


<p className="
text-gray-500
mt-1
">

Kerala Public Distribution System

</p>







<div className="
mt-8
max-w-4xl
bg-gradient-to-r
from-blue-700
to-blue-500
rounded-3xl
shadow-2xl
p-8
text-white
">





<div className="
flex
justify-between
items-center
">



<div>


<p className="
text-sm
opacity-80
">

Government of Kerala

</p>


<h2 className="
text-2xl
font-bold
">

Digital Ration Card

</h2>


</div>



<CreditCard size={55}/>


</div>









<div className="
mt-8
grid
md:grid-cols-2
gap-6
">



<div>


<p className="opacity-70 text-sm">

Card Holder

</p>


<h3 className="
text-xl
font-bold
">

Lakshmi Amma

</h3>


</div>





<div>


<p className="opacity-70 text-sm">

Ration Card Number

</p>


<h3 className="
font-bold
">

KL-2026-458921

</h3>


</div>






<div>


<p className="opacity-70 text-sm">

Card Category

</p>


<h3 className="
font-bold
">

APL

</h3>


</div>





<div>


<p className="opacity-70 text-sm">

District

</p>


<h3 className="
font-bold
">

Ernakulam

</h3>


</div>




</div>








<div className="
mt-8
bg-white/20
rounded-xl
p-5
flex
justify-between
items-center
">



<div>


<p className="
text-sm
opacity-80
">

Family Members

</p>


<h2 className="
text-2xl
font-bold
">

4 Members

</h2>


</div>






<div className="
bg-white
p-4
rounded-xl
text-blue-700
">


<QrCode size={55}/>


</div>



</div>








<div className="
mt-6
flex
items-center
gap-2
">


<ShieldCheck/>

<span>

Verified Digital Card

</span>


</div>





</div>










<button className="
mt-6
bg-green-700
text-white
px-6
py-3
rounded-xl
flex
items-center
gap-2
">


<Download size={18}/>

Download Card


</button>







</div>


)


}


export default DigitalCard;