const express = require("express")
const cookies = require("cookie-parser")
const crypto = require("crypto")


const app = express()
require('dotenv').config() 
const nodemailer = require('nodemailer')
const authrouter = require("./src/routes/auth.routes")

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookies())
app.set(crypto)

app.use("/E-Co" , authrouter )




module.exports = app
