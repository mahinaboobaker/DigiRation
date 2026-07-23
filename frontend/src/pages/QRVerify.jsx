import React, {useState} from "react";
import {
QrCode,
ShieldCheck,
Search,
User,
CreditCard
} from "lucide-react";


function QRVerify(){


const [verified,setVerified] = useState(false);


const verifyCard = ()=>{

setVerified(true);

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

QR Card Verification

</h1>


<p className="
text-gray-500
mt-1
">

Verify digital ration card authenticity

</p>







<div className="
mt-8
max-w-xl
bg-white
rounded-3xl
shadow
p-8
">



<div className="
flex
justify-center
">

<div className="
bg-green-100
p-6
rounded-full
">

<QrCode

size={60}

className="text-green-700"

/>

</div>

</div>





<h2 className="
text-xl
font-bold
text-center
mt-5
">

Scan / Enter Card Number

</h2>







<div className="
mt-6
flex
items-center
border
rounded-xl
px-4
">


<CreditCard/>

<input

className="
w-full
p-3
outline-none
"

placeholder="Enter Ration Card Number"

/>


</div>






<button

onClick={verifyCard}

className="
mt-5
w-full
bg-green-700
text-white
py-3
rounded-xl
flex
justify-center
items-center
gap-2
font-bold
">


<Search size={18}/>

Verify Card


</button>









{

verified &&


<div className="
mt-8
bg-green-50
border
border-green-200
rounded-2xl
p-5
">


<div className="
flex
items-center
gap-3
text-green-700
">


<ShieldCheck/>

<h2 className="
font-bold
">

Card Verified

</h2>


</div>





<div className="
mt-5
space-y-3
">


<p>

Holder:
<b> Lakshmi Amma</b>

</p>



<p>

Card No:
<b> KL-2026-458921</b>

</p>



<p>

Category:
<b> APL</b>

</p>



<p>

Status:
<b className="text-green-600">
Active
</b>

</p>



</div>



</div>



}




</div>





</div>


)


}


export default QRVerify;