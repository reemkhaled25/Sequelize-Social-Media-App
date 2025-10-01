import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connection.js";

class PostModel extends Model{

}

PostModel.init({
    id:{
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        field:'P_id'
    },
    title:{
        type:DataTypes.STRING,
        allowNull:false,
        field:'P_title'
    },
    content:{
        type:DataTypes.TEXT(500),
        allowNull:false,
        field:'P_content'
    },

},{
    sequelize,
    modelName:'Posts'

})

export default PostModel;