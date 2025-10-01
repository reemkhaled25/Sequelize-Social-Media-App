import { Model } from "sequelize";
import { sequelize } from "../connection.js";


class CommentModel extends Model{

}

CommentModel.init({
    id:{
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        field:'C_id'
    },
    content:{
        type:DataTypes.TEXT(500),
        allowNull:false,
        field:'C_content'
    }
},{
    sequelize,
    modelName:'Comments'
})