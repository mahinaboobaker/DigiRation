function StockManagement(){


const stock=[

{
item:"Rice",
available:"2500 KG",
status:"Available",
icon:"🌾"
},

{
item:"Wheat",
available:"1200 KG",
status:"Available",
icon:"🌾"
},

{
item:"Sugar",
available:"500 KG",
status:"Low Stock",
icon:"🍚"
},

{
item:"Kerosene",
available:"800 Litre",
status:"Available",
icon:"🛢"
}

];



return(

<div className="p-8">


<h1 className="text-3xl font-bold text-green-800">
Stock Management
</h1>


<p className="text-gray-600 mt-2">
Manage ration materials and availability
</p>





{/* Add Stock Button */}

<div className="mt-6">

<button

className="
bg-green-700
text-white
px-5
py-3
rounded-lg
hover:bg-green-800
"

>

+ Add New Stock

</button>

</div>






{/* Stock Cards */}


<div className="
grid
md:grid-cols-4
gap-6
mt-8
">


{
stock.map((s,index)=>(


<div

key={index}

className="
bg-white
shadow-lg
rounded-xl
p-6
">


<div className="text-5xl">
{s.icon}
</div>


<h2 className="text-xl font-bold mt-3">
{s.item}
</h2>


<p className="text-gray-500">
Available Stock
</p>


<h3 className="
text-3xl
font-bold
text-green-700
">

{s.available}

</h3>




<span

className={

s.status==="Low Stock"

?

"bg-red-100 text-red-600 px-3 py-1 rounded-full"

:

"bg-green-100 text-green-600 px-3 py-1 rounded-full"

}

>

{s.status}

</span>



<button

className="
mt-5
w-full
bg-gray-100
py-2
rounded-lg
hover:bg-gray-200
"

>

Update Stock

</button>



</div>


))

}


</div>






{/* Recent Updates */}


<div className="
mt-10
bg-white
shadow
rounded-xl
p-6
">


<h2 className="
text-xl
font-bold
text-green-800
">

Recent Stock Updates

</h2>


<ul className="mt-4 space-y-3">


<li>
✅ Rice stock increased by 500 KG
</li>


<li>
✅ Wheat distribution completed
</li>


<li>
⚠ Sugar stock is running low
</li>


</ul>



</div>





</div>

)

}


export default StockManagement;