const express = require("express");
const {

protect,
authorizeRoles

}=require("../middleware/authMiddleware");
const router = express.Router();


const {

createCourse,
getCourses

} = require("../controllers/courseController");



// CREATE COURSE

router.post(

"/create",

protect,

authorizeRoles("instructor","admin"),

createCourse

);



// GET ALL COURSES

router.get(
"/",
getCourses
);



module.exports = router;