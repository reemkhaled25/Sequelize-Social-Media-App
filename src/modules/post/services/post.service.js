import PostModel from "../../../DB/models/Post.model.js"
import { errorHandling } from "../../../utils/errorHandling.js";

export const createPost = async(req, res, next) => {


    try {

        const { title, content } = req.body;
        const posts = new PostModel({ title, content });
        await posts.save()
        return res.status(201).json({message:'Done',posts})
        
    } catch (error) {

        await errorHandling(error,res)
        
    }


    

}