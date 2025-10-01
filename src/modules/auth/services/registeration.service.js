import UserModel from "../../../DB/models/User.model.js"
import { errorHandling } from "../../../utils/errorHandling.js"

export const signup = async (req, res, next) => {

    try {
        const { name, email, password } = req.body;
        const users = UserModel.build({ name, email, password });
        await users.save()
        res.status(201).json({ message: "Done", users })

    } catch (error) {
        await errorHandling(error, res)

    }

}