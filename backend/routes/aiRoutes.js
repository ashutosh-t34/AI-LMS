const express = require("express");


const {

recommendCourse

} = require("../controllers/aiController");



const router = express.Router();



router.post(

"/recommend",

recommendCourse

);



module.exports = router;