function Transactions(){


const transactions=[

{
date:"22 July 2026",
time:"10:30 AM",
shop:"Kochi Ration Store - 102",
item:"Rice",
quantity:"10 KG",
status:"Collected"
},

{
date:"22 July 2026",
time:"10:35 AM",
shop:"Kochi Ration Store - 102",
item:"Wheat",
quantity:"5 KG",
status:"Collected"
},

{
date:"10 July 2026",
time:"11:00 AM",
shop:"Kochi Ration Store - 102",
item:"Sugar",
quantity:"2 KG",
status:"Collected"
},

{
date:"05 July 2026",
time:"09:45 AM",
shop:"Kochi Ration Store - 102",
item:"Kerosene",
quantity:"2 Litre",
status:"Pending"
}

];



return(


<div className="p-8">


<h1 className="text-3xl font-bold text-green-800">
Transaction History
</h1>


<p className="text-gray-600 mt-2">
Your ration collection records
</p>





<div className="mt-8 bg-white rounded-xl shadow overflow-hidden">


<div className="
grid
grid-cols-5
bg-green-700
text-white
p-4
font-bold
">


<p>Date</p>
<p>Shop</p>
<p>Item</p>
<p>Quantity</p>
<p>Status</p>


</div>





{
transactions.map((t,index)=>(


<div

key={index}

className="
grid
grid-cols-5
p-4
border-b
items-center
">


<div>

<p className="font-bold">
{t.date}
</p>

<p className="text-sm text-gray-500">
{t.time}
</p>

</div>



<p>
{t.shop}
</p>



<p>
{t.item}
</p>



<p className="font-bold">
{t.quantity}
</p>




<div>

<span

className={

t.status==="Collected"

?
"bg-green-100 text-green-700 px-3 py-1 rounded-full"

:

"bg-orange-100 text-orange-700 px-3 py-1 rounded-full"

}

>

{t.status}

</span>


</div>



</div>



))


}



</div>






{/* Receipt */}


<div className="
mt-8
bg-green-50
p-6
rounded-xl
flex
justify-between
items-center
">


<div>

<h2 className="text-xl font-bold text-green-800">
Digital Receipt
</h2>


<p>
Download your ration collection receipt
</p>


</div>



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

Download Receipt

</button>



</div>




</div>


)

}


export default Transactions;