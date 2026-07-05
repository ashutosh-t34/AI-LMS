const jwt = require("jsonwebtoken");
const User = require("../models/User");



const protect = async(req,res,next)=>{


try{


let token;



if(
req.headers.authorization &&
req.headers.authorization.startsWith("Bearer")
){


token=req.headers.authorization.split(" ")[1];


}



if(!token){


return res.status(401).json({

message:"Not authorized, token missing"

});


}



// verify token


const decoded = jwt.verify(

token,

process.env.JWT_SECRET

);



// get user


req.user = await User.findByPk(decoded.id);



next();



}


catch(error){


res.status(401).json({

message:"Invalid token"

});


}



};




module.exports={protect};

// ROLE AUTHORIZATION


// ROLE AUTHORIZATION


const authorizeRoles = (...roles)=>{


return (req,res,next)=>{


if(!roles.includes(req.user.role)){


return res.status(403).json({

message:"You are not allowed to access this resource"

});


}


next();


};


};



// EXPORT MIDDLEWARE


module.exports = {

protect,

authorizeRoles

};