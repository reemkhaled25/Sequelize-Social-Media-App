import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";


const UserModel = sequelize.define('User', {

    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        field:'U_id'
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false,
        field:'U_name'
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true,
        field:'U_email',
        validate:{
            isEmail:true
        }
    },
    password:{
        type:DataTypes.STRING(50),
        allowNull:false,
        field:'U_password'
    },
    role:{
        type:DataTypes.ENUM(['admin','user']),
        defaultValue:'user',
        field:'U_role'
    }   
}, {
    createdAt:'U_createdAt',
    updatedAt:'U_updatedAt',
    validate:{
        checkPasswordLength(){
            if(this.password.length<6){
                throw Error('Password length must be greater than 6 letters')
            }
        }
    }
})

export default UserModel;