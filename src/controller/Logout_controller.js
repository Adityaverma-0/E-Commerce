
const Seller_data = require("../models/Seller_auth.model.js")
const User_data = require("../models/User_auth.module.js")
const jwt = require("jsonwebtoken")

async function logout(req, res) {

    
    res.clearCookie("token", {
        httpOnly: true,
        secure: false,      // production (https) mein true karo
        sameSite: "lax",
        path: "/",
    });
    res.status(200).json({ success: true, message: "Logout ho gaya" });   
}

module.exports = logout