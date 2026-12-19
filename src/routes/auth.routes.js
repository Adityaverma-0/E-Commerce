const express = require("express")
const User_register = require("../controller/User_auth.controller")
const Seller_register = require("../controller/Seller_auth.controller")
const logout = require("../controller/Logout_controller")



const router = express.Router()


router.get("/", (req, res) => {
    res.send("Hello Student")
})

router.post("/User/register", User_register.User_register)

router.get("/logout" ,logout);

router.post("/Seller/register", Seller_register.Seller_register)

router.post("/User/login", User_register.UserLogin)
router.post("/Seller/login", Seller_register.SellerLogin)



module.exports = router