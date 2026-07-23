import React,{useState} from "react";
import {
Search,
QrCode,
Wheat,
Fuel,
CheckCircle,
Receipt
} from "lucide-react";


function ShopOwner(){


const [card,setCard]=useState("");

const [verified,setVerified]=useState(false);

const [issued,setIssued]=useState(false);



const [items,setItems]=useState([

{
name:"Vellari Rice",
qty:"10 Kg"
},

{
name:"Kuthari Rice",
qty:"15 Kg"
},

{
name:"Wheat",
qty:"5 Kg"
},

{
name:"Kerosene",
qty:"5 L"
}

]);



const verify=()=>{

setVerified(true);

};





const issueRation=()=>{


setIssued(true);


localStorage.setItem(

"transaction",

JSON.stringify({

card:"KL-2026-458921",

date:new Date().toLocaleDateString(),

items:items

})

);


};







return(

<div className="
min-h-screen
bg-gray-100
p-6
">



<h1 className="
text-3xl
font-bold
text-green-800
">

FPS Dealer Dashboard

</h1>


<p className="
text-gray-500
">

Fair Price Shop Distribution System

</p>






<div className="
grid
md:grid-cols-3
gap-6
mt-8
">



<div className="
bg-white
rounded-2xl
shadow
p-6
">


<QrCode
size={40}
className="text-green-700"
/>


<h2 className="
font-bold
text-xl
mt-4
">

QR Verify

</h2>


</div>





<div className="
bg-white
rounded-2xl
shadow
p-6
">


<Wheat
size={40}
className="text-green-700"
/>


<h2 className="
font-bold
mt-4
">

Rice Stock

</h2>


<p className="
text-2xl
font-bold
text-green-700
">

850 Kg

</p>


</div>





<div className="
bg-white
rounded-2xl
shadow
p-6
">


<Fuel
size={40}
className="text-yellow-600"
/>


<h2 className="
font-bold
mt-4
">

Kerosene

</h2>


<p className="
text-2xl
font-bold
">

250 L

</p>


</div>



</div>









<div className="
bg-white
rounded-2xl
shadow
p-6
mt-8
max-w-xl
">


<h2 className="
text-xl
font-bold
mb-4
">

Customer Verification

</h2>



<div className="
flex
gap-3
">


<input

className="
border
p-3
rounded-xl
flex-1
"

placeholder="Ration Card Number"

value={card}

onChange={
e=>setCard(e.target.value)
}

/>



<button

onClick={verify}

className="
bg-green-700
text-white
px-5
rounded-xl
"

>

<Search/>

</button>


</div>








{

verified &&


<div className="
mt-6
bg-green-50
p-5
rounded-xl
">


<div className="
flex
gap-2
text-green-700
font-bold
">


<CheckCircle/>

Verified Customer

</div>




<h2 className="
font-bold
mt-3
">

Lakshmi Amma

</h2>


<p>

Card No: KL-2026-458921

</p>






<h3 className="
font-bold
mt-5
">

Monthly Items

</h3>



{

items.map((item,index)=>(

<div

key={index}

className="
flex
justify-between
bg-white
p-3
rounded-lg
mt-2
"

>

<span>

{item.name}

</span>


<b>

{item.qty}

</b>


</div>


))


}






<button

onClick={issueRation}

className="
mt-5
bg-green-700
text-white
w-full
py-3
rounded-xl
font-bold
"

>

Issue Ration

</button>





</div>


}




{

issued &&


<div className="
mt-6
bg-blue-50
p-5
rounded-xl
">


<div className="
flex
gap-2
font-bold
text-blue-700
">


<Receipt/>

Distribution Receipt Generated


</div>



<p className="mt-3">

Customer: Lakshmi Amma

</p>


<p>

Card: KL-2026-458921

</p>


<p>

Date: {new Date().toLocaleDateString()}

</p>



</div>


}



</div>






</div>


)


}


export default ShopOwner;