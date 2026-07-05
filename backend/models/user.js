const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");


const User = sequelize.define("User", {


    id:{
        type: DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },


    name:{
        type:DataTypes.STRING,
        allowNull:false
    },


    email:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
    },


    password:{
        type:DataTypes.STRING,
        allowNull:false
    },


    role:{
        type:DataTypes.STRING,
        defaultValue:"student"
    }


});


const Course=require("./Course");


User.hasMany(Course,{

foreignKey:"instructorId"

});


Course.belongsTo(User,{

foreignKey:"instructorId"

});


const Enrollment=require("./Enrollment");


User.hasMany(
Enrollment,
{
foreignKey:"userId"
}
);


Enrollment.belongsTo(
User,
{
foreignKey:"userId"
}
);

module.exports = User;