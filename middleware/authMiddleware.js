const jwt = require("jsonwebtoken")
const User = require("../models/User")

const authMiddleware = async (req,res,next) => {
    try {
           const authHeader = req.headers.authorization;
           if (!authHeder || authHeader.startswith("Bearer ")){
            return res.status(401).json({
                success:false,
                message:"Token Not Found"
            });
           }
           let token = authHeader.split(" ")[1];
           const decoded = jwt.verify(token, process.env.SECURET_KEY);
           const user = await User.findById({ id: decoded.id });

           if (!user ){
            return res.status(401).json({
                success: false,
                message: "User not Found"
            });

           }
           console.log("Middleware wala User",user)
        req.user =user;
    next();
}
    catch (err) {
        console.log("Some error in authentication",err);
        return res.json({
            success: false,
            message: "Invalid Token"
        })
    }
}