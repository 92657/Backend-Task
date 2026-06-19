import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config()


export const jsk=(req,res,next)=>{
     const token = req.headers.authorization;
    if(!token){
        return res.send({
            msg:"Token Not Provided"
        })
    }
    
    try{
        const decoded=jwt.verify(token,process.env.JWt_secret)
        req.student=decoded
        next()
    }catch{
       return res.send({
        msg:"Error"
        })
    }
}
export  const generate = (Data)=>{
    return jwt.sign(Data,"1212")
 }
