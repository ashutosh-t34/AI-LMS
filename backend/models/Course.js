const {DataTypes}=require("sequelize");

const sequelize=require("../config/database");


const Course = sequelize.define(
"Course",
{

id:{
type:DataTypes.INTEGER,
autoIncrement:true,
primaryKey:true
},


title:{

type:DataTypes.STRING,

allowNull:false

},


description:{

type:DataTypes.TEXT,

allowNull:false

},



price:{

type:DataTypes.INTEGER,

defaultValue:0

},



category:{

type:DataTypes.STRING

},



level:{

type:DataTypes.STRING

},



instructorId:{


type:DataTypes.INTEGER,

allowNull:false

}


}

);


const Lesson=require("./Lesson");


Course.hasMany(
Lesson,
{
foreignKey:"courseId"
}
);


Lesson.belongsTo(
Course,
{
foreignKey:"courseId"
}
);

const Enrollment=require("./Enrollment");


Course.hasMany(
Enrollment,
{
foreignKey:"courseId"
}
);


Enrollment.belongsTo(
Course,
{
foreignKey:"courseId"
}
);

module.exports=Course;