const Course = require("../models/Course");




// CREATE COURSE


const createCourse = async(req,res)=>{


try{


const {
title,
description,
price,
category,
level
}=req.body;



const course = await Course.create({


title:title,

description:description,

price:price,

category:category,

level:level,


// coming from JWT middleware

instructorId:req.user.id


});




res.status(201).json({


message:"Course created successfully",

course:course


});



}

catch(error){


res.status(500).json({

message:"Course creation failed",

error:error.message

});


}


};







// GET ALL COURSES



const getCourses = async(req,res)=>{


try{


const courses = await Course.findAll();



res.json({

count:courses.length,

courses:courses

});


}

catch(error){


res.status(500).json({

error:error.message

});


}


};






module.exports={

createCourse,

getCourses

};