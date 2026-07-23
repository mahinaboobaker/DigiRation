function UserManagement(){


const users=[

{
name:"Amina Fathima",
location:"Kochi, Kerala",
members:4,
card:"BPL",
status:"Pending"
},

{
name:"Fathima Beevi",
location:"Aluva, Kerala",
members:5,
card:"APL",
status:"Approved"
},

{
name:"Rahman Family",
location:"Ernakulam, Kerala",
members:3,
card:"BPL",
status:"Pending"
}

];



return(

<div className="p-8">


<h1 className="text-3xl font-bold text-green-800">
User Management
</h1>


<p className="text-gray-600 mt-2">
Verify and manage ration card applications
</p>





<div className="mt-8 bg-white shadow rounded-xl overflow-hidden">



<div className="
grid
grid-cols-6
bg-green-700
text-white
p-4
font-bold
">


<p>Name</p>
<p>Location</p>
<p>Members</p>
<p>Card Type</p>
<p>Status</p>
<p>Action</p>


</div>





{
users.map((user,index)=>(


<div

key={index}

className="
grid
grid-cols-6
p-4
border-b
items-center
">


<p className="font-bold">
{user.name}
</p>


<p>
{user.location}
</p>


<p>
{user.members}
</p>


<p>
{user.card}
</p>



<span

className={

user.status==="Approved"

?

"bg-green-100 text-green-700 px-3 py-1 rounded-full"

:

"bg-orange-100 text-orange-700 px-3 py-1 rounded-full"

}

>

{user.status}

</span>





<div className="flex gap-2">


<button

className="
bg-green-600
text-white
px-3
py-1
rounded
"

>

Approve

</button>




<button

className="
bg-red-500
text-white
px-3
py-1
rounded
"

>

Reject

</button>


</div>



</div>



))

}



</div>






{/* Verification Rules */}


<div className="
mt-8
bg-green-50
p-5
rounded-xl
">


<h2 className="text-xl font-bold text-green-800">
Verification Rules
</h2>


<ul className="mt-3 space-y-2">


<li>
✅ Family head must be verified
</li>


<li>
✅ Address proof required
</li>


<li>
✅ Number of family members checked
</li>


<li>
✅ Ration card category approved
</li>


</ul>


</div>




</div>

)

}


export default UserManagement;