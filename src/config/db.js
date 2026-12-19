const mongodb = require("mongoose")

async function mongoConnect(){
    mongodb.connect(process.env.MONGO_DB)
        .then(() => {
        console.log("Database is connected to Server")
        })
        .catch(err =>{
            console.log("Error Comes in Connection of Database", err)
            process.exit(1)
        })
}


module.exports = mongoConnect