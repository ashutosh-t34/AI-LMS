const jwt = require("jsonwebtoken");
const User = require("../models/User");
const bcrypt = require("bcrypt");



// REGISTER USER

const registerUser = async (req, res) => {


try {


const { name, email, password, role } = req.body;



// Check existing user


const existingUser = await User.findOne({

where:{
email:email
}

});



if(existingUser){


return res.status(400).json({

message:"User already exists"

});


}



// Encrypt password


const hashedPassword = await bcrypt.hash(password,10);



// Create User


const user = await User.create({


name:name,

email:email,

password:hashedPassword,

role:role


});



res.status(201).json({


message:"User registered successfully",


user:{

id:user.id,

name:user.name,

email:user.email,

role:user.role

}


});



}


catch(error){


res.status(500).json({

message:"Server Error",

error:error.message


});


}


};






// LOGIN USER


const loginUser = async (req,res)=>{


try{


const {email,password}=req.body;



// find user


const user = await User.findOne({

where:{

email:email

}

});



if(!user){


return res.status(404).json({

message:"User not found"

});


}



// compare password


const isMatch = await bcrypt.compare(

password,

user.password

);



if(!isMatch){


return res.status(400).json({

message:"Invalid password"

});


}



// create JWT token


const token = jwt.sign(

{

id:user.id,

role:user.role

},

process.env.JWT_SECRET,

{

expiresIn:"1d"

}

);




res.json({


message:"Login successful",


token:token,


user:{


id:user.id,

name:user.name,

email:user.email,

role:user.role


}


});



}


catch(error){


res.status(500).json({

error:error.message

});


}



};




// EXPORT


module.exports={

registerUser,

loginUser

};
