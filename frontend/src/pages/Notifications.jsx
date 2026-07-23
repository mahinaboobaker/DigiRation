function Notifications(){


const notifications=[

{
title:"Ration Kit Ready",
message:"Your August ration kit is ready for collection.",
date:"22 July 2026",
type:"Kit"
},

{
title:"Rice Stock Updated",
message:"10 KG rice quota has been added to your card.",
date:"20 July 2026",
type:"Stock"
},

{
title:"Distribution Reminder",
message:"Please collect your ration before 31 August 2026.",
date:"18 July 2026",
type:"Reminder"
},

{
title:"Government Update",
message:"Digital ration services have been updated.",
date:"15 July 2026",
type:"Official"
}

];



return(


<div className="p-8">


<h1 className="text-3xl font-bold text-green-800">
Notifications
</h1>


<p className="text-gray-600 mt-2">
DigiRation alerts and updates
</p>





<div className="mt-8 space-y-5">



{
notifications.map((n,index)=>(


<div

key={index}

className="
bg-white
shadow-lg
rounded-xl
p-5
flex
justify-between
items-center
border-l-8
border-green-600
">


<div>


<h2 className="text-xl font-bold text-green-700">

🔔 {n.title}

</h2>


<p className="mt-2 text-gray-600">

{n.message}

</p>



<p className="text-sm text-gray-400 mt-2">

{n.date}

</p>


</div>





<span

className="

bg-green-100

text-green-700

px-4

py-2

rounded-full

font-semibold

"

>

{n.type}

</span>



</div>



))


}


</div>





</div>


)

}


export default Notifications;