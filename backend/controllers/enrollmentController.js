const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");



// ENROLL COURSE


const enrollCourse = async(req,res)=>{


try{


const {

courseId

}=req.body;



// check already enrolled


const existing = await Enrollment.findOne({

where:{

UserId:req.user.id,

CourseId:courseId

}

});



if(existing){


return res.status(400).json({

message:"Already enrolled in this course"

});


}




// create enrollment


const enrollment = await Enrollment.create({


UserId:req.user.id,

CourseId:courseId


});




res.status(201).json({


message:"Course enrolled successfully",

enrollment:enrollment


});



}


catch(error){


res.status(500).json({

error:error.message

});


}



};






// MY COURSES


const myCourses = async(req,res)=>{


try{


const courses = await Enrollment.findAll({

where:{

UserId:req.user.id

},

include:[Course]


});



res.json({

total:courses.length,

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

enrollCourse,

myCourses

};