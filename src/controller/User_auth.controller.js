const User_data = require("../models/User_auth.module")
const Seller_data = require("../models/Seller_auth.model")
const jwt = require("jsonwebtoken")
const crypto = require("crypto");




async function User_register(req, res) {
    const { name, email,  password , Address} = req.body

    const Exist = await User_data.findOne({
        email: email
    })
    const isExist = await Seller_data.findOne({
        email: email
    })

    if (isExist) {
        return res.status(400).json({
            message: "Email Already Exist in Seller Account Type , Login Now As a Teacher",
            status: "failed"
        })
    }

    if (Exist) {
        return res.status(400).json({
            message: "Email Already in User Account Exist Login Now ",
            status: "failed"
        })
    }
    
    
    
    
    const User = User_data.create({
        name, email,  password , Address
    })
    
    
        
        const token = jwt.sign({ UserID: User._id }, process.env.JWT_SECRET_KEY, { expiresIn: "3d" })
        res.cookie("token", token)

        res.status(200).json({
            Student: {
                _id: (await User)._id,
                name: (await User).name,
                email: (await User).email,
                Address: (await User).Address
                
            }
        })

        
    }

//Login authenthication

async function UserLogin(req, res) {
    const { email, password } = req.body 
    
    const User = await User_data.findOne({
        email : email
    }).select("+password")
    
    if (!User)
    {
        return res.status(422).json({
            message: "Invailed Credintial email not exist ",
            status: "failed"
        })
    }

    const vaildpass = await User.comparePassword(password)


    if (!vaildpass)
    {
        return res.status(422).json({
            message: "Invailed Credintial paassword not vaild",
            status: "failed"
        })
    }

    const token = jwt.sign({ UserID: User._id }, process.env.JWT_SECRET_KEY, { expiresIn: "3d" })
    
    res.cookie("token", token)

    res.status(200).json({
        User: {
            _id: (await User)._id,
            name: (await User).name,
            email: (await User).email,
            Address: (await User).Address
            
        }
    })
}

module.exports = {
    User_register,
    UserLogin
}
