const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");


const Enrollment = sequelize.define(
"Enrollment",
{

id:{
type:DataTypes.INTEGER,
autoIncrement:true,
primaryKey:true
},

progress:{
type:DataTypes.INTEGER,
defaultValue:0
}

}
);


module.exports = Enrollment;