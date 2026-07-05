const express=require("express");


const {

enrollCourse,

myCourses

}=require("../controllers/enrollmentController");



const {

protect

}=require("../middleware/authMiddleware");



const router=express.Router();




// ENROLL COURSE


router.post(

"/enroll",

protect,

enrollCourse

);




// GET MY COURSES


router.get(

"/my-courses",

protect,

myCourses

);





module.exports=router;
