const express=require("express");


const {

addLesson,

getLessonsByCourse

}=require("../controllers/lessonController");



const {

protect,

authorizeRoles

}=require("../middleware/authMiddleware");



const router=express.Router();




// ADD LESSON

router.post(

"/create",

protect,

authorizeRoles("instructor","admin"),

addLesson

);




// GET COURSE LESSONS


router.get(

"/course/:courseId",

protect,

getLessonsByCourse

);




module.exports=router;