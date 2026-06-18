import express from 'express'
import cors from 'cors'
import Routes from './Routes/Routes.js'
import dotenv from 'dotenv'
import './dbconfig.js'
dotenv.config()
const app=express()
app.use(express.json())
app.use(cors())
app.use("/Routes",Routes)
app.listen(process.env.Port,()=>{
    console.log("Done Server Started")
})
export default app