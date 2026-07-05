const Lesson = require("../models/Lesson");



// ADD LESSON


const addLesson = async(req,res)=>{


try{


const {

title,

content,

videoUrl,

courseId

}=req.body;



const lesson = await Lesson.create({

title:title,

content:content,

videoUrl:videoUrl,

courseId:courseId

});



res.status(201).json({

message:"Lesson added successfully",

lesson:lesson

});


}


catch(error){


res.status(500).json({

message:"Lesson creation failed",

error:error.message

});


}


};




// GET LESSONS BY COURSE


const getLessonsByCourse = async(req,res)=>{


try{


const lessons = await Lesson.findAll({

where:{

courseId:req.params.courseId

}

});



res.json({

count:lessons.length,

lessons:lessons

});


}


catch(error){


res.status(500).json({

error:error.message

});


}


};





module.exports={

addLesson,

getLessonsByCourse

};