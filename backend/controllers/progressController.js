const Progress = require("../models/Progress");
const Lesson = require("../models/Lesson");




// COMPLETE LESSON

const completeLesson = async (req,res)=>{


try{


const { courseId, lessonId } = req.body;



let progress = await Progress.findOne({

where:{

UserId:req.user.id,

CourseId:courseId,

LessonId:lessonId

}

});




// Already completed

if(progress){


progress.completed = true;


await progress.save();


}


// New completion

else{


progress = await Progress.create({


UserId:req.user.id,

CourseId:courseId,

LessonId:lessonId,

completed:true


});


}




res.json({


message:"Lesson marked completed",

progress:progress


});



}


catch(error){


res.status(500).json({

error:error.message

});


}



};









// GET COURSE PROGRESS


const getCourseProgress = async(req,res)=>{


try{



const completedLessons = await Progress.count({


where:{


UserId:req.user.id,

CourseId:req.params.courseId,

completed:true


}


});





const totalLessons = await Lesson.count({


where:{


courseId:req.params.courseId


}


});





let percentage = 0;



if(totalLessons > 0){


percentage = Math.round(

(completedLessons / totalLessons) * 100

);


}







res.json({


courseId:req.params.courseId,


completedLessons:completedLessons,


totalLessons:totalLessons,


progress:percentage



});





}


catch(error){



res.status(500).json({


error:error.message


});



}



};









module.exports={


completeLesson,


getCourseProgress


};