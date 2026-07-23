import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Package,
  History,
  Bell,
  Warehouse
} from "lucide-react";


function Sidebar(){

return(

<div className="
w-64
bg-green-800
text-white
min-h-screen
p-5
">


<h1 className="
text-2xl
font-bold
mb-8
">

🌾 DigiRation

</h1>




<nav className="space-y-3">



<Link
to="/dashboard"
className="
flex
items-center
gap-3
p-3
rounded-lg
hover:bg-green-700
">

<LayoutDashboard size={20}/>

Dashboard

</Link>





<Link
to="/family"
className="
flex
items-center
gap-3
p-3
rounded-lg
hover:bg-green-700
">

<Users size={20}/>

Family Members

</Link>







<Link
to="/ration-card"
className="
flex
items-center
gap-3
p-3
rounded-lg
hover:bg-green-700
">

<CreditCard size={20}/>

Ration Card

</Link>








<Link
to="/quota"
className="
flex
items-center
gap-3
p-3
rounded-lg
hover:bg-green-700
">

<Package size={20}/>

Monthly Quota

</Link>







<Link
to="/transactions"
className="
flex
items-center
gap-3
p-3
rounded-lg
hover:bg-green-700
">

<History size={20}/>

Transactions

</Link>







<Link
to="/notifications"
className="
flex
items-center
gap-3
p-3
rounded-lg
hover:bg-green-700
">

<Bell size={20}/>

Notifications

</Link>







<Link
to="/stock-management"
className="
flex
items-center
gap-3
p-3
rounded-lg
hover:bg-green-700
">

<Warehouse size={20}/>

Stock Management

</Link>




</nav>




<div className="
mt-10
bg-green-700
rounded-xl
p-4
">


<p className="text-sm">
Logged in as
</p>


<h3 className="font-bold">
Amina Fathima
</h3>


<p className="text-xs">
Family Head
</p>


</div>



</div>


)

}


export default Sidebar;