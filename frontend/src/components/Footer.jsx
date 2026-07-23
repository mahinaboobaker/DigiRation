import React from "react";
import {
ShieldCheck
} from "lucide-react";


function Footer(){

return(

<footer className="
bg-green-800
text-white
mt-10
p-6
">


<div className="
max-w-7xl
mx-auto
flex
flex-col
md:flex-row
justify-between
items-center
">


<div className="
flex
items-center
gap-3
">


<ShieldCheck/>


<div>

<h2 className="
font-bold
text-lg
">

DigiRation Kerala

</h2>


<p className="
text-sm
opacity-80
">

Digital Public Distribution System

</p>


</div>


</div>





<p className="
text-sm
mt-4
md:mt-0
">


© 2026 Kerala PDS | DigiRation Portal


</p>




</div>


</footer>


)


}


export default Footer;