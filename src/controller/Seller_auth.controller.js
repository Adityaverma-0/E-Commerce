const Seller_data = require("../models/Seller_auth.model.js")
const User_data = require("../models/User_auth.module.js")
const jwt = require("jsonwebtoken")


async function Seller_register(req, res) {

    const { name, email, DOB, Business, password } = await req.body

    const Exist = await User_data.findOne({
        email: email
    })
    const isExist = await Seller_data.findOne({
        email: email
    })

    if (isExist) {
        return res.status(400).json({
            message: "Email Already Exist Login Now ",
            status: "failed"
        })
    }

    if (Exist) {
        return res.status(400).json({
            message: "Email Already  Exist in Student Account Type  Login Now  As a Student",
            status: "failed"
        })
    }

    const Seller = Seller_data.create({
        email, name, DOB, Business, password
    })

    const token = jwt.sign({ SellerID: Seller._id }, process.env.JWT_SECRET_KEY, { expiresIn: "3d" })
    res.cookie("token", token)
    res.status(200).json({
        Seller: {
            _id: (await Seller)._id,
            name: (await Seller).name,
            email: (await Seller).email,
            Business: (await Seller).Business,
            DOB: (await Seller).DOB
        }

    })
    
    
}


//Login authenthication

async function SellerLogin(req, res) {
    const { email, password } = req.body 
    
    const Seller = await Seller_data.findOne({
        email : email
    }).select("+password")
    
    if (!Seller)
    {
        return res.status(422).json({
            message: "Invailed Credintial email not register",
            status:"failed"
        })
    }

    const vaildpass = await Seller.comparePassword(password)


    if (!vaildpass)
    {
        return res.status(422).json({
            message: "Invailed Credintial invaild password",
            status: "failed"
        })
    }

    const token = jwt.sign({ SellerID: Seller._id }, process.env.JWT_SECRET_KEY, { expiresIn: "3d" })
    
    res.cookie("token", token)

    res.status(200).json({
        Student: {
            _id: (await Seller)._id,
            name: (await Seller).name,
            email: (await Seller).email,
            DOB: (await Seller).DOB
        }
    })
}

module.exports = {
    Seller_register,
    SellerLogin
}