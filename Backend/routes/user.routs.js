import express, { Router } from 'express'
import { getOtherUser, login, logOut, register } from '../controller/user.controller.js'
import isAuthenticated from '../middleware/isAuthenticated.js'

const router=express.Router()
router.route("/register").post(register)
router.route("/login").post(login)
router.route("/logOut").get(logOut)
router.route("/").get(isAuthenticated,getOtherUser)

export default router