const mongodb = require("mongoose")
const bcrypt = require("bcryptjs")


const CreateSchema = mongodb.Schema.create({
    name: {
        type: String,
        required: [true, "Name is required For registration"]
    },
    email: {
        type: String,
        match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Please provide a valid email address'],
        required: [true, "Email is required For registration"],
        trim: true,
        lowercase: true,
        unique: [true, "Email Address Already Exist"]

    },
    Address: {
        type: String,
    },
    
    password: {
        type: String,
        require: [true, "Password must be required"],
        minlenght: [8, "Password Content Atleast 8 Charactar"],
        select: false
    }

}, {
    timestamps: true
})


CreateSchema.pre("save", async function () {

    if (!this.isModified("password")) {
        return
    }

    const hash = await bcrypt.hash(this.password, 10)
    this.password = hash
    return
})

CreateSchema.methods.comparePassword = async function (password) {
    return bcrypt.compare(password, this.password)
}

const UserData = mongodb.model("User", CreateSchema)

module.exports = UserData








