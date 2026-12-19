const app = require("./app")
require("dotenv").config()
const PORT = 2007
const DataBase = require("./src/config/db")

DataBase()






app.listen(PORT, () => {
    console.log(`Server Run on port no. ${PORT}`)
})