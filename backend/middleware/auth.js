import jwt from "jsonwebtoken";


const SECRET="digiration_secret_key";



const auth=(req,res,next)=>{


const header=req.headers.authorization;



if(!header){


return res.status(401).json({

message:"Access denied"

});


}




const token=header.split(" ")[1];



try{


const decoded=jwt.verify(

token,

SECRET

);



req.user=decoded;


next();



}

catch(error){


res.status(401).json({

message:"Invalid Token"

});


}



};



export default auth;