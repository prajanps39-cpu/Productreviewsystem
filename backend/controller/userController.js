const User = require("../model/user")
const registerUser = async(req, res) =>{
    try{
        const { username, email, password} = req.body

        //if( !username || !email || !password){
          //  return res.status(400).json({
            //success:false,
              //message:"feilds are missing",
                
           // })
        //}
        const existinguser = await User.findOne({email})
        console.log(existinguser)
        if(existinguser){
            return res.status(409).json({
                success:false,
                message:"user already exists",
                data: email
                
            })
        }
        const hasedpassword = await bcrypt.hash(password,10)

        const data = new User({
            username,
            email,
            password:hasedpassword ,
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
         if(!hasedpassword){
            res.status(400).json({
                success:false,
                message:error.message
            })
        }
        if(error.code===11000){
            res.status(409).json({
                success:false,
                message:"email already exists"
            })
        }
        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
        })
    }
}
const loginUser = async(req,res) =>{
    try{
        const{email,password} = req.body;
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({
                success: false,
                message: "no user id found"
            })
        }
         const hasedpassword = await bcrypt.compare(password,user.password)
        if(!hasedpassword){
            return res.status(400).json({
                sucess: false,
                message:"no user id found"
            })
        }
        res.status(200).json({
                success: true,
        message: "login success",
        user: {
            username: user.name,
            password: user.password,
            email: user.email
        }
        })
    } catch(error){
        res.status(500).json({
              success:false,
            message: error
        })
    }
}

const getUser = async(req,res) =>{
        try{
            const user = await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"data fetched successfully",
            data:user
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"failed to fetch"
        })
    }
}
module.exports = {registerUser, loginUser , getUser}