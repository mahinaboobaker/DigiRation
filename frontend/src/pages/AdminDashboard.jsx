function AdminDashboard(){


const stats=[

{
title:"Total Users",
value:"12,450",
icon:"👥"
},

{
title:"Active Ration Cards",
value:"10,820",
icon:"🪪"
},

{
title:"Pending Requests",
value:"245",
icon:"⏳"
},

{
title:"Available Stock",
value:"85%",
icon:"📦"
}

];



return(

<div className="p-8">


<h1 className="text-3xl font-bold text-green-800">
Admin Dashboard
</h1>


<p className="text-gray-600 mt-2">
DigiRation Control Panel
</p>




{/* Admin Profile */}


<div className="
mt-6
bg-green-700
text-white
rounded-xl
p-5
flex
items-center
gap-5
">


<div className="
text-5xl
">

👩‍💼

</div>



<div>

<h2 className="text-2xl font-bold">
Anjali Nair
</h2>


<p>
District Ration Administrator
</p>


</div>


</div>






{/* Statistics */}


<div className="
grid
md:grid-cols-4
gap-5
mt-8
">


{
stats.map((s,index)=>(


<div

key={index}

className="
bg-white
shadow-lg
rounded-xl
p-6
">


<div className="text-4xl">
{s.icon}
</div>


<h3 className="text-gray-500 mt-3">
{s.title}
</h3>


<p className="text-3xl font-bold text-green-700">
{s.value}
</p>



</div>


))

}


</div>







{/* Actions */}



<div className="mt-10">


<h2 className="text-2xl font-bold text-green-800">
Admin Controls
</h2>



<div className="
grid
md:grid-cols-3
gap-5
mt-5
">



<div className="
bg-white
shadow
rounded-xl
p-6
">


<h3 className="font-bold text-xl">
👥 Manage Users
</h3>


<p>
Approve or reject ration card requests
</p>


</div>





<div className="
bg-white
shadow
rounded-xl
p-6
">


<h3 className="font-bold text-xl">
📦 Manage Stock
</h3>


<p>
Update rice, wheat and sugar stock
</p>


</div>






<div className="
bg-white
shadow
rounded-xl
p-6
">


<h3 className="font-bold text-xl">
📊 Reports
</h3>


<p>
View ration distribution analytics
</p>


</div>



</div>


</div>




</div>

)

}


export default AdminDashboard;