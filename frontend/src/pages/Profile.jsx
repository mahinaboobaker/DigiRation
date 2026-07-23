import React,{useState} from "react";


function Profile({user}){


const [edit,setEdit]=useState(false);



const [name,setName]=useState(

user?.name || "Lakshmi Amma"

);



const [phone,setPhone]=useState(

user?.phone || "9876543210"

);





return(

<div>


<h1 className="
text-3xl
font-bold
text-green-800
">

Profile

</h1>


<p className="
text-gray-500
mt-2
">

Family head account details

</p>







<div className="
bg-white
rounded-3xl
shadow
p-8
mt-8
max-w-2xl
">





<div className="
flex
items-center
gap-5
">


<div className="
w-24
h-24
rounded-full
bg-green-100
flex
items-center
justify-center
text-green-800
text-4xl
font-bold
">


{name.charAt(0)}


</div>




<div>


<h2 className="
text-2xl
font-bold
">

{name}

</h2>



<p className="
text-green-700
">

Family Head

</p>


</div>



</div>








<div className="
mt-8
space-y-5
">





<div>


<label className="
text-gray-500
">

Name

</label>


<input

disabled={!edit}

value={name}

onChange={(e)=>setName(e.target.value)}

className="
w-full
border
rounded-xl
p-3
mt-1
"

/>


</div>








<div>


<label className="
text-gray-500
">

Mobile Number

</label>


<input

disabled={!edit}

value={phone}

onChange={(e)=>setPhone(e.target.value)}

className="
w-full
border
rounded-xl
p-3
mt-1
"

/>


</div>








<div>


<label className="
text-gray-500
">

Role

</label>


<input

disabled

value="Female Family Head"

className="
w-full
border
rounded-xl
p-3
mt-1
"

/>


</div>





</div>








<button

onClick={()=>setEdit(!edit)}

className="
mt-8
bg-green-800
text-white
px-8
py-3
rounded-xl
font-bold
"

>


{

edit
?
"Save Changes"
:
"Edit Profile"

}



</button>







</div>






</div>


)

}



export default Profile;