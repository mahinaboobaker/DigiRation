import React from "react";
import {
  ShieldCheck,
  QrCode,
  Users,
  Wheat
} from "lucide-react";


function DigitalCard(){


return(

<div className="p-6">


<h1 className="
text-2xl
font-bold
text-green-700
mb-5
">
Digital Ration Card
</h1>



{/* Card */}

<div className="
max-w-xl
rounded-2xl
overflow-hidden
shadow-2xl
bg-gradient-to-br
from-blue-700
to-blue-500
text-white
">


{/* Header */}

<div className="
p-5
flex
items-center
justify-between
border-b
border-white/30
">


<div className="
flex
items-center
gap-3
">


<div className="
bg-white
p-2
rounded-full
">


<ShieldCheck
className="text-blue-700"
/>


</div>


<div>

<h2 className="
font-bold
text-xl
">
Kerala Ration Card
</h2>


<p className="
text-sm
opacity-80
">
Digital Public Distribution System
</p>


</div>


</div>



<div className="
bg-white
text-blue-700
px-3
py-1
rounded-lg
font-bold
">

APL

</div>


</div>





{/* Body */}

<div className="p-6">



<div className="
grid
grid-cols-2
gap-5
">


<div>

<p className="text-sm opacity-80">
Card Holder
</p>

<h3 className="font-bold text-lg">
Lakshmi Amma
</h3>

</div>




<div>

<p className="text-sm opacity-80">
Card Number
</p>

<h3 className="font-bold">
KL-2026-458921
</h3>

</div>




<div>

<p className="text-sm opacity-80">
District
</p>

<h3 className="font-bold">
Ernakulam
</h3>

</div>




<div>

<p className="text-sm opacity-80">
Status
</p>

<h3 className="font-bold text-green-200">
Active
</h3>

</div>


</div>




{/* Quota */}

<div className="
mt-6
bg-white/20
rounded-xl
p-4
">


<div className="
flex
items-center
gap-3
">


<Wheat/>

<div>

<p>
Monthly Quota
</p>

<h3 className="font-bold">
Rice 25Kg + Wheat 5Kg
</h3>

</div>


</div>


</div>






{/* QR */}

<div className="
mt-5
flex
justify-between
items-center
">


<div>

<p className="text-sm opacity-80">
Family Members
</p>


<div className="
flex
items-center
gap-2
font-bold
">

<Users size={18}/>

5 Members

</div>


</div>




<div className="
bg-white
p-3
rounded-xl
">


<QrCode
className="text-blue-700"
size={45}
/>


</div>



</div>


</div>



</div>



</div>


)

}


export default DigitalCard;