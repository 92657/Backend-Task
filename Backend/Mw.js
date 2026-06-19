import jwt from 'jsonwebtoken'


export const jsk=(req,res,next)=>{
     const token = req.cookies.token;
    if(!token){
        return res.send({
            msg:"Token Not Provided"
        })
    }
    
    try{
        const decoded=jwt.verify(token,"1212")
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
