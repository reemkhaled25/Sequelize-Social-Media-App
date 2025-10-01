import { checkDBConnection, syncDBConnection } from "./DB/connection.js"
import authController from "./modules/auth/auth.controller.js"
import postController from './modules/post/post.controller.js'
const bootstrap = (app, express) => {

    app.use(express.json())   // convert buffer data
    //application sub-routing
    app.use("/auth", authController)
    app.use("/Post",postController)
    //application routing
    app.get('/', (req, res) => res.send('Hello World!'))
    //DB Connection
    checkDBConnection();
    syncDBConnection();
}
export default bootstrap;