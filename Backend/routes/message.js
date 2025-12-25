import express from 'express'
import { getMessage, sendMessage } from '../controller/message.controller.js'
import isAuthenticated from '../middleware/isAuthenticated.js';

const router=express.Router()
// jb run hoga login alg account se h and id alg account ki hogi postman pr
router.route("/send/:id").post(isAuthenticated,sendMessage)
router.route("/:id").get(isAuthenticated,getMessage)

export default router;