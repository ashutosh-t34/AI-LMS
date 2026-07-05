const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");


const Progress = sequelize.define(
"Progress",
{

id:{
type:DataTypes.INTEGER,
autoIncrement:true,
primaryKey:true
},


completed:{

type:DataTypes.BOOLEAN,

defaultValue:false

}


}

);


module.exports = Progress;