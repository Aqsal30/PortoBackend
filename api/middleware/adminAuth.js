module.exports = (req,res,next)=>{
    const key = process.env.ADMIN_API_KEY
    if (!key || req.get('x-api-key') !== key){
        return res.status(401).json({message: 'unauthorized'})
    }
    next()
}