const express=require("express");


const {

completeLesson,

getCourseProgress

}=require("../controllers/progressController");



const {

protect

}=require("../middleware/authMiddleware");



const router=express.Router();





// COMPLETE LESSON


router.post(

"/complete",

protect,

completeLesson

);





// GET PROGRESS


router.get(

"/course/:courseId",

protect,

getCourseProgress

);





module.exports=router;