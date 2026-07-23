import React from "react";
import {ShieldCheck} from "lucide-react";


function Loading(){

return(

<div className="
min-h-screen
flex
items-center
justify-center
bg-gradient-to-br
from-green-700
to-emerald-500
">


<div className="
text-center
text-white
">


<div className="
bg-white/20
w-24
h-24
rounded-full
flex
items-center
justify-center
mx-auto
animate-pulse
">


<ShieldCheck size={55}/>


</div>



<h1 className="
text-4xl
font-bold
mt-6
">

DigiRation

</h1>



<p className="
mt-2
">

Kerala Digital Public Distribution System

</p>



<div className="
mt-5
animate-spin
border-4
border-white
border-t-transparent
w-8
h-8
rounded-full
mx-auto
">

</div>


</div>


</div>

)

}


export default Loading;