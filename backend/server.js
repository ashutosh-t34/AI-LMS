const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const sequelize = require("./config/database");
require("./models");


// Routes

const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");
const lessonRoutes=require("./routes/lessonRoutes");
const enrollmentRoutes=require("./routes/enrollmentRoutes");
const progressRoutes=require("./routes/progressRoutes");
const aiRoutes=require("./routes/aiRoutes");

dotenv.config();


const app = express();


// Middleware

app.use(cors());

app.use(express.json());



// API Routes

app.use(
"/api/auth",
authRoutes
);


app.use(
"/api/courses",
courseRoutes
);
app.use(

"/api/lessons",

lessonRoutes

);

app.use(

"/api/enrollments",

enrollmentRoutes

);


app.use(

"/api/progress",

progressRoutes

);

app.use(

"/api/ai",

aiRoutes

);


// Default Route

app.get("/",(req,res)=>{


res.send("AI LMS Backend Running");


});



// Database Connection


sequelize.sync()

.then(()=>{


console.log("Database Connected & Tables Created");


})

.catch(error=>{


console.log(error);


});



// Server

const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{


console.log(`Server running on port ${PORT}`);


});