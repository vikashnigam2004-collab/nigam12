const User = require("../module/User")
const jwt = require("jsonwebtoken ")
const bcrypt = require("bcryptjs")

const register = async () =>  {
    try{
       const {name, email,password} = req.body;
       const oldUser = await User.findOne({email});
       if(oldUser){
        return res.status(400).json({
            success:false,
            message: "User alredy exist"
        });
       }
          const hashpassword = await bcrypt.hash(password,10);

          const user = await User.create({name, email, password: hashpassword});

          res.status(201).json({
            success: true,
            message: "user Registered",
            user


          });
        }

   
    catch(err){
        res.status(500 ).json({
            success:false,
            message:"Unable to Register",
            error: err.message
        })
    }
};

const login =async  ( req,res ) => {
    try{
const {email, password} = req.body;
const user = await User.findOne({email});
if(!user){
    return res.status(401).json({
        success:false,
        message: "Invalid Email"

    });
}
const isMatch = await bcrypt.compare(password, user.password);
if(!isMatch){
    return res.status(401).json({
        success: false,
        message: "Invalid Password"
    });

}
const token = jwt.sign({
    id:user._id, email:user.email

},Process.env.SECURET_KEY,{expiresIn:"1D"})
res.json({
    success:true,
    message:"Login Success",
    token,
    data:user
})
    }
    catch(err){
        res.status(500).json({
            success: false,
            message: "unable to login ",
            error: err
        });
    }
};

const profile = (req,res) => {
    res.json({
        success:true,
        message: "profile Fetched",
        user: req.user
    })
};

const logout = () => {};

module.exports = {register, login,profile,logout};