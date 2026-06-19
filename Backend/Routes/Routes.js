import express from 'express'
const router=express.Router()
import {Register,Login, incident, count} from "../Controller/Controller.js"
import { jsk } from '../Mw.js'

router.post("/Register",Register)
router.post("/Login",jsk,Login)
router.post("/incident",incident);
router.get("/count",jsk,count);
export default router;