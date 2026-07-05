

const express = require("express");


const {
    registerUser,
    loginUser
} = require("../controllers/authController");


// import middleware
const {
    protect
} = require("../middleware/authMiddleware");



const router = express.Router();



// REGISTER ROUTE

router.post(
    "/register",
    registerUser
);



// LOGIN ROUTE

router.post(
    "/login",
    loginUser
);



// PROTECTED PROFILE ROUTE

router.get(
    "/profile",
    protect,
    (req,res)=>{


        res.json({

            message:"Profile accessed successfully",

            user:req.user

        });


    }

);



module.exports = router;