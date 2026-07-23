function Quota(){

const quotaData=[
{
item:"Rice",
total:"10 KG",
used:"7.5 KG",
remaining:"2.5 KG",
icon:"🌾"
},
{
item:"Wheat",
total:"5 KG",
used:"3 KG",
remaining:"2 KG",
icon:"🌾"
},
{
item:"Sugar",
total:"2 KG",
used:"2 KG",
remaining:"0 KG",
icon:"🍚"
},
{
item:"Kerosene",
total:"2 Litre",
used:"0.5 Litre",
remaining:"1.5 Litre",
icon:"🛢"
}
];


return(

<div className="p-8">


<h1 className="text-3xl font-bold text-green-800">
Monthly Ration Quota
</h1>


<p className="text-gray-600 mt-2">
August 2026 Allocation
</p>



<div className="grid md:grid-cols-2 gap-6 mt-8">



{
quotaData.map((q,index)=>(


<div 
key={index}
className="
bg-white
rounded-xl
shadow-lg
p-6
">


<div className="flex justify-between">


<div>

<h2 className="text-xl font-bold">
{q.icon} {q.item}
</h2>


<p className="text-gray-500">
Monthly Limit : {q.total}
</p>

</div>



<div className="
text-right
">

<p className="text-green-700 font-bold">
Available
</p>

<h3 className="text-2xl font-bold">
{q.remaining}
</h3>


</div>


</div>






<div className="mt-5">


<div className="
w-full
bg-gray-200
rounded-full
h-3
">


<div

className="
bg-green-600
h-3
rounded-full
"

style={{
width:
q.item==="Sugar"
?
"100%"
:
q.item==="Rice"
?
"75%"
:
q.item==="Wheat"
?
"60%"
:
"25%"
}}

>

</div>


</div>



<div className="
flex
justify-between
mt-3
text-sm
">


<span>
Collected: {q.used}
</span>


<span>
Total: {q.total}
</span>


</div>


</div>




</div>


))


}


</div>



</div>

)

}


export default Quota;