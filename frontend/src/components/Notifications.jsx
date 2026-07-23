function Notifications(){

const alerts=[
"Your monthly ration kit is ready",
"Rice stock added for August",
"OTP verified successfully"
]


return(

<div className="p-6">


<h1 className="text-2xl font-bold">
Notifications
</h1>


{
alerts.map((a,i)=>(

<div 
key={i}
className="bg-green-50 p-4 mt-3 rounded-lg shadow">

🔔 {a}

</div>

))
}


</div>

)

}

export default Notifications;