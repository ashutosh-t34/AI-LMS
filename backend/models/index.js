const User = require("./User");
const Course = require("./Course");
const Lesson = require("./Lesson");
const Enrollment = require("./Enrollment");
const Progress = require("./Progress");



// USER - ENROLLMENT

User.hasMany(Enrollment);
Enrollment.belongsTo(User);


// COURSE - ENROLLMENT

Course.hasMany(Enrollment);
Enrollment.belongsTo(Course);



// COURSE - LESSON

Course.hasMany(Lesson);
Lesson.belongsTo(Course);



// USER - PROGRESS

User.hasMany(Progress);
Progress.belongsTo(User);



// COURSE - PROGRESS

Course.hasMany(Progress);
Progress.belongsTo(Course);



// LESSON - PROGRESS

Lesson.hasMany(Progress);
Progress.belongsTo(Lesson);



module.exports = {

User,
Course,
Lesson,
Enrollment,
Progress

};