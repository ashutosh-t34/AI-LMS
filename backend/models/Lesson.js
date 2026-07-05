const {DataTypes}=require("sequelize");

const sequelize=require("../config/database");


const Lesson = sequelize.define(
"Lesson",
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



content:{

type:DataTypes.TEXT,

},



videoUrl:{

type:DataTypes.STRING

},



courseId:{


type:DataTypes.INTEGER,

allowNull:false

}


}

);


module.exports=Lesson;