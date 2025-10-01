import { Router } from "express";
import { createPost } from "./services/post.service.js";


const router = Router();

router.post('/posts', createPost)

export default router;