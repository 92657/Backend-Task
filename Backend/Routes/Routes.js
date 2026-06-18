import express from 'express'
const router=express.Router()
import {Register,Login, incident, count} from "../Controller/Controller.js"
router.post("/Register",Register)
router.post("/Login",Login)
router.post("/incident",incident);
router.get("/count",count);
export default router;