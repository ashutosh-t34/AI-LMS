const recommendCourse = async(req,res)=>{


try{


const {

skills,

goal

}=req.body;



let recommendation=[];


const userInput = 
(skills+" "+goal).toLowerCase();



// AI LOGIC


if(
userInput.includes("frontend") ||
userInput.includes("react") ||
userInput.includes("html")
){

recommendation=[
"Advanced JavaScript",
"React JS",
"Redux",
"Tailwind CSS",
"Frontend Projects"
];

}



else if(
userInput.includes("backend") ||
userInput.includes("node")
){

recommendation=[
"Node.js",
"Express.js",
"PostgreSQL",
"REST API Development",
"Authentication JWT"
];

}



else if(
userInput.includes("data") ||
userInput.includes("python") ||
userInput.includes("ai")
){

recommendation=[
"Python Programming",
"Machine Learning",
"Pandas",
"TensorFlow",
"AI Projects"
];

}


else{

recommendation=[
"Programming Basics",
"Git & Github",
"Problem Solving",
"Software Development"
];

}




res.json({

recommendation

});


}


catch(error){


res.status(500).json({

message:"AI Engine Error",

error:error.message

});


}


};



module.exports={

recommendCourse

};